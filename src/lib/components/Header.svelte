<script>
  import AnnouncementBar from './AnnouncementBar.svelte';
  import { cartCount } from '$lib/stores/cart';
  import { onMount } from 'svelte';
  
  export let toggleCart;
  
  let scrolled = false;
  
  onMount(() => {
    const handleScroll = () => {
      scrolled = window.scrollY > 50;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });
</script>

<AnnouncementBar />
<header class:scrolled>
  <div class="container header-inner">
    <a href="/" class="logo">
      <span class="logo-text">Sweet Dreams</span>
      <span class="logo-sub">& More</span>
    </a>
    
    <nav>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/shop">Shop</a></li>
        <li><a href="/#about">Our Story</a></li>
        <li><a href="/#contact">Find Us</a></li>
      </ul>
    </nav>
    
    <div class="actions">
      <button class="cart-toggle" on:click={toggleCart} aria-label="Open Cart">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
        {#if $cartCount > 0}
          <span class="badge">{$cartCount}</span>
        {/if}
      </button>
      <a href="/shop" class="premium-button hide-mobile">Order Now</a>
    </div>
  </div>
</header>

<style>
  header {
    position: fixed;
    top: 40px; /* Offset for Announcement bar */
    left: 0;
    width: 100%;
    z-index: 1000;
    padding: 1.5rem 0;
    transition: var(--transition-smooth);
    color: white; /* Default white text */
  }
  
  header.scrolled {
    top: 0;
    padding: 1rem 0;
    background: rgba(253, 246, 240, 0.95);
    backdrop-filter: blur(10px);
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
    border-bottom: 1px solid rgba(201, 107, 107, 0.1);
    color: var(--text); /* Dark text when scrolled */
  }
  
  .header-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .logo {
    display: flex;
    flex-direction: column;
    line-height: 1;
    color: inherit;
  }
  
  .logo-text {
    font-family: var(--font-serif);
    font-size: 1.8rem;
    font-weight: 600;
    color: inherit;
  }
  
  header.scrolled .logo-text {
    color: var(--rose-dark);
  }
  
  .logo-sub {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.3em;
    color: inherit;
    opacity: 0.8;
    margin-top: -2px;
  }
  
  header.scrolled .logo-sub {
    color: var(--rose);
    opacity: 1;
  }
  
  nav ul {
    display: flex;
    gap: 2.5rem;
  }
  
  nav a {
    font-size: 0.95rem;
    font-weight: 500;
    letter-spacing: 0.05em;
    color: inherit;
    position: relative;
  }
  
  nav a::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 1px;
    background: currentColor;
    transition: var(--transition-smooth);
  }
  
  nav a:hover::after {
    width: 100%;
  }
  
  .actions {
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }
  
  .cart-toggle {
    background: none;
    border: none;
    color: inherit;
    cursor: pointer;
    position: relative;
    padding: 0.5rem;
    transition: var(--transition-smooth);
  }
  
  .cart-toggle:hover {
    transform: scale(1.1);
  }
  
  .badge {
    position: absolute;
    top: 0;
    right: 0;
    background: var(--rose-dark);
    color: white;
    font-size: 0.7rem;
    min-width: 18px;
    height: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    padding: 0 4px;
    font-weight: bold;
  }
  
  header:not(.scrolled) .badge {
    background: white;
    color: var(--rose-dark);
  }
  
  .hide-mobile {
    @media (max-width: 768px) {
      display: none;
    }
  }
  
  @media (max-width: 1024px) {
    nav ul {
      gap: 1.5rem;
    }
  }
  
  @media (max-width: 768px) {
    nav { display: none; }
  }
</style>
