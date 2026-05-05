module Api
  module V1
    class BrewLogsController < ApplicationController
      before_action :authenticate_user!, only: %i[create update destroy]
      before_action :set_brew_log, only: %i[show update destroy]

      def index
        brew_logs = BrewLog.visible.recent.includes(:user, coffee: :producer_profile)
        brew_logs, meta = pagination(brew_logs)

        render_success(brew_logs: brew_logs.map { |brew_log| BrewLogSerializer.render(brew_log) }, meta: meta)
      end

      def show
        return render_not_found if @brew_log.visibility_private? && @brew_log.user_id != current_user&.id

        render_success(brew_log: BrewLogSerializer.render(@brew_log))
      end

      def create
        brew_log = current_user.brew_logs.new(brew_log_params)

        if brew_log.save
          render_success(brew_log: BrewLogSerializer.render(brew_log), status: :created)
        else
          render_validation_errors(brew_log)
        end
      end

      def update
        return unless authorize!(@brew_log.user_id == current_user.id || current_user.admin?)

        if @brew_log.update(brew_log_params)
          render_success(brew_log: BrewLogSerializer.render(@brew_log))
        else
          render_validation_errors(@brew_log)
        end
      end

      def destroy
        return unless authorize!(@brew_log.user_id == current_user.id || current_user.admin?)

        @brew_log.destroy
        head :no_content
      end

      private

      def set_brew_log
        @brew_log = BrewLog.includes(:user, coffee: :producer_profile).find(params[:id])
      end

      def brew_log_params
        params.require(:brew_log).permit(
          :coffee_id,
          :custom_coffee_name,
          :method,
          :coffee_grams,
          :water_ml,
          :grind_size,
          :water_temperature,
          :brew_time_seconds,
          :notes,
          :rating,
          :visibility,
          :image_url
        )
      end
    end
  end
end
