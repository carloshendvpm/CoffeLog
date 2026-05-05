class ConsumerProfile < ApplicationRecord
  EXPERIENCE_LEVELS = %w[beginner intermediate advanced].freeze
  BREW_METHODS = ["V60", "French Press", "Aeropress", "Espresso", "Moka", "Traditional Brew", "Other"].freeze

  belongs_to :user

  enum experience_level: { beginner: 0, intermediate: 1, advanced: 2 }

  validates :experience_level, presence: true
  validate :preferred_methods_are_supported

  private

  def preferred_methods_are_supported
    invalid = Array(preferred_methods) - BREW_METHODS
    errors.add(:preferred_methods, "contains unsupported methods: #{invalid.join(', ')}") if invalid.any?
  end
end
