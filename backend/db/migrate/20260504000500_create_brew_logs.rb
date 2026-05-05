class CreateBrewLogs < ActiveRecord::Migration[7.0]
  def change
    create_table :brew_logs do |t|
      t.references :user, null: false, foreign_key: true
      t.references :coffee, foreign_key: true
      t.string :custom_coffee_name
      t.string :method, null: false
      t.decimal :coffee_grams, precision: 6, scale: 2, null: false
      t.integer :water_ml, null: false
      t.string :grind_size
      t.integer :water_temperature
      t.integer :brew_time_seconds
      t.text :notes
      t.integer :rating, null: false
      t.integer :visibility, null: false, default: 0
      t.string :image_url

      t.timestamps
    end

    add_index :brew_logs, :method
    add_index :brew_logs, :visibility
    add_index :brew_logs, :created_at
  end
end
