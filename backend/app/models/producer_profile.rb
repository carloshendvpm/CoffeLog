class ProducerProfile < ApplicationRecord
  belongs_to :user
  has_many :coffees, dependent: :destroy

  validates :brand_name, presence: true, length: { maximum: 140 }
  validates :region, length: { maximum: 140 }
end
