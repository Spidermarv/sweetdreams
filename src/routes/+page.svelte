<script>
  import { products, categories } from '$lib/products';
  import ProductCard from '$lib/components/ProductCard.svelte';
  import Testimonials from '$lib/components/Testimonials.svelte';
  import { fade, fly } from 'svelte/transition';
  
  let featuredProducts = products.slice(0, 4);
</script>

<svelte:head>
  <title>Sweet Dreams & More | El Paso's Finest Homemade Treats</title>
  <meta name="description" content="Artisanal homemade treats in El Paso. XL Cookies, Cake Jars, Mini Pancakes and more." />
</svelte:head>

<!-- HERO SECTION -->
<section class="hero">
  <div class="hero-bg">
    <img src="https://5d84e4dcb90244e30a8a.cdn6.editmysite.com/uploads/b/5d84e4dcb90244e30a8a7f4f537167025933e72938b166cf5dce953872584729/2026-03-10_22-19-41_1773202805.jpg" alt="Sweet Treats" />
  </div>
  <div class="container hero-content" in:fade={{ delay: 200, duration: 1000 }}>
    <span class="eyebrow" in:fly={{ y: 20, duration: 800 }}>Handcrafted with Love</span>
    <h1 in:fly={{ y: 30, delay: 200, duration: 800 }}>Where <em>Homemade</em><br/>Meets Happiness</h1>
    <p in:fly={{ y: 40, delay: 400, duration: 800 }}>Indulge in our collection of artisanal treats, baked fresh in El Paso using family recipes and the finest ingredients.</p>
    <div class="hero-actions" in:fly={{ y: 50, delay: 600, duration: 800 }}>
      <a href="/shop" class="premium-button">Explore Shop</a>
      <a href="#about" class="btn-outline">Our Story</a>
    </div>
  </div>
</section>

<!-- FEATURES -->
<section class="features">
  <div class="container features-grid">
    <div class="feature-card">
      <div class="icon-circle">✨</div>
      <h3>Fresh Daily</h3>
      <p>Everything is baked fresh every single morning to ensure the best taste.</p>
    </div>
    <div class="feature-card">
      <div class="icon-circle">💝</div>
      <h3>Family Recipes</h3>
      <p>Passed down through generations, each treat tells a sweet story.</p>
    </div>
    <div class="feature-card">
      <div class="icon-circle">🚚</div>
      <h3>Local Delivery</h3>
      <p>Bringing sweetness directly to your doorstep across El Paso.</p>
    </div>
  </div>
</section>

