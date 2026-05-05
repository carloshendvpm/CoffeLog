module Api
  module V1
    class ConsumerProfilesController < ApplicationController
      before_action :authenticate_user!

      def show
        return unless authorize!(current_user.consumer? || current_user.admin?)

        render_success(consumer_profile: ConsumerProfileSerializer.render(profile))
      end

      def update
        return unless authorize!(current_user.consumer? || current_user.admin?)

        if profile.update(consumer_profile_params)
          render_success(consumer_profile: ConsumerProfileSerializer.render(profile))
        else
          render_validation_errors(profile)
        end
      end

      private

      def profile
        @profile ||= current_user.consumer_profile || current_user.create_consumer_profile!(experience_level: :beginner)
      end

      def consumer_profile_params
        params.require(:consumer_profile).permit(:bio, :experience_level, :grinder, preferred_methods: [], equipment: [])
      end
    end
  end
end
