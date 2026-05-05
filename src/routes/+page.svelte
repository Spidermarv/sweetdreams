<script>
  let products = [
    {
      id: 1,
      name: "XL Gourmet Cookies",
      price: "$4.50",
      image: "https://153287555.cdn6.editmysite.com/uploads/1/5/3/2/153287555/B7Z232WQ5NWZ6XSB2RXWA25G.jpeg",
      desc: "Our signature oversized cookies, baked fresh daily with premium ingredients."
    },
    {
      id: 2,
      name: "Decadent Cake Jars",
      price: "$8.00",
      image: "https://153287555.cdn6.editmysite.com/uploads/1/5/3/2/153287555/IZTQJDZ25LC6BJJ3JYEXASPW.jpeg",
      desc: "Layers of moist cake and rich frosting in a convenient, giftable jar."
    },
    {
      id: 3,
      name: "Mini Pancake Bar",
      price: "$12.00",
      image: "https://153287555.cdn6.editmysite.com/uploads/1/5/3/2/153287555/M5P2FXOWCCTAGD7XASZYO5AW.jpeg",
      desc: "Fluffy bite-sized pancakes with your choice of gourmet toppings."
    },
    {
      id: 4,
      name: "Artisanal Cookie Jars",
      price: "$15.00",
      image: "https://153287555.cdn6.editmysite.com/uploads/1/5/3/2/153287555/2HFYZKQGYSSYWYDY3PMEE2DA.jpeg",
      desc: "A dozen of our mini signature cookies packed in a beautiful reusable jar."
    }
  ];

  let categories = [
    { name: "Cookies", count: 12, icon: "🍪" },
    { name: "Cake Jars", count: 8, icon: "🧁" },
    { name: "Pancakes", count: 5, icon: "🥞" },
    { name: "Breads", count: 6, icon: "🍞" }
  ];
</script>

<svelte:head>
  <title>Sweet Dreams & More | Homemade Happiness</title>
  <meta name="description" content="Artisanal homemade treats in El Paso. XL Cookies, Cake Jars, Mini Pancakes and more." />
</svelte:head>

<!-- HERO SECTION -->
<section class="hero">
  <div class="hero-bg">
    <img src="https://5d84e4dcb90244e30a8a.cdn6.editmysite.com/uploads/b/5d84e4dcb90244e30a8a7f4f537167025933e72938b166cf5dce953872584729/2026-03-10_22-19-41_1773202805.jpg" alt="Sweet Treats" />
  </div>
  <div class="container hero-content">
    <span class="eyebrow">Handcrafted with Love</span>
    <h1>Where <em>Homemade</em><br/>Meets Happiness</h1>
    <p>Indulge in our collection of artisanal treats, baked fresh in El Paso using family recipes and the finest ingredients.</p>
    <div class="hero-actions">
      <button class="premium-button">Explore Shop</button>
      <button class="btn-outline">Our Story</button>
    </div>
  </div>
</section>

<!-- FEATURES -->
<section class="features">
  <div class="container features-grid">
    <div class="feature-card">
      <div class="icon">✨</div>
      <h3>Fresh Daily</h3>
      <p>Everything is baked fresh every single morning.</p>
    </div>
    <div class="feature-card">
      <div class="icon">💝</div>
      <h3>Family Recipes</h3>
      <p>Passed down through generations of bakers.</p>
    </div>
    <div class="feature-card">
      <div class="icon">🚚</div>
      <h3>Local Delivery</h3>
      <p>Bringing sweetness directly to your doorstep.</p>
    </div>
  </div>
</section>

