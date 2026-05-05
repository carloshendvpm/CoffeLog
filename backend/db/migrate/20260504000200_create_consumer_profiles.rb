class CreateConsumerProfiles < ActiveRecord::Migration[7.0]
  def change
    create_table :consumer_profiles do |t|
      t.references :user, null: false, foreign_key: true, index: { unique: true }
      t.text :bio
      t.integer :experience_level, null: false, default: 0
      t.jsonb :preferred_methods, null: false, default: []
      t.string :grinder
      t.jsonb :equipment, null: false, default: []

      t.timestamps
    end
  end
end
