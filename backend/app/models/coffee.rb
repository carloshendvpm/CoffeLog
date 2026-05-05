class Coffee < ApplicationRecord
  BREW_METHODS = ConsumerProfile::BREW_METHODS

  belongs_to :producer_profile
  has_many :brew_logs, dependent: :nullify

  enum process: { natural: 0, washed: 1, honey: 2, other: 3 }, _prefix: true
  enum roast_level: { light: 0, medium: 1, dark: 2 }
  enum status: { active: 0, inactive: 1 }

  validates :name, presence: true, length: { maximum: 160 }
  validates :process, :roast_level, :status, presence: true
  validates :price_cents, numericality: { greater_than_or_equal_to: 0 }, allow_nil: true
  validate :recommended_methods_are_supported

  scope :visible, -> { active }
  scope :by_roast_level, ->(value) { where(roast_level: value) if value.present? }
  scope :by_region, ->(value) { where("region ILIKE ?", "%#{sanitize_sql_like(value)}%") if value.present? }
  scope :by_producer, ->(value) { where(producer_profile_id: value) if value.present? }
  scope :by_method, ->(value) { where("recommended_methods @> ?", [value].to_json) if value.present? }

  private

  def recommended_methods_are_supported
    invalid = Array(recommended_methods) - BREW_METHODS
    errors.add(:recommended_methods, "contains unsupported methods: #{invalid.join(', ')}") if invalid.any?
  end
end
