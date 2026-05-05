module Api
  module V1
    class DashboardController < ApplicationController
      before_action :authenticate_user!

      def show
        payload = {
          user: UserSerializer.render(current_user),
          recent_brew_logs: current_user.brew_logs.recent.limit(5).includes(:user, coffee: :producer_profile).map do |brew_log|
            BrewLogSerializer.render(brew_log)
          end
        }

        if current_user.producer?
          payload[:coffees] = current_user.producer_profile&.coffees&.order(created_at: :desc)&.map do |coffee|
            CoffeeSerializer.render(coffee)
          end || []
        end

        render_success(dashboard: payload)
      end
    end
  end
end
