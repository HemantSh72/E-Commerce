const mongoose = require("mongoose");
const Product = require("./models/Product");
require("dotenv").config();

const productData = [
  // --- MEN'S CATEGORY ---
  {
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop",
    title: "Organic Cotton T-Shirt",
    description: "Premium soft organic cotton t-shirt, breathable and durable.",
    category: "men",
    brand: "h&m", 
    price: 35,
    salePrice: 29,
    totalStock: 100,
    averageReview: 4.5,
  },
  {
    image: "https://images.unsplash.com/photo-1617137968427-85924c809a29?q=80&w=1780&auto=format&fit=crop",
    title: "Slim Fit Blazer",
    description: "A modern slim fit blazer suitable for business and casual events.",
    category: "men",
    brand: "zara",
    price: 150,
    salePrice: 129,
    totalStock: 40,
    averageReview: 4.8,
  },
  {
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop",
    title: "Vintage Denim Shirt",
    description: "Rugged denim shirt with a vintage wash finish.",
    category: "men",
    brand: "levi",
    price: 65,
    salePrice: 55,
    totalStock: 60,
    averageReview: 4.3,
  },
  {
    image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=2070&auto=format&fit=crop",
    title: "Men's Chino Pants",
    description: "Comfortable stretch chinos available in beige and navy.",
    category: "men",
    brand: "h&m",
    price: 50,
    salePrice: 45,
    totalStock: 75,
    averageReview: 4.6,
  },
  {
    image: "https://images.unsplash.com/photo-1550928431-ee0ec6db30d3?q=80&w=2070&auto=format&fit=crop",
    title: "Bomber Jacket",
    description: "Classic lightweight bomber jacket with ribbed cuffs.",
    category: "men",
    brand: "zara",
    price: 120,
    salePrice: 0,
    totalStock: 30,
    averageReview: 4.7,
  },

  // --- WOMEN'S CATEGORY ---
  {
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa5e7?q=80&w=2072&auto=format&fit=crop",
    title: "Classic Denim Jacket",
    description: "Timeless blue denim jacket with button-up closure.",
    category: "women",
    brand: "levi",
    price: 90,
    salePrice: 79,
    totalStock: 60,
    averageReview: 4.4,
  },
  {
    image: "https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?q=80&w=1964&auto=format&fit=crop",
    title: "Floral Summer Dress",
    description: "Lightweight rayon dress with a vibrant floral print.",
    category: "women",
    brand: "h&m",
    price: 55,
    salePrice: 39,
    totalStock: 50,
    averageReview: 4.7,
  },
  {
    image: "https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?q=80&w=1780&auto=format&fit=crop",
    title: "High-Waist Skinny Jeans",
    description: "Super stretch high-waist jeans for maximum comfort.",
    category: "women",
    brand: "zara",
    price: 60,
    salePrice: 49,
    totalStock: 80,
    averageReview: 4.5,
  },
  {
    image: "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?q=80&w=2070&auto=format&fit=crop",
    title: "Silk Blouse",
    description: "Elegant silk blouse ideal for office or evening wear.",
    category: "women",
    brand: "h&m",
    price: 70,
    salePrice: 0,
    totalStock: 45,
    averageReview: 4.2,
  },
  {
    image: "https://images.unsplash.com/photo-1551488852-080175b943d6?q=80&w=2070&auto=format&fit=crop",
    title: "Maxi Skirt",
    description: "Flowy bohemian style maxi skirt with elastic waistband.",
    category: "women",
    brand: "zara",
    price: 45,
    salePrice: 35,
    totalStock: 55,
    averageReview: 4.6,
  },

  // --- KIDS CATEGORY ---
  {
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=1935&auto=format&fit=crop",
    title: "Kids Graphic T-Shirt",
    description: "Playful graphic tee made from soft cotton.",
    category: "kids",
    brand: "h&m",
    price: 25,
    salePrice: 18,
    totalStock: 100,
    averageReview: 4.8,
  },
  {
    image: "https://images.unsplash.com/photo-1519238263496-65260f3e2305?q=80&w=1935&auto=format&fit=crop",
    title: "Denim Overalls",
    description: "Durable denim overalls with adjustable straps.",
    category: "kids",
    brand: "levi",
    price: 40,
    salePrice: 32,
    totalStock: 40,
    averageReview: 4.5,
  },
  {
    image: "https://images.unsplash.com/photo-1621452773781-0f992fd0f5d9?q=80&w=1887&auto=format&fit=crop",
    title: "Kids Rain Jacket",
    description: "Waterproof yellow raincoat with hood.",
    category: "kids",
    brand: "adidas",
    price: 55,
    salePrice: 45,
    totalStock: 30,
    averageReview: 4.9,
  },
  {
    image: "https://images.unsplash.com/photo-1622290291314-e58f2d59dfc3?q=80&w=2070&auto=format&fit=crop",
    title: "Kids Sneakers",
    description: "Velcro strap sneakers for easy on and off.",
    category: "kids",
    brand: "nike",
    price: 45,
    salePrice: 0,
    totalStock: 60,
    averageReview: 4.7,
  },

  // --- FOOTWEAR CATEGORY ---
  {
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop",
    title: "Nike Air Red",
    description: "High-performance running shoes with breathable mesh.",
    category: "footwear",
    brand: "nike",
    price: 130,
    salePrice: 109,
    totalStock: 30,
    averageReview: 4.8,
  },
  {
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1964&auto=format&fit=crop",
    title: "Green Running Shoes",
    description: "Comfortable trainers with advanced grip technology.",
    category: "footwear",
    brand: "nike",
    price: 140,
    salePrice: 119,
    totalStock: 25,
    averageReview: 4.9,
  },
  {
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1887&auto=format&fit=crop",
    title: "White Court Sneakers",
    description: "Minimalist leather sneakers for everyday wear.",
    category: "footwear",
    brand: "adidas",
    price: 95,
    salePrice: 85,
    totalStock: 45,
    averageReview: 4.6,
  },
  {
    image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?q=80&w=2015&auto=format&fit=crop",
    title: "Leather Chelsea Boots",
    description: "Classic brown leather boots with elastic side panels.",
    category: "footwear",
    brand: "zara",
    price: 180,
    salePrice: 159,
    totalStock: 20,
    averageReview: 4.7,
  },

  // --- ACCESSORIES CATEGORY ---
  {
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop",
    title: "Minimalist Wristwatch",
    description: "Elegant analog watch with a leather strap.",
    category: "accessories",
    brand: "h&m",
    price: 160,
    salePrice: 139,
    totalStock: 50,
    averageReview: 4.5,
  },
  {
    image: "https://images.unsplash.com/photo-1589363360147-4f2d5154a557?q=80&w=1887&auto=format&fit=crop",
    title: "Travel Backpack",
    description: "Durable canvas backpack with dedicated laptop sleeve.",
    category: "accessories",
    brand: "nike",
    price: 95,
    salePrice: 85,
    totalStock: 40,
    averageReview: 4.6,
  },
  {
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1780&auto=format&fit=crop",
    title: "Aviator Sunglasses",
    description: "Classic aviator style sunglasses with UV400 protection.",
    category: "accessories",
    brand: "levi",
    price: 150,
    salePrice: 120,
    totalStock: 35,
    averageReview: 4.7,
  },
  {
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1935&auto=format&fit=crop",
    title: "Leather Wallet",
    description: "Genuine leather bi-fold wallet with RFID protection.",
    category: "accessories",
    brand: "zara",
    price: 50,
    salePrice: 0,
    totalStock: 60,
    averageReview: 4.4,
  },
  {
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2070&auto=format&fit=crop",
    title: "Wool Scarf",
    description: "Soft merino wool scarf to keep you warm in winter.",
    category: "accessories",
    brand: "h&m",
    price: 120,
    salePrice: 99,
    totalStock: 25,
    averageReview: 4.8,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to DB...");

    // Clear existing products
    await Product.deleteMany({});
    console.log("Existing products cleared.");

    // Insert new seeded data
    await Product.insertMany(productData);
    console.log("Product data seeded successfully!");

    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDB();