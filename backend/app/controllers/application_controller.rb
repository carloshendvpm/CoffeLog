class ApplicationController < ActionController::API
  before_action :set_current_user_from_token

  attr_reader :current_user

  rescue_from ActiveRecord::RecordNotFound, with: :render_not_found

  private

  def authenticate_user!
    render_error("Unauthorized", status: :unauthorized) unless @current_user
  end

  def set_current_user_from_token
    token = request.headers["Authorization"].to_s.split.last
    payload = JsonWebToken.decode(token)
    @current_user = User.find_by(id: payload && payload[:user_id])
  end

  def authorize!(condition, message = "Forbidden")
    return true if condition

    render_error(message, status: :forbidden)
    false
  end

  def render_success(data = nil, status: :ok, meta: nil, **kwargs)
    payload = kwargs.presence || (data.is_a?(Hash) ? data : { data: data })
    payload[:meta] = meta if meta
    render json: payload, status: status
  end

  def render_error(message, status: :unprocessable_entity, details: nil)
    payload = { error: { message: message } }
    payload[:error][:details] = details if details
    render json: payload, status: status
  end

  def render_validation_errors(record)
    render_error("Validation failed", details: record.errors.to_hash(true))
  end

  def render_not_found
    render_error("Not found", status: :not_found)
  end

  def pagination(collection)
    page = params.fetch(:page, 1).to_i
    page = 1 if page < 1
    per_page = params.fetch(:per_page, 20).to_i
    per_page = 20 if per_page < 1
    per_page = [per_page, 50].min
    total = collection.count

    [
      collection.limit(per_page).offset((page - 1) * per_page),
      { page: page, per_page: per_page, total: total }
    ]
  end
end
