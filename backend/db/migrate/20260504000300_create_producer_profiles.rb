class CreateProducerProfiles < ActiveRecord::Migration[7.0]
  def change
    create_table :producer_profiles do |t|
      t.references :user, null: false, foreign_key: true, index: { unique: true }
      t.string :brand_name, null: false
      t.text :story
      t.string :region
      t.string :instagram_url
      t.string :whatsapp_url
      t.string :website_url

      t.timestamps
    end
  end
end
