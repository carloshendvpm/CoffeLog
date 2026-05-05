module Api
  module V1
    class AuthController < ApplicationController
      before_action :authenticate_user!, only: :me

      def register
        return render_error("Invalid role", details: { role: ["must be consumer or producer"] }) unless allowed_public_role?

        user = User.new(register_params)

        ActiveRecord::Base.transaction do
          user.save!
          create_default_profile(user)
        end

        render_success(auth_payload(user), status: :created)
      rescue ActiveRecord::RecordInvalid
        render_validation_errors(user)
      end

      def login
        user = User.find_by(email: params[:email].to_s.strip.downcase)

        if user&.authenticate(params[:password])
          render_success(auth_payload(user))
        else
          render_error("Invalid email or password", status: :unauthorized)
        end
      end

      def me
        render_success(user: UserSerializer.render(current_user))
      end

      private

      def register_params
        params.permit(:name, :email, :password, :role)
      end

      def allowed_public_role?
        %w[consumer producer].include?(params[:role])
      end

      def create_default_profile(user)
        if user.consumer?
          user.create_consumer_profile!(experience_level: :beginner)
        elsif user.producer?
          user.create_producer_profile!(brand_name: user.name)
        end
      end

      def auth_payload(user)
        {
          token: JsonWebToken.encode(user_id: user.id),
          user: UserSerializer.render(user.reload)
        }
      end
    end
  end
end
