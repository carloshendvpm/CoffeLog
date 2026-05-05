module Api
  module V1
    class CoffeesController < ApplicationController
      before_action :authenticate_user!, only: %i[create update destroy]
      before_action :set_coffee, only: %i[show update destroy]

      def index
        coffees = Coffee.visible.includes(producer_profile: :user).order(created_at: :desc)
        coffees = coffees.by_roast_level(params[:roast_level])
        coffees = coffees.by_region(params[:region])
        coffees = coffees.by_producer(params[:producer_id])
        coffees = coffees.by_method(params[:method])
        coffees, meta = pagination(coffees)

        render_success(coffees: coffees.map { |coffee| CoffeeSerializer.render(coffee) }, meta: meta)
      end

      def show
        return render_not_found if @coffee.inactive? && !owner?

        render_success(coffee: CoffeeSerializer.render(@coffee, include_brew_logs: true))
      end

      def create
        return unless authorize!(current_user.producer? || current_user.admin?)

        coffee = current_producer_profile.coffees.new(coffee_params)

        if coffee.save
          render_success(coffee: CoffeeSerializer.render(coffee), status: :created)
        else
          render_validation_errors(coffee)
        end
      end

      def update
        return unless authorize!(owner? || current_user.admin?)

        if @coffee.update(coffee_params)
          render_success(coffee: CoffeeSerializer.render(@coffee))
        else
          render_validation_errors(@coffee)
        end
      end

      def destroy
        return unless authorize!(owner? || current_user.admin?)

        @coffee.destroy
        head :no_content
      end

      private

      def set_coffee
        @coffee = Coffee.includes(producer_profile: :user).find(params[:id])
      end

      def current_producer_profile
        current_user.producer_profile || current_user.create_producer_profile!(brand_name: current_user.name)
      end

      def owner?
        current_user && @coffee.producer_profile.user_id == current_user.id
      end

      def coffee_params
        params.require(:coffee).permit(
          :name,
          :description,
          :region,
          :variety,
          :process,
          :roast_level,
          :price_cents,
          :purchase_url,
          :image_url,
          :status,
          tasting_notes: [],
          recommended_methods: []
        )
      end
    end
  end
end