<!-- PRODUCTS SECTION -->
<section id="shop" class="products">
  <div class="container">
    <div class="section-header">
      <span class="eyebrow">Our Favorites</span>
      <h2>Featured Sweet Treats</h2>
    </div>
    
    <div class="products-grid">
      {#each products as product}
        <div class="product-card glass-card">
          <div class="product-image">
            <img src={product.image} alt={product.name} />
            <button class="add-to-cart">+</button>
          </div>
          <div class="product-info">
            <div class="product-meta">
              <h3>{product.name}</h3>
              <span class="price">{product.price}</span>
            </div>
            <p>{product.desc}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- CATEGORIES -->
<section class="categories">
  <div class="container">
    <div class="categories-grid">
      {#each categories as cat}
        <div class="category-item">
          <div class="cat-icon">{cat.icon}</div>
          <div class="cat-info">
            <h4>{cat.name}</h4>
            <span>{cat.count} Items</span>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- ABOUT SECTION -->
<section id="about" class="about">
  <div class="container about-grid">
    <div class="about-image">
      <div class="image-stack">
        <img src="https://5d84e4dcb90244e30a8a.cdn6.editmysite.com/uploads/b/5d84e4dcb90244e30a8a7f4f537167025933e72938b166cf5dce953872584729/IMG_8441_1773202772.jpeg" alt="Baking Process" class="main-img" />
        <div class="accent-box">Since 2024</div>
      </div>
    </div>
    <div class="about-content">
      <span class="eyebrow">The Sweet Story</span>
      <h2>Crafting Dreams in El Paso</h2>
      <p>Sweet Dreams & More began with a simple mission: to share the joy of homemade baking with our community. What started in a small kitchen has grown into El Paso's favorite destination for oversized cookies and innovative dessert jars.</p>
      <p>Every treat we make is a labor of love, using only the highest quality chocolates, freshest berries, and premium flours to ensure every bite is perfect.</p>
      <button class="premium-button">Read Full Story</button>
    </div>
  </div>
</section>

<!-- LOCATION & HOURS -->
<section id="contact" class="location">
  <div class="container">
    <div class="glass-card loc-card">
      <div class="loc-content">
        <h3>Visit Our Bakery</h3>
        <div class="info-row">
          <div class="info-item">
            <h4>Location</h4>
            <p>1037 Aircoupe Way<br/>El Paso, TX 79928</p>
          </div>
          <div class="info-item">
            <h4>Hours</h4>
            <p>Mon - Wed: 5pm - 9pm<br/>Thu: 5pm - 11pm<br/>Fri - Sat: 8am - 12am<br/>Sun: 9am - 5pm</p>
          </div>
        </div>
        <button class="premium-button">Get Directions</button>
      </div>
      <div class="loc-map">
        <!-- Map placeholder -->
        <div class="map-placeholder">
          <span>Map of El Paso</span>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
    height: 90vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    color: white;
  }
  
  .hero-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
  }
  
  .hero-bg::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, rgba(58, 31, 31, 0.8) 0%, rgba(58, 31, 31, 0.3) 60%, transparent 100%);
  }
  
  .hero-bg img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .hero-content {
    max-width: 700px;
  }
  
  .eyebrow {
    display: block;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: var(--blush);
    margin-bottom: 1.5rem;
    font-weight: 600;
  }
  
  h1 {
    font-size: 5rem;
    line-height: 1.1;
    margin-bottom: 2rem;
    font-weight: 300;
  }
  
  h1 em {
    font-style: italic;
    color: var(--blush);
  }
  
  .hero-content p {
    font-size: 1.2rem;
    margin-bottom: 3rem;
    opacity: 0.9;
    max-width: 500px;
  }
  
  .hero-actions {
    display: flex;
    gap: 1.5rem;
  }
  
  .btn-outline {
    background: transparent;
    border: 1px solid rgba(255, 255, 255, 0.5);
    color: white;
    padding: 0.8rem 2rem;
    border-radius: 100px;
    cursor: pointer;
    transition: var(--transition-smooth);
  }
  
  .btn-outline:hover {
    background: white;
    color: var(--text);
  }
  
  .features {
    padding: 6rem 0;
    margin-top: -4rem;
    position: relative;
    z-index: 10;
  }
  
  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
  }
  
  .feature-card {
    background: white;
    padding: 3rem 2rem;
    border-radius: 24px;
    text-align: center;
    box-shadow: var(--shadow-premium);
    transition: var(--transition-smooth);
  }
  
  .feature-card:hover {
    transform: translateY(-10px);
  }
  
  .feature-card .icon {
    font-size: 2.5rem;
    margin-bottom: 1.5rem;
  }
  
  .feature-card h3 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: var(--rose-dark);
  }
  
  .products {
    padding: 8rem 0;
    background: var(--white);
  }
  
  .section-header {
    text-align: center;
    margin-bottom: 5rem;
  }
  
  .section-header h2 {
    font-size: 3.5rem;
    color: var(--rose-dark);
  }
  
  .products-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 3rem;
  }
  
  .product-card {
    display: flex;
    overflow: hidden;
    height: 280px;
  }
  
  .product-image {
    width: 45%;
    position: relative;
  }
  
  .product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .add-to-cart {
    position: absolute;
    bottom: 1.5rem;
    right: 1.5rem;
    width: 40px;
    height: 40px;
    background: var(--rose-dark);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.5rem;
    cursor: pointer;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
  }
  
  .product-info {
    width: 55%;
    padding: 2.5rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  
  .product-meta {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 1rem;
  }
  
  .product-meta h3 {
    font-size: 1.8rem;
    color: var(--rose-dark);
  }
  
  .price {
    font-weight: bold;
    color: var(--rose);
    font-size: 1.2rem;
  }
  
  .categories {
    background: var(--rose-dark);
    padding: 4rem 0;
    color: white;
  }
  
  .categories-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2rem;
  }
  
  .category-item {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 1.5rem;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    cursor: pointer;
    transition: var(--transition-smooth);
  }
  
  .category-item:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.05);
  }
  
  .cat-icon {
    font-size: 2rem;
  }
  
  .cat-info h4 {
    font-size: 1.1rem;
  }
  
  .cat-info span {
    font-size: 0.8rem;
    opacity: 0.7;
  }
  
  .about {
    padding: 10rem 0;
  }
  
  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6rem;
    align-items: center;
  }
  
  .image-stack {
    position: relative;
    padding-right: 3rem;
    padding-bottom: 3rem;
  }
  
  .main-img {
    width: 100%;
    border-radius: 30px;
    box-shadow: var(--shadow-premium);
  }
  
  .accent-box {
    position: absolute;
    bottom: 0;
    right: 0;
    background: var(--rose);
    color: white;
    padding: 3rem;
    border-radius: 24px;
    font-family: var(--font-serif);
    font-size: 1.5rem;
    text-align: center;
    box-shadow: var(--shadow-premium);
  }
  
  .about-content h2 {
    font-size: 3.5rem;
    margin-bottom: 2rem;
    color: var(--rose-dark);
  }
  
  .about-content p {
    margin-bottom: 2rem;
    font-size: 1.1rem;
    color: var(--text-muted);
  }
  
  .location {
    padding: 6rem 0;
  }
  
  .loc-card {
    display: flex;
    overflow: hidden;
    min-height: 500px;
  }
  
  .loc-content {
    width: 50%;
    padding: 5rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  
  .loc-content h3 {
    font-size: 2.5rem;
    margin-bottom: 3rem;
    color: var(--rose-dark);
  }
  
  .info-row {
    display: flex;
    gap: 4rem;
    margin-bottom: 4rem;
  }
  
  .info-item h4 {
    margin-bottom: 1rem;
    color: var(--rose);
  }
  
  .info-item p {
    font-size: 1.1rem;
    line-height: 1.8;
  }
  
  .loc-map {
    width: 50%;
    background: #eee;
    position: relative;
  }
  
  .map-placeholder {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url('https://5d84e4dcb90244e30a8a.cdn6.editmysite.com/uploads/b/d0890a10-4fc3-11f0-93c9-d16b9ebd4cfd/0C82DFD9-BA0D-45B9-8CEC-F5499D8DA10B.png');
    background-size: cover;
    color: white;
    font-family: var(--font-serif);
    font-size: 2rem;
  }
  
  @media (max-width: 1024px) {
    h1 { font-size: 3.5rem; }
    .about-grid { grid-template-columns: 1fr; }
    .products-grid { grid-template-columns: 1fr; }
    .loc-card { flex-direction: column; }
    .loc-content, .loc-map { width: 100%; }
  }
  
  @media (max-width: 768px) {
    .features-grid { grid-template-columns: 1fr; }
    .categories-grid { grid-template-columns: repeat(2, 1fr); }
    .product-card { flex-direction: column; height: auto; }
    .product-image, .product-info { width: 100%; }
  }
</style>
