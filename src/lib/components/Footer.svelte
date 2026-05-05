<footer class="footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      <div class="logo">
        <span class="logo-text">Sweet Dreams</span>
        <span class="logo-sub">& More</span>
      </div>
      <p>Artisanal homemade treats baked fresh daily in El Paso, TX. Spreading happiness one cookie at a time.</p>
      <div class="social-links">
        <a href="#" aria-label="Instagram">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
        </a>
        <a href="#" aria-label="Facebook">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
        </a>
      </div>
    </div>
    
    <div class="footer-nav">
      <h4>Shop</h4>
      <ul>
        <li><a href="/shop">All Treats</a></li>
        <li><a href="/shop?cat=Cookies">Cookies</a></li>
        <li><a href="/shop?cat=Cake%20Jars">Cake Jars</a></li>
        <li><a href="/shop?cat=Pancakes">Mini Pancakes</a></li>
      </ul>
    </div>
    
    <div class="footer-nav">
      <h4>Company</h4>
      <ul>
        <li><a href="/#about">Our Story</a></li>
        <li><a href="/#contact">Location</a></li>
        <li><a href="#">Terms of Service</a></li>
        <li><a href="#">Privacy Policy</a></li>
      </ul>
    </div>
    
    <div class="footer-newsletter">
      <h4>Join the Sweet Life</h4>
      <p>Subscribe for weekly treats and secret recipes.</p>
      <form class="newsletter-form">
        <input type="email" placeholder="Your email" required />
        <button type="submit">Join</button>
      </form>
    </div>
  </div>
  
  <div class="container footer-bottom">
    <p>&copy; 2024 Sweet Dreams & More. Handcrafted with love.</p>
    <div class="cards">
      <!-- Payment icons could go here -->
      <span>Visa</span> • <span>Mastercard</span> • <span>Amex</span> • <span>Apple Pay</span>
    </div>
  </div>
</footer>

<style>
  .footer {
    background: var(--text);
    color: white;
    padding: 8rem 0 3rem;
    margin-top: 5rem;
  }
  
  .footer-grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 2fr;
    gap: 4rem;
    margin-bottom: 5rem;
  }
  
  .logo-text {
    font-family: var(--font-serif);
    font-size: 2rem;
    font-weight: 600;
    color: var(--blush);
  }
  
  .logo-sub {
    display: block;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.3em;
    color: var(--blush-light);
    margin-top: -5px;
    margin-bottom: 2rem;
  }
  
  .footer-brand p {
    color: var(--blush-light);
    opacity: 0.8;
    margin-bottom: 2rem;
    max-width: 300px;
  }
  
  .social-links {
    display: flex;
    gap: 1.5rem;
  }
  
  .social-links a {
    color: var(--blush);
    transition: var(--transition-smooth);
  }
  
  .social-links a:hover {
    color: white;
    transform: translateY(-3px);
  }
  
  h4 {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    color: var(--blush);
  }
  
  .footer-nav ul {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .footer-nav a {
    color: white;
    opacity: 0.7;
    transition: var(--transition-smooth);
  }
  
  .footer-nav a:hover {
    opacity: 1;
    color: var(--blush);
    padding-left: 5px;
  }
  
  .footer-newsletter p {
    color: var(--blush-light);
    opacity: 0.8;
    margin-bottom: 1.5rem;
  }
  
  .newsletter-form {
    display: flex;
    gap: 0.5rem;
  }
  
  .newsletter-form input {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 0.8rem 1rem;
    border-radius: 8px;
    color: white;
    flex-grow: 1;
    outline: none;
  }
  
  .newsletter-form button {
    background: var(--rose);
    color: white;
    border: none;
    padding: 0.8rem 1.5rem;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: var(--transition-smooth);
  }
  
  .newsletter-form button:hover {
    background: var(--rose-dark);
  }
  
  .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 3rem;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 0.9rem;
    opacity: 0.6;
  }
  
  @media (max-width: 1024px) {
    .footer-grid {
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
    }
  }
  
  @media (max-width: 768px) {
    .footer-grid {
      grid-template-columns: 1fr;
      text-align: center;
    }
    .footer-brand p {
      margin: 0 auto 2rem;
    }
    .social-links {
      justify-content: center;
    }
    .newsletter-form {
      flex-direction: column;
    }
    .footer-bottom {
      flex-direction: column;
      gap: 1.5rem;
      text-align: center;
    }
  }
</style>
