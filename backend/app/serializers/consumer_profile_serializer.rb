class ConsumerProfileSerializer
  def self.render(profile)
    {
      id: profile.id,
      user_id: profile.user_id,
      name: profile.user.name,
      bio: profile.bio,
      experience_level: profile.experience_level,
      preferred_methods: profile.preferred_methods,
      grinder: profile.grinder,
      equipment: profile.equipment
    }
  end
end
