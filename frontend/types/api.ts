export type Role = "consumer" | "producer" | "admin";

export type ProducerProfile = {
  id: number;
  user_id: number;
  brand_name: string;
  story?: string;
  region?: string;
  instagram_url?: string;
  whatsapp_url?: string;
  website_url?: string;
  coffees?: Coffee[];
};

export type ConsumerProfile = {
  id: number;
  user_id: number;
  name: string;
  bio?: string;
  experience_level: "beginner" | "intermediate" | "advanced";
  preferred_methods: string[];
  grinder?: string;
  equipment: string[];
};

export type User = {
  id: number;
  name: string;
  email: string;
  role: Role;
  consumer_profile?: ConsumerProfile;
  producer_profile?: ProducerProfile;
};

export type Coffee = {
  id: number;
  producer_profile_id: number;
  producer: ProducerProfile;
  name: string;
  description?: string;
  region?: string;
  variety?: string;
  process: "natural" | "washed" | "honey" | "other";
  roast_level: "light" | "medium" | "dark";
  tasting_notes: string[];
  recommended_methods: string[];
  price_cents?: number;
  purchase_url?: string;
  image_url?: string;
  status: "active" | "inactive";
  brew_logs?: BrewLog[];
};

export type BrewLog = {
  id: number;
  user_id: number;
  user_name: string;
  coffee_id?: number;
  coffee_name?: string;
  coffee?: {
    id: number;
    name: string;
    producer: string;
  };
  method: string;
  coffee_grams: string;
  water_ml: number;
  grind_size?: string;
  water_temperature?: number;
  brew_time_seconds?: number;
  notes?: string;
  rating: number;
  visibility: "public" | "private";
  image_url?: string;
  created_at: string;
};

export type Paginated<T extends string, V> = {
  [key in T]: V;
} & {
  meta?: {
    page: number;
    per_page: number;
    total: number;
  };
};
