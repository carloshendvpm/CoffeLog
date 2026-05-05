class JsonWebToken
  ALGORITHM = "HS256".freeze

  def self.encode(payload = {}, exp: 30.days.from_now, **claims)
    JWT.encode(payload.merge(claims).merge(exp: exp.to_i), secret, ALGORITHM)
  end

  def self.decode(token)
    JWT.decode(token, secret, true, algorithm: ALGORITHM).first.with_indifferent_access
  rescue JWT::DecodeError, JWT::ExpiredSignature
    nil
  end

  def self.secret
    Rails.application.secret_key_base
  end
end
