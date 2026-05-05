# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[7.0].define(version: 2026_05_04_000500) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "plpgsql"

  create_table "brew_logs", force: :cascade do |t|
    t.bigint "user_id", null: false
    t.bigint "coffee_id"
    t.string "custom_coffee_name"
    t.string "method", null: false
    t.decimal "coffee_grams", precision: 6, scale: 2, null: false
    t.integer "water_ml", null: false
    t.string "grind_size"
    t.integer "water_temperature"
    t.integer "brew_time_seconds"
    t.text "notes"
    t.integer "rating", null: false
    t.integer "visibility", default: 0, null: false
    t.string "image_url"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["coffee_id"], name: "index_brew_logs_on_coffee_id"
    t.index ["created_at"], name: "index_brew_logs_on_created_at"
    t.index ["method"], name: "index_brew_logs_on_method"
    t.index ["user_id"], name: "index_brew_logs_on_user_id"
    t.index ["visibility"], name: "index_brew_logs_on_visibility"
  end

  create_table "coffees", force: :cascade do |t|
    t.bigint "producer_profile_id", null: false
    t.string "name", null: false
    t.text "description"
    t.string "region"
    t.string "variety"
    t.integer "process", default: 0, null: false
    t.integer "roast_level", default: 1, null: false
    t.jsonb "tasting_notes", default: [], null: false
    t.jsonb "recommended_methods", default: [], null: false
    t.integer "price_cents"
    t.string "purchase_url"
    t.string "image_url"
    t.integer "status", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["process"], name: "index_coffees_on_process"
    t.index ["producer_profile_id"], name: "index_coffees_on_producer_profile_id"
    t.index ["region"], name: "index_coffees_on_region"
    t.index ["roast_level"], name: "index_coffees_on_roast_level"
    t.index ["status"], name: "index_coffees_on_status"
  end

  create_table "consumer_profiles", force: :cascade do |t|
    t.bigint "user_id", null: false
    t.text "bio"
    t.integer "experience_level", default: 0, null: false
    t.jsonb "preferred_methods", default: [], null: false
    t.string "grinder"
    t.jsonb "equipment", default: [], null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["user_id"], name: "index_consumer_profiles_on_user_id", unique: true
  end

  create_table "producer_profiles", force: :cascade do |t|
    t.bigint "user_id", null: false
    t.string "brand_name", null: false
    t.text "story"
    t.string "region"
    t.string "instagram_url"
    t.string "whatsapp_url"
    t.string "website_url"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["user_id"], name: "index_producer_profiles_on_user_id", unique: true
  end

  create_table "users", force: :cascade do |t|
    t.string "name", null: false
    t.string "email", null: false
    t.string "password_digest", null: false
    t.integer "role", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_users_on_email", unique: true
  end

  add_foreign_key "brew_logs", "coffees"
  add_foreign_key "brew_logs", "users"
  add_foreign_key "coffees", "producer_profiles"
  add_foreign_key "consumer_profiles", "users"
  add_foreign_key "producer_profiles", "users"
end
