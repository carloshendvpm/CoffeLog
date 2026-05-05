module Api
  module V1
    class ProducerProfilesController < ApplicationController
      before_action :authenticate_user!

      def show
        return unless authorize!(current_user.producer? || current_user.admin?)

        render_success(producer_profile: ProducerProfileSerializer.render(profile, include_coffees: true))
      end

      def update
        return unless authorize!(current_user.producer? || current_user.admin?)

        if profile.update(producer_profile_params)
          render_success(producer_profile: ProducerProfileSerializer.render(profile, include_coffees: true))
        else
          render_validation_errors(profile)
        end
      end

      private

      def profile
        @profile ||= current_user.producer_profile || current_user.create_producer_profile!(brand_name: current_user.name)
      end

      def producer_profile_params
        params.require(:producer_profile).permit(:brand_name, :story, :region, :instagram_url, :whatsapp_url, :website_url)
      end
    end
  end
end
