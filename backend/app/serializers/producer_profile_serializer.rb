class ProducerProfileSerializer
  def self.render(profile, include_coffees: false)
    payload = {
      id: profile.id,
      user_id: profile.user_id,
      brand_name: profile.brand_name,
      story: profile.story,
      region: profile.region,
      instagram_url: profile.instagram_url,
      whatsapp_url: profile.whatsapp_url,
      website_url: profile.website_url
    }

    payload[:coffees] = profile.coffees.active.order(created_at: :desc).map { |coffee| CoffeeSerializer.render(coffee) } if include_coffees
    payload
  end
end