<!-- PRODUCTS SECTION -->
<section id="shop" class="products">
  <div class="container">
    <div class="section-header">
      <span class="eyebrow">Our Favorites</span>
      <h2>Featured Sweet Treats</h2>
      <p>Hand-picked selections from our artisanal kitchen.</p>
    </div>
    
    <div class="products-grid">
      {#each featuredProducts as product}
        <ProductCard {product} />
      {/each}
    </div>
    
    <div class="view-all">
      <a href="/shop" class="btn-text">View Full Menu →</a>
    </div>
  </div>
</section>

<!-- CATEGORIES -->
<section class="categories-section">
  <div class="container">
    <div class="categories-grid">
      {#each categories.filter(c => c.name !== 'All') as cat}
        <a href="/shop?cat={cat.name}" class="category-item">
          <div class="cat-icon">{cat.icon}</div>
          <div class="cat-info">
            <h4>{cat.name}</h4>
            <span>{cat.count} Items</span>
          </div>
        </a>
      {/each}
    </div>
  </div>
</section>

<Testimonials />

<!-- ABOUT SECTION -->
<section id="about" class="about">
  <div class="container about-grid">
    <div class="about-image">
      <div class="image-stack">
        <img src="https://5d84e4dcb90244e30a8a.cdn6.editmysite.com/uploads/b/5d84e4dcb90244e30a8a7f4f537167025933e72938b166cf5dce953872584729/IMG_8441_1773202772.jpeg" alt="Baking Process" class="main-img" />
        <div class="accent-box">
          <span class="year">2024</span>
          <span class="label">Since</span>
        </div>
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
        <a href="https://maps.google.com" target="_blank" class="premium-button">Get Directions</a>
      </div>
      <div class="loc-map">
        <div class="map-placeholder">
          <div class="map-overlay">
            <span class="serif">El Paso, TX</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
    height: 100vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    color: white;
    margin-top: -120px; /* Adjusted for Announcement bar */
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
    background: linear-gradient(to right, rgba(58, 31, 31, 0.8) 0%, rgba(58, 31, 31, 0.4) 50%, transparent 100%);
  }
  
  .hero-bg img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .floating-elements {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;
  }
  
  .particle {
    position: absolute;
    font-size: 2rem;
    filter: drop-shadow(0 10px 20px rgba(0,0,0,0.2));
    animation: float 6s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0) rotate(0); }
    50% { transform: translateY(-30px) rotate(15deg); }
  }
  
  .p1 { top: 20%; left: 10%; animation-delay: 0s; }
  .p2 { top: 15%; right: 15%; animation-delay: 1s; font-size: 1.5rem; }
  .p3 { bottom: 25%; left: 15%; animation-delay: 2s; }
  .p4 { bottom: 20%; right: 10%; animation-delay: 1.5s; font-size: 1.2rem; }
  
  .hero-content {
    max-width: 800px;
  }
  
  .eyebrow {
    display: block;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.3em;
    color: var(--blush);
    margin-bottom: 1.5rem;
    font-weight: 700;
  }
  
  h1 {
    font-size: clamp(3rem, 8vw, 5.5rem);
    line-height: 1.1;
    margin-bottom: 2rem;
    font-weight: 300;
  }
  
  h1 em {
    font-style: italic;
    color: var(--blush);
  }
  
  .hero-content p {
    font-size: 1.25rem;
    margin-bottom: 3.5rem;
    opacity: 0.9;
    max-width: 550px;
    line-height: 1.6;
  }
  
  .hero-actions {
    display: flex;
    gap: 1.5rem;
  }
  
  .btn-outline {
    background: transparent;
    border: 2px solid rgba(255, 255, 255, 0.5);
    color: white;
    padding: 0.8rem 2.5rem;
    border-radius: 100px;
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition-smooth);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .btn-outline:hover {
    background: white;
    color: var(--text);
    border-color: white;
  }
  
  .features {
    padding: 8rem 0;
    background: var(--white);
  }
  
  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3rem;
  }
  
  .feature-card {
    background: var(--cream);
    padding: 4rem 2.5rem;
    border-radius: 32px;
    text-align: center;
    transition: var(--transition-smooth);
    border: 1px solid rgba(201, 107, 107, 0.1);
  }
  
  .feature-card:hover {
    transform: translateY(-10px);
    background: white;
    box-shadow: var(--shadow-premium);
  }
  
  .icon-circle {
    width: 70px;
    height: 70px;
    background: var(--blush-light);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    margin: 0 auto 2rem;
    color: var(--rose-dark);
  }
  
  .feature-card h3 {
    font-size: 1.6rem;
    margin-bottom: 1.2rem;
    color: var(--rose-dark);
  }
  
  .feature-card p {
    color: var(--text-muted);
    font-size: 1rem;
    line-height: 1.6;
  }
  
  .products {
    padding: 10rem 0;
    background: #fff;
  }
  
  .section-header {
    text-align: center;
    margin-bottom: 6rem;
  }
  
  .section-header h2 {
    font-size: 3.5rem;
    color: var(--rose-dark);
    margin: 1rem 0;
  }
  
  .section-header p {
    color: var(--text-muted);
    font-size: 1.2rem;
  }
  
  .products-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2.5rem;
  }
  
  .view-all {
    text-align: center;
    margin-top: 5rem;
  }
  
  .btn-text {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--rose-dark);
    text-decoration: none;
    transition: var(--transition-smooth);
    display: inline-block;
  }
  
  .btn-text:hover {
    transform: translateX(10px);
    color: var(--rose);
  }
  
  .categories-section {
    background: var(--rose-dark);
    padding: 5rem 0;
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
    padding: 2rem;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 20px;
    transition: var(--transition-smooth);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  .category-item:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateY(-5px);
  }
  
  .cat-icon {
    font-size: 2.5rem;
  }
  
  .cat-info h4 {
    font-size: 1.3rem;
    margin-bottom: 0.2rem;
  }
  
  .cat-info span {
    font-size: 0.9rem;
    opacity: 0.7;
    font-family: var(--font-sans);
  }
  
  .about {
    padding: 12rem 0;
    background: var(--cream);
  }
  
  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8rem;
    align-items: center;
  }
  
  .image-stack {
    position: relative;
  }
  
  .main-img {
    width: 100%;
    border-radius: 40px;
    box-shadow: var(--shadow-premium);
  }
  
  .accent-box {
    position: absolute;
    bottom: -30px;
    right: -30px;
    background: var(--rose-dark);
    color: white;
    padding: 2.5rem 3.5rem;
    border-radius: 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
    box-shadow: 0 20px 40px rgba(154, 61, 61, 0.3);
  }
  
  .accent-box .year {
    font-size: 2.5rem;
    font-weight: 700;
    line-height: 1;
  }
  
  .accent-box .label {
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-size: 0.8rem;
    opacity: 0.8;
  }
  
  .about-content h2 {
    font-size: 3.5rem;
    margin-bottom: 2.5rem;
    color: var(--rose-dark);
  }
  
  .about-content p {
    margin-bottom: 2rem;
    font-size: 1.2rem;
    color: var(--text-muted);
    line-height: 1.7;
  }
  
  .location {
    padding: 8rem 0;
  }
  
  .loc-card {
    display: flex;
    overflow: hidden;
    min-height: 600px;
  }
  
  .loc-content {
    width: 50%;
    padding: 6rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  
  .loc-content h3 {
    font-size: 3rem;
    margin-bottom: 4rem;
    color: var(--rose-dark);
  }
  
  .info-row {
    display: flex;
    gap: 5rem;
    margin-bottom: 5rem;
  }
  
  .info-item h4 {
    margin-bottom: 1.5rem;
    color: var(--rose);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-size: 0.9rem;
    font-weight: 700;
  }
  
  .info-item p {
    font-size: 1.2rem;
    line-height: 1.8;
  }
  
  .loc-map {
    width: 50%;
    background: #f0f0f0;
    position: relative;
  }
  
  .map-placeholder {
    position: absolute;
    inset: 0;
    background: url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000');
    background-size: cover;
    background-position: center;
  }
  
  .map-overlay {
    position: absolute;
    inset: 0;
    background: rgba(58, 31, 31, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .map-overlay span {
    background: white;
    padding: 1.5rem 3rem;
    border-radius: 100px;
    font-size: 2rem;
    color: var(--rose-dark);
    box-shadow: var(--shadow-premium);
  }
  
  @media (max-width: 1200px) {
    .products-grid { grid-template-columns: repeat(2, 1fr); }
  }
  
  @media (max-width: 1024px) {
    h1 { font-size: 4rem; }
    .about-grid { grid-template-columns: 1fr; gap: 4rem; }
    .loc-card { flex-direction: column; }
    .loc-content, .loc-map { width: 100%; }
    .info-row { gap: 3rem; }
  }
  
  @media (max-width: 768px) {
    .features-grid { grid-template-columns: 1fr; }
    .categories-grid { grid-template-columns: repeat(2, 1fr); }
    .products-grid { grid-template-columns: 1fr; }
    .hero { height: auto; padding: 12rem 0 6rem; }
  }
</style>
