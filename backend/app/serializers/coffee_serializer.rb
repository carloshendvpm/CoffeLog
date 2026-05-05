class CoffeeSerializer
  def self.render(coffee, include_brew_logs: false)
    payload = {
      id: coffee.id,
      producer_profile_id: coffee.producer_profile_id,
      producer: ProducerProfileSerializer.render(coffee.producer_profile),
      name: coffee.name,
      description: coffee.description,
      region: coffee.region,
      variety: coffee.variety,
      process: coffee.process,
      roast_level: coffee.roast_level,
      tasting_notes: coffee.tasting_notes,
      recommended_methods: coffee.recommended_methods,
      price_cents: coffee.price_cents,
      purchase_url: coffee.purchase_url,
      image_url: coffee.image_url,
      status: coffee.status,
      created_at: coffee.created_at
    }

    if include_brew_logs
      payload[:brew_logs] = coffee.brew_logs.visible.recent.limit(10).includes(:user).map do |brew_log|
        BrewLogSerializer.render(brew_log)
      end
    end

    payload
  end
end
