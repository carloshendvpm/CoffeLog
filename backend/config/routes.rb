Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      post "auth/register", to: "auth#register"
      post "auth/login", to: "auth#login"
      get "me", to: "auth#me"

      resources :coffees
      resources :producers, only: %i[index show]
      resource :producer_profile, only: %i[show update]
      resource :consumer_profile, only: %i[show update]
      resources :brew_logs

      namespace :my do
        resources :brew_logs, only: %i[index]
      end

      get "dashboard", to: "dashboard#show"
    end
  end
end
