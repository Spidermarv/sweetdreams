<script>
  import '../app.css';
  let { children } = $props();
  
  let scrolled = $state(false);
  
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      scrolled = window.scrollY > 50;
    });
  }
</script>

<div class="app">
  <nav class:scrolled>
    <div class="container nav-content">
      <a href="/" class="logo">
        <span class="logo-icon">SD</span>
        <div class="logo-text">
          <span class="brand">Sweet Dreams</span>
          <span class="tagline">Where Homemade Meets Happiness</span>
        </div>
      </a>
      
      <div class="nav-links">
        <a href="/">Home</a>
        <a href="#shop">Shop</a>
        <a href="#about">Our Story</a>
        <a href="#contact">Contact</a>
      </div>
      
      <div class="nav-actions">
        <button class="cart-btn">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span class="badge">0</span>
        </button>
        <button class="premium-button">Order Now</button>
      </div>
    </div>
  </nav>

  <main>
    {@render children()}
  </main>

  <footer>
    <div class="container footer-grid">
      <div class="footer-brand">
        <h3>Sweet Dreams</h3>
        <p>Crafting artisanal homemade treats with love in El Paso. From XL cookies to decadent cake jars, we bring happiness to every bite.</p>
        <div class="social-links">
          <!-- Social icons would go here -->
        </div>
      </div>
      
      <div class="footer-links">
        <h4>Explore</h4>
        <a href="/">Home</a>
        <a href="#shop">Shop All</a>
        <a href="#about">Our Story</a>
        <a href="#contact">Contact Us</a>
      </div>
      
      <div class="footer-info">
        <h4>Visit Us</h4>
        <p>1037 Aircoupe Way</p>
        <p>El Paso, TX 79928</p>
        <p>915 443-1022</p>
      </div>
      
      <div class="footer-newsletter">
        <h4>Stay Sweet</h4>
        <p>Get exclusive deals and first look at new flavors.</p>
        <div class="newsletter-form">
          <input type="email" placeholder="Email address" />
          <button>→</button>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2026 Sweet Dreams & More. All rights reserved.</p>
    </div>
  </footer>
</div>

<style>
  nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    padding: 1.5rem 0;
    transition: var(--transition-smooth);
    background: transparent;
  }
  
  nav.scrolled {
    background: var(--glass);
    backdrop-filter: var(--glass-blur);
    padding: 1rem 0;
    box-shadow: var(--shadow-premium);
    border-bottom: 1px solid var(--border);
  }
  
  .nav-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .logo {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  
  .logo-icon {
    width: 45px;
    height: 45px;
    background: var(--rose-dark);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    font-weight: bold;
    font-size: 1.2rem;
  }
  
  .logo-text {
    display: flex;
    flex-direction: column;
  }
  
  .brand {
    font-family: var(--font-serif);
    font-size: 1.5rem;
    color: var(--rose-dark);
    font-weight: 600;
    line-height: 1;
  }
  
  .tagline {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--text-muted);
  }
  
  .nav-links {
    display: flex;
    gap: 2.5rem;
  }
  
  .nav-links a {
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 500;
    color: var(--text);
  }
  
  .nav-links a:hover {
    color: var(--rose);
  }
  
  .nav-actions {
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }
  
  .cart-btn {
    background: none;
    border: none;
    position: relative;
    cursor: pointer;
    color: var(--text);
  }
  
  .badge {
    position: absolute;
    top: -8px;
    right: -8px;
    background: var(--rose);
    color: white;
    font-size: 0.7rem;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  footer {
    background: var(--brown);
    color: var(--blush-light);
    padding: 6rem 0 2rem;
    margin-top: 4rem;
  }
  
  .footer-grid {
    display: grid;
    grid-template-columns: 1.5fr 0.8fr 0.8fr 1.2fr;
    gap: 4rem;
    margin-bottom: 4rem;
  }
  
  h4 {
    color: var(--blush);
    margin-bottom: 1.5rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-size: 0.8rem;
  }
  
  .footer-brand h3 {
    font-size: 2rem;
    margin-bottom: 1rem;
    color: white;
  }
  
  .footer-brand p {
    font-size: 0.9rem;
    opacity: 0.8;
  }
  
  .footer-links {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
  }
  
  .footer-links a {
    font-size: 0.9rem;
    opacity: 0.7;
  }
  
  .footer-links a:hover {
    opacity: 1;
    color: var(--blush);
  }
  
  .footer-info p {
    font-size: 0.9rem;
    margin-bottom: 0.5rem;
    opacity: 0.8;
  }
  
  .footer-newsletter p {
    font-size: 0.9rem;
    margin-bottom: 1.5rem;
    opacity: 0.8;
  }
  
  .newsletter-form {
    display: flex;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 100px;
    padding: 0.3rem;
  }
  
  .newsletter-form input {
    background: none;
    border: none;
    padding: 0.5rem 1rem;
    color: white;
    flex: 1;
    outline: none;
  }
  
  .newsletter-form button {
    background: var(--rose);
    color: white;
    border: none;
    width: 35px;
    height: 35px;
    border-radius: 50%;
    cursor: pointer;
  }
  
  .footer-bottom {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding-top: 2rem;
    text-align: center;
    font-size: 0.8rem;
    opacity: 0.5;
  }
  
  @media (max-width: 1024px) {
    .footer-grid {
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
    }
  }
  
  @media (max-width: 768px) {
    .nav-links {
      display: none;
    }
    .footer-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
