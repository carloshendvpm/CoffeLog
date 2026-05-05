class UserSerializer
  def self.render(user)
    {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      consumer_profile: user.consumer_profile && ConsumerProfileSerializer.render(user.consumer_profile),
      producer_profile: user.producer_profile && ProducerProfileSerializer.render(user.producer_profile)
    }
  end
end
