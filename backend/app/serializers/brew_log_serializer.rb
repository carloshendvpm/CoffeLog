class BrewLogSerializer
  def self.render(brew_log)
    {
      id: brew_log.id,
      user_id: brew_log.user_id,
      user_name: brew_log.user.name,
      coffee_id: brew_log.coffee_id,
      coffee_name: brew_log.coffee_name,
      coffee: brew_log.coffee && {
        id: brew_log.coffee.id,
        name: brew_log.coffee.name,
        producer: brew_log.coffee.producer_profile.brand_name
      },
      method: brew_log.method,
      coffee_grams: brew_log.coffee_grams.to_s,
      water_ml: brew_log.water_ml,
      grind_size: brew_log.grind_size,
      water_temperature: brew_log.water_temperature,
      brew_time_seconds: brew_log.brew_time_seconds,
      notes: brew_log.notes,
      rating: brew_log.rating,
      visibility: brew_log.visibility,
      image_url: brew_log.image_url,
      created_at: brew_log.created_at
    }
  end
end
