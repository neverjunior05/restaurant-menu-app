export type Diet = "vegetarian" | "vegan" | "gluten-free" | "spicy" | "nut-free" | "dairy-free";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  diets: Diet[];
  popular?: boolean;
  image: string;
}

export interface Category {
  id: string;
  name: string;
  tagline: string;
}

export const categories: Category[] = [
  { id: "starters", name: "Starters", tagline: "Light bites to begin" },
  { id: "mains", name: "Mains", tagline: "Hearty signature plates" },
  { id: "pizza", name: "Wood-Fired Pizza", tagline: "Stone-baked & bubbly" },
  { id: "desserts", name: "Desserts", tagline: "Sweet endings" },
  { id: "drinks", name: "Drinks", tagline: "Crafted refreshments" },
];

export const dietMeta: Record<Diet, { label: string; short: string; icon: string }> = {
  vegetarian: { label: "Vegetarian", short: "VG", icon: "🌱" },
  vegan: { label: "Vegan", short: "VE", icon: "🌿" },
  "gluten-free": { label: "Gluten-Free", short: "GF", icon: "🌾" },
  spicy: { label: "Spicy", short: "S", icon: "🌶️" },
  "nut-free": { label: "Nut-Free", short: "NF", icon: "🥜" },
  "dairy-free": { label: "Dairy-Free", short: "DF", icon: "🥛" },
};

const img = (url: string) => `${url}?auto=compress&cs=tinysrgb&fit=crop&w=800&h=600`;

export const menuItems: MenuItem[] = [
  // Starters
  { id: "s1", name: "Charred Corn Ribs", description: "Sweet corn cut into ribs, chili-lime butter, cotija, cilantro.", price: 11, category: "starters", diets: ["vegetarian", "gluten-free", "spicy"], popular: true, image: img("https://images.pexels.com/photos/34722044/pexels-photo-34722044.jpeg") },
  { id: "s2", name: "Burrata & Heirloom", description: "Creamy burrata, heirloom tomatoes, basil oil, aged balsamic.", price: 14, category: "starters", diets: ["vegetarian", "gluten-free", "nut-free"], image: img("https://images.pexels.com/photos/3669501/pexels-photo-3669501.jpeg") },
  { id: "s3", name: "Crispy Cauliflower", description: "Golden florets, gochujang glaze, sesame, spring onion.", price: 10, category: "starters", diets: ["vegan", "spicy", "dairy-free"], image: img("https://images.pexels.com/photos/35071824/pexels-photo-35071824.jpeg") },
  { id: "s4", name: "Smoked Beef Tartare", description: "Hand-cut beef, capers, shallot, quail yolk, sourdough crisps.", price: 16, category: "starters", diets: ["dairy-free"], image: img("https://images.pexels.com/photos/13806702/pexels-photo-13806702.jpeg") },

  // Mains
  { id: "m1", name: "Ember Ribeye", description: "12oz grass-fed ribeye, bone marrow butter, charred greens.", price: 38, category: "mains", diets: ["gluten-free", "nut-free"], popular: true, image: img("https://images.pexels.com/photos/1639559/pexels-photo-1639559.jpeg") },
  { id: "m2", name: "Miso Glazed Salmon", description: "Faroe salmon, miso glaze, forbidden rice, bok choy.", price: 29, category: "mains", diets: ["gluten-free", "dairy-free", "nut-free"], image: img("https://images.pexels.com/photos/12266289/pexels-photo-12266289.jpeg") },
  { id: "m3", name: "Wild Mushroom Risotto", description: "Carnaroli rice, porcini, truffle, aged parmesan.", price: 24, category: "mains", diets: ["vegetarian", "gluten-free"], image: img("https://images.pexels.com/photos/11190138/pexels-photo-11190138.jpeg") },
  { id: "m4", name: "Harissa Chickpea Bowl", description: "Roasted chickpeas, harissa, quinoa, tahini, pickled veg.", price: 19, category: "mains", diets: ["vegan", "spicy", "dairy-free", "gluten-free"], image: img("https://images.pexels.com/photos/6631967/pexels-photo-6631967.jpeg") },

  // Pizza
  { id: "p1", name: "Margherita di Bufala", description: "San Marzano, buffalo mozzarella, basil, EVOO.", price: 18, category: "pizza", diets: ["vegetarian", "nut-free"], popular: true, image: img("https://images.pexels.com/photos/31596394/pexels-photo-31596394.jpeg") },
  { id: "p2", name: "Nduja & Honey", description: "Spicy nduja, mozzarella, hot honey drizzle, oregano.", price: 21, category: "pizza", diets: ["spicy", "nut-free"], image: img("https://images.pexels.com/photos/5908255/pexels-photo-5908255.jpeg") },
  { id: "p3", name: "Garden Verde", description: "Pesto base, zucchini, artichoke, arugula, vegan mozz.", price: 20, category: "pizza", diets: ["vegan", "dairy-free"], image: img("https://images.pexels.com/photos/26575528/pexels-photo-26575528.jpeg") },

  // Desserts
  { id: "d1", name: "Molten Chocolate", description: "Warm dark chocolate cake, salted caramel, vanilla gelato.", price: 12, category: "desserts", diets: ["vegetarian"], popular: true, image: img("https://images.pexels.com/photos/33813614/pexels-photo-33813614.jpeg") },
  { id: "d2", name: "Lemon Basil Tart", description: "Zesty lemon curd, basil, torched meringue, shortbread.", price: 11, category: "desserts", diets: ["vegetarian", "nut-free"], image: img("https://images.pexels.com/photos/28869115/pexels-photo-28869115.jpeg") },
  { id: "d3", name: "Coconut Panna Cotta", description: "Silky coconut cream, mango, passionfruit, mint.", price: 10, category: "desserts", diets: ["vegan", "gluten-free", "dairy-free"], image: img("https://images.pexels.com/photos/5640039/pexels-photo-5640039.jpeg") },

  // Drinks
  { id: "b1", name: "Smoked Old Fashioned", description: "Bourbon, demerara, bitters, applewood smoke.", price: 15, category: "drinks", diets: ["vegan", "gluten-free"], image: img("https://images.pexels.com/photos/7594151/pexels-photo-7594151.jpeg") },
  { id: "b2", name: "Garden Spritz", description: "Elderflower, cucumber, prosecco, soda, mint.", price: 13, category: "drinks", diets: ["vegetarian", "gluten-free"], image: img("https://images.pexels.com/photos/7259022/pexels-photo-7259022.jpeg") },
  { id: "b3", name: "Cold Brew Tonic", description: "House cold brew, tonic, orange, over ice.", price: 7, category: "drinks", diets: ["vegan", "gluten-free", "dairy-free"], image: img("https://images.pexels.com/photos/4869290/pexels-photo-4869290.jpeg") },
];

export const heroImage = "https://images.pexels.com/photos/34723813/pexels-photo-34723813.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1920&h=1080";
