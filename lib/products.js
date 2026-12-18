// ছবি যোগ করতে নিচের প্রতিটি প্রোডাক্টের image: "" এর ভেতরে ছবির লিংক বসান।
// যেমন: image: "https://example.com/jacket.jpg"
export const products = [
  // ---------- Winter Cloth ----------
  { id: "w1", category: "Winter Cloth", name: "Premium Hoodie", price: 1450, image: "https://i.pinimg.com/736x/71/25/63/71256359ee90a2ee405590f9b72e8f88.jpg", details: "Stylish and warm hoodie with a soft fleece lining." },
  { id: "w2", category: "Winter Cloth", name: "Leather Jacket", price: 3200, image: "https://i.pinimg.com/1200x/f6/8a/13/f68a1338e49ff7515a3880f1ed3491d2.jpg", details: "Stylish and windproof leather jacket with a warm inner lining." },
  { id: "w3", category: "Winter Cloth", name: "Woolen Sweater", price: 1250, image: "https://i.pinimg.com/736x/87/c4/4b/87c44b34fb80a14feccc3b8b5d2224f1.jpg", details: "Classic sweater made of 100% wool, available in all sizes." },
  { id: "l1", category: "Lotion", name: "Vitamin E Body Lotion", price: 380, image: "https://i.pinimg.com/1200x/8d/03/8d/8d038dd2cea13d9fae07fc8a06bed691.jpg", details: "Eliminates skin dryness in winter and locks in moisture for 24 hours." },
  { id: "l2", category: "Lotion", name: "Aloe Vera Moisturizer", price: 320, image: "https://i.pinimg.com/736x/78/b8/3b/78b83b67953f395f8fc28d7d582d53b0.jpg", details: "Lightweight moisturizer enriched with aloe vera, suitable for all skin types." },
  { id: "l3", category: "Lotion", name: "Cocoa Butter Cream", price: 450, image: "https://i.pinimg.com/736x/56/bb/ee/56bbeeed76278d20335924632e1eb655.jpg", details: "Cocoa butter cream is highly effective for cracked skin." },
];
export const categories = ["Winter Cloth", "Lotion"];
export const getProduct = (id) => products.find((p) => p.id === id);
