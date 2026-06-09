// Shared destinations data for all pages

var STANDARD_COSTS = [
  { category: "Accommodation", low: "$30-60/night", medium: "$80-150/night", high: "$250+/night" },
  { category: "Food",          low: "$15-30/day",   medium: "$35-65/day",    high: "$100+/day" },
  { category: "Transport",     low: "$5-15/day",    medium: "$20-40/day",    high: "$60+/day" },
  { category: "Activities",    low: "$10-25/day",   medium: "$30-70/day",    high: "$100+/day" }
];

var DESTINATIONS = [
  {
    id: "bali", name: "Bali", country: "Indonesia", continent: "Asia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    description: "Bali is a tropical paradise known for its stunning beaches, vibrant culture, ancient temples, and lush rice terraces.",
    budget: "MEDIUM", types: ["relaxation", "cultural", "nature"],
    attractions: ["Uluwatu Temple", "Tegalalang Rice Terrace", "Mount Batur", "Seminyak Beach"]
  },
  {
    id: "paris", name: "Paris", country: "France", continent: "Europe",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    description: "The City of Light captivates visitors with its romantic ambiance, world-class museums, and exquisite cuisine.",
    budget: "HIGH", types: ["cultural"],
    attractions: ["Eiffel Tower", "Louvre Museum", "Notre-Dame Cathedral", "Arc de Triomphe"]
  },
  {
    id: "tokyo", name: "Tokyo", country: "Japan", continent: "Asia",
    image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800&q=80",
    description: "A fascinating blend of ultra-modern and traditional culture with neon-lit streets and ancient temples.",
    budget: "HIGH", types: ["cultural", "adventure"],
    attractions: ["Senso-ji Temple", "Shibuya Crossing", "Meiji Shrine", "Tokyo Skytree"]
  },
  {
    id: "santorini", name: "Santorini", country: "Greece", continent: "Europe",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
    description: "Famous for whitewashed buildings, blue-domed churches, and breathtaking sunsets over the Aegean Sea.",
    budget: "HIGH", types: ["relaxation"],
    attractions: ["Oia Village", "Red Beach", "Akrotiri", "Fira"]
  },
  {
    id: "nyc", name: "New York City", country: "USA", continent: "North America",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    description: "The city that never sleeps offers world-famous landmarks, Broadway shows, and endless culinary delights.",
    budget: "HIGH", types: ["cultural"],
    attractions: ["Statue of Liberty", "Central Park", "Times Square", "Empire State Building"]
  },
  {
    id: "machu", name: "Machu Picchu", country: "Peru", continent: "South America",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80",
    description: "An ancient Incan citadel set high in the Andes Mountains. One of the world's most iconic archaeological sites.",
    budget: "MEDIUM", types: ["adventure", "cultural", "nature"],
    attractions: ["Huayna Picchu", "Sun Gate", "Inca Trail", "Sacred Valley"]
  },
  {
    id: "dubai", name: "Dubai", country: "UAE", continent: "Asia",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    description: "A futuristic city in the desert with ultra-modern architecture, luxury shopping, and golden beaches.",
    budget: "HIGH", types: ["relaxation", "adventure"],
    attractions: ["Burj Khalifa", "Palm Jumeirah", "Dubai Mall", "Desert Safari"]
  },
  {
    id: "iceland", name: "Iceland", country: "Iceland", continent: "Europe",
    image: "https://images.unsplash.com/photo-1539066834-3fa5463cf6f1?w=800&q=80",
    description: "Land of fire and ice — volcanoes, geysers, hot springs, and the magical Northern Lights.",
    budget: "HIGH", types: ["adventure", "nature"],
    attractions: ["Blue Lagoon", "Golden Circle", "Northern Lights", "Vatnajökull Glacier"]
  },
  {
    id: "maldives", name: "Maldives", country: "Maldives", continent: "Asia",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    description: "Tropical paradise with crystal-clear turquoise waters, white sandy beaches, and overwater villas.",
    budget: "HIGH", types: ["relaxation", "nature"],
    attractions: ["Male Atoll", "Banana Reef", "Hulhumale", "Vaadhoo Island"]
  },
  {
    id: "capetown", name: "Cape Town", country: "South Africa", continent: "Africa",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800&q=80",
    description: "A stunning coastal city with Table Mountain, beautiful beaches, wildlife, and vineyards.",
    budget: "MEDIUM", types: ["adventure", "nature", "cultural"],
    attractions: ["Table Mountain", "Cape of Good Hope", "Robben Island", "V&A Waterfront"]
  },
  {
    id: "amazon", name: "Amazon Rainforest", country: "Brazil", continent: "South America",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80",
    description: "The world's largest tropical rainforest, with incredible biodiversity and adventures down the Amazon River.",
    budget: "MEDIUM", types: ["adventure", "nature"],
    attractions: ["Manaus", "Anavilhanas Archipelago", "Jungle Lodges", "River Cruises"]
  },
  {
    id: "kyoto", name: "Kyoto", country: "Japan", continent: "Asia",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
    description: "Ancient capital of Japan, with classical Buddhist temples, gardens, geisha culture, and wooden houses.",
    budget: "MEDIUM", types: ["cultural", "relaxation"],
    attractions: ["Fushimi Inari Shrine", "Arashiyama Bamboo Grove", "Kinkaku-ji", "Gion District"]
  }
];

var TRAVEL_QUOTES = [
  { text: "Not all those who wander are lost.", author: "J.R.R. Tolkien" },
  { text: "Travel is the only thing you buy that makes you richer.", author: "Anonymous" },
  { text: "The world is a book and those who do not travel read only one page.", author: "Saint Augustine" },
  { text: "Adventure is worthwhile in itself.", author: "Amelia Earhart" },
  { text: "Travel far, travel wide, travel deep.", author: "Anonymous" }
];

// Simple localStorage helpers
function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function loadData(key, fallback) {
  var v = localStorage.getItem(key);
  if (v === null) return fallback;
  try { return JSON.parse(v); } catch (e) { return fallback; }
}
