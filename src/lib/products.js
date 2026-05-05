export const products = [
  {
    id: 1,
    name: "XL Gourmet Cookies",
    price: "$4.50",
    image: "https://153287555.cdn6.editmysite.com/uploads/1/5/3/2/153287555/B7Z232WQ5NWZ6XSB2RXWA25G.jpeg",
    desc: "Our signature oversized cookies, baked fresh daily with premium ingredients. Crispy edges and a gooey center.",
    category: "Cookies",
    details: "Choose from Chocolate Chip, Red Velvet, Snickerdoodle, or Double Chocolate. Each cookie is approximately 6oz."
  },
  {
    id: 2,
    name: "Decadent Cake Jars",
    price: "$8.00",
    image: "https://153287555.cdn6.editmysite.com/uploads/1/5/3/2/153287555/IZTQJDZ25LC6BJJ3JYEXASPW.jpeg",
    desc: "Layers of moist cake and rich frosting in a convenient, giftable jar.",
    category: "Cake Jars",
    details: "Available in Vanilla Bean, Strawberry Shortcake, and Triple Chocolate layers."
  },
  {
    id: 3,
    name: "Mini Pancake Bar",
    price: "$12.00",
    image: "https://153287555.cdn6.editmysite.com/uploads/1/5/3/2/153287555/M5P2FXOWCCTAGD7XASZYO5AW.jpeg",
    desc: "Fluffy bite-sized pancakes with your choice of gourmet toppings.",
    category: "Pancakes",
    details: "Served in a 12oz container with your choice of Nutella, Biscoff, or fresh berry toppings."
  },
  {
    id: 4,
    name: "Artisanal Cookie Jars",
    price: "$15.00",
    image: "https://153287555.cdn6.editmysite.com/uploads/1/5/3/2/153287555/2HFYZKQGYSSYWYDY3PMEE2DA.jpeg",
    desc: "A dozen of our mini signature cookies packed in a beautiful reusable jar.",
    category: "Cookies",
    details: "Perfect for gifting. Includes a mix of our 4 top-selling flavors."
  },
  {
    id: 5,
    name: "Cinnamon Roll Pack",
    price: "$18.00",
    image: "https://153287555.cdn6.editmysite.com/uploads/1/5/3/2/153287555/S6K2L3M4N5O6P7Q8R9S0T1U2.jpeg", // Placeholder if not real
    desc: "A pack of 4 giant, gooey cinnamon rolls with cream cheese frosting.",
    category: "Breads",
    details: "Baked fresh every morning. Microwave for 20 seconds for that 'just out of the oven' experience."
  },
  {
    id: 6,
    name: "Brownie Box",
    price: "$22.00",
    image: "https://153287555.cdn6.editmysite.com/uploads/1/5/3/2/153287555/W2X3Y4Z5A6B7C8D9E0F1G2H3.jpeg", // Placeholder
    desc: "Assorted fudgy brownies with different toppings and swirls.",
    category: "Bars",
    details: "Includes 6 large squares: 2 Salted Caramel, 2 Walnut, 2 Original Fudge."
  }
];

export const categories = [
  { name: "All", count: products.length, icon: "✨" },
  { name: "Cookies", count: products.filter(p => p.category === "Cookies").length, icon: "🍪" },
  { name: "Cake Jars", count: products.filter(p => p.category === "Cake Jars").length, icon: "🧁" },
  { name: "Pancakes", count: products.filter(p => p.category === "Pancakes").length, icon: "🥞" },
  { name: "Breads", count: products.filter(p => p.category === "Breads").length, icon: "🍞" }
];
