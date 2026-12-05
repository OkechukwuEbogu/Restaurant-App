// menuItems.js - all the dishes in one place.
// These dishes, prices and dietary tags are placeholders: please check them against
// your real recipes, since dietary and allergen information needs to be accurate.

// The category names, in the order they appear on the page
export const categories = ["Starters", "Mains", "Desserts", "Beverages"];

// "available" will let the admin hide a dish later
export const menuItems = [
  // ----- Starters -----
  {
    id: 1,
    category: "Starters",
    name: "Suya Skewers",
    price: 14,
    available: true,
    description:
      "Thin-sliced beef grilled over open flame and dusted with spice.",
    ingredients: ["Beef", "Onions", "Tomato", "Yaji spice (contains peanuts)"],
    dietary: ["spicy", "gluten-free"],
  },
  {
    id: 2,
    category: "Starters",
    name: "Akara",
    price: 10,
    available: true,
    description:
      "Crispy black-eyed pea fritters served with a fresh pepper sauce.",
    ingredients: ["Black-eyed peas", "Onion", "Scotch bonnet", "Vegetable oil"],
    dietary: ["vegan", "gluten-free"],
  },
  {
    id: 3,
    category: "Starters",
    name: "Chicken Pepper Soup",
    price: 12,
    available: true,
    description:
      "A light, fragrant broth with warming spices and tender chicken.",
    ingredients: [
      "Chicken",
      "Scent leaf",
      "Pepper soup spices",
      "Scotch bonnet",
    ],
    dietary: ["spicy", "gluten-free"],
  },
  {
    id: 4,
    category: "Starters",
    name: "Moi Moi",
    price: 9,
    available: true,
    description: "Steamed savory bean pudding, soft and smooth.",
    ingredients: ["Black-eyed peas", "Red pepper", "Onion", "Vegetable oil"],
    dietary: ["vegetarian", "gluten-free"],
  },

  // ----- Mains -----
  {
    id: 5,
    category: "Mains",
    name: "Jollof Rice & Chicken",
    price: 22,
    available: true,
    description: "Smoky tomato rice with grilled chicken and fried plantain.",
    ingredients: [
      "Rice",
      "Tomato",
      "Red pepper",
      "Scotch bonnet",
      "Chicken",
      "Plantain",
    ],
    dietary: ["spicy", "gluten-free"],
  },
  {
    id: 6,
    category: "Mains",
    name: "Egusi Soup & Pounded Yam",
    price: 25,
    available: true,
    description:
      "Rich melon seed soup with leafy greens, served with soft pounded yam.",
    ingredients: ["Melon seeds", "Spinach", "Palm oil", "Beef", "Yam"],
    dietary: ["spicy", "gluten-free"],
  },
  {
    id: 7,
    category: "Mains",
    name: "Vegetable Soup & Fufu",
    price: 23,
    available: true,
    description:
      "Leafy vegetable soup simmered with palm oil, served with fresh fufu.",
    ingredients: ["Leafy greens", "Palm oil", "Peppers", "Mushrooms", "Fufu"],
    dietary: ["vegan", "gluten-free"],
  },
  {
    id: 8,
    category: "Mains",
    name: "Grilled Tilapia",
    price: 26,
    available: true,
    description:
      "Whole tilapia marinated in pepper and spices, grilled and served with plantain.",
    ingredients: ["Tilapia", "Onions", "Pepper", "Lime", "Plantain"],
    dietary: ["spicy", "gluten-free"],
  },

  // ----- Desserts -----
  {
    id: 9,
    category: "Desserts",
    name: "Dodo & Ice Cream",
    price: 9,
    available: true,
    description:
      "Sweet fried plantain with vanilla ice cream and a drizzle of honey.",
    ingredients: ["Plantain", "Vanilla ice cream", "Honey"],
    dietary: ["vegetarian", "gluten-free"],
  },
  {
    id: 10,
    category: "Desserts",
    name: "Chin Chin",
    price: 7,
    available: true,
    description:
      "Crunchy, lightly sweet fried dough bites with a hint of nutmeg.",
    ingredients: ["Flour", "Sugar", "Butter", "Nutmeg", "Egg"],
    dietary: ["vegetarian"],
  },

  // ----- Beverages -----
  {
    id: 11,
    category: "Beverages",
    name: "Zobo",
    price: 5,
    available: true,
    description:
      "Chilled hibiscus drink infused with ginger, cloves and pineapple.",
    ingredients: ["Hibiscus", "Ginger", "Cloves", "Pineapple"],
    dietary: ["vegan", "gluten-free"],
  },
  {
    id: 12,
    category: "Beverages",
    name: "Chapman",
    price: 6,
    available: true,
    description:
      "A fruity, fizzy non-alcoholic cocktail with citrus and grenadine.",
    ingredients: ["Orange", "Grenadine", "Soda", "Lime", "Cucumber"],
    dietary: [],
  },
];
