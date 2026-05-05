class User < ApplicationRecord
  has_secure_password

  enum role: { consumer: 0, producer: 1, admin: 2 }

  has_one :consumer_profile, dependent: :destroy
  has_one :producer_profile, dependent: :destroy
  has_many :brew_logs, dependent: :destroy

  validates :name, presence: true, length: { maximum: 120 }
  validates :email, presence: true, uniqueness: { case_sensitive: false }, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :password, length: { minimum: 6 }, if: -> { password.present? }
  validates :role, presence: true

  before_validation :normalize_email

  private

  def normalize_email
    self.email = email.to_s.strip.downcase
  end
end
