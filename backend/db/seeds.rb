puts "Cleaning database..."
BrewLog.destroy_all
Coffee.destroy_all
ConsumerProfile.destroy_all
ProducerProfile.destroy_all
User.destroy_all

puts "Creating users..."
producer_user = User.create!(
  name: "Sítio Boa Vista",
  email: "produtor@coffelog.test",
  password: "password",
  role: :producer
)

producer_profile = producer_user.create_producer_profile!(
  brand_name: "Sítio Boa Vista",
  story: "Pequena produção familiar focada em cafés doces, rastreáveis e de secagem cuidadosa.",
  region: "Mantiqueira de Minas",
  instagram_url: "https://instagram.com/sitioboavista",
  whatsapp_url: "https://wa.me/5511999999999",
  website_url: "https://example.com/sitio-boa-vista"
)

roaster_user = User.create!(
  name: "Torra Clara",
  email: "torra@coffelog.test",
  password: "password",
  role: :producer
)

roaster_profile = roaster_user.create_producer_profile!(
  brand_name: "Torra Clara",
  story: "Torrefação independente com curadoria de microlotes brasileiros para métodos filtrados.",
  region: "Curitiba, PR",
  instagram_url: "https://instagram.com/torraclara",
  whatsapp_url: "https://wa.me/5541999999999"
)

consumer_user = User.create!(
  name: "Ana Café",
  email: "ana@coffelog.test",
  password: "password",
  role: :consumer
)

consumer_user.create_consumer_profile!(
  bio: "Começando no mundo dos cafés especiais e testando receitas simples em casa.",
  experience_level: :beginner,
  preferred_methods: ["V60", "French Press"],
  grinder: "Moedor manual",
  equipment: ["Balança", "Chaleira bico fino"]
)

puts "Creating coffees..."
coffee_a = producer_profile.coffees.create!(
  name: "Boa Vista Natural",
  description: "Café doce, com corpo médio e finalização lembrando frutas amarelas.",
  region: "Mantiqueira de Minas",
  variety: "Catuaí Amarelo",
  process: :natural,
  roast_level: :medium,
  tasting_notes: ["mel", "pêssego", "chocolate ao leite"],
  recommended_methods: ["V60", "French Press"],
  price_cents: 4200,
  purchase_url: "https://example.com/comprar/boa-vista-natural",
  image_url: "https://images.unsplash.com/photo-1442512595331-e89e73853f31",
  status: :active
)

coffee_b = roaster_profile.coffees.create!(
  name: "Serra Lavado",
  description: "Perfil limpo e cítrico, indicado para quem quer entender acidez em cafés especiais.",
  region: "Caparaó",
  variety: "Bourbon",
  process: :washed,
  roast_level: :light,
  tasting_notes: ["laranja", "floral", "caramelo"],
  recommended_methods: ["V60", "Aeropress"],
  price_cents: 4800,
  purchase_url: "https://example.com/comprar/serra-lavado",
  image_url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
  status: :active
)

puts "Creating brew logs..."
consumer_user.brew_logs.create!(
  coffee: coffee_a,
  method: "V60",
  coffee_grams: 15,
  water_ml: 250,
  grind_size: "Média",
  water_temperature: 92,
  brew_time_seconds: 180,
  notes: "Ficou doce e equilibrado. Próximo teste: moagem um pouco mais fina.",
  rating: 4,
  visibility: :public
)

consumer_user.brew_logs.create!(
  coffee: coffee_b,
  method: "Aeropress",
  coffee_grams: 16,
  water_ml: 220,
  grind_size: "Média-fina",
  water_temperature: 90,
  brew_time_seconds: 120,
  notes: "Acidez bem presente e final limpo.",
  rating: 5,
  visibility: :public
)

puts "Seed complete."
puts "Producer login: produtor@coffelog.test / password"
puts "Consumer login: ana@coffelog.test / password"
