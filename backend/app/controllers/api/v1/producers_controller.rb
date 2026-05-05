module Api
  module V1
    class ProducersController < ApplicationController
      def index
        producers = ProducerProfile.includes(:user).order(created_at: :desc)
        producers, meta = pagination(producers)

        render_success(producers: producers.map { |producer| ProducerProfileSerializer.render(producer) }, meta: meta)
      end

      def show
        producer = ProducerProfile.find(params[:id])
        render_success(producer: ProducerProfileSerializer.render(producer, include_coffees: true))
      end
    end
  end
end
