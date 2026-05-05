module Api
  module V1
    module My
      class BrewLogsController < ApplicationController
        before_action :authenticate_user!

        def index
          brew_logs = current_user.brew_logs.recent.includes(:user, coffee: :producer_profile)
          brew_logs, meta = pagination(brew_logs)

          render_success(brew_logs: brew_logs.map { |brew_log| BrewLogSerializer.render(brew_log) }, meta: meta)
        end
      end
    end
  end
end
