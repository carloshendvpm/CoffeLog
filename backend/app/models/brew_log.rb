class BrewLog < ApplicationRecord
  BREW_METHODS = ConsumerProfile::BREW_METHODS

  belongs_to :user
  belongs_to :coffee, optional: true

  enum visibility: { public: 0, private: 1 }, _prefix: true

  validates :method, presence: true, inclusion: { in: BREW_METHODS }
  validates :coffee_grams, numericality: { greater_than: 0 }
  validates :water_ml, numericality: { only_integer: true, greater_than: 0 }
  validates :water_temperature, numericality: { only_integer: true, greater_than: 0 }, allow_nil: true
  validates :brew_time_seconds, numericality: { only_integer: true, greater_than: 0 }, allow_nil: true
  validates :rating, numericality: { only_integer: true, greater_than_or_equal_to: 1, less_than_or_equal_to: 5 }
  validates :visibility, presence: true
  validate :coffee_reference_or_name_present

  scope :visible, -> { visibility_public }
  scope :recent, -> { order(created_at: :desc) }

  def coffee_name
    coffee&.name || custom_coffee_name
  end

  private

  def coffee_reference_or_name_present
    return if coffee.present? || custom_coffee_name.present?

    errors.add(:base, "coffee or custom_coffee_name must be present")
  end
end
