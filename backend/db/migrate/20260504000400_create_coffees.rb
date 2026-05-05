class CreateCoffees < ActiveRecord::Migration[7.0]
  def change
    create_table :coffees do |t|
      t.references :producer_profile, null: false, foreign_key: true
      t.string :name, null: false
      t.text :description
      t.string :region
      t.string :variety
      t.integer :process, null: false, default: 0
      t.integer :roast_level, null: false, default: 1
      t.jsonb :tasting_notes, null: false, default: []
      t.jsonb :recommended_methods, null: false, default: []
      t.integer :price_cents
      t.string :purchase_url
      t.string :image_url
      t.integer :status, null: false, default: 0

      t.timestamps
    end

    add_index :coffees, :process
    add_index :coffees, :roast_level
    add_index :coffees, :region
    add_index :coffees, :status
  end
end
