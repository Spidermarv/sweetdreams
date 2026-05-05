<script>
  import { cart } from '$lib/stores/cart';
  import { quickView } from '$lib/stores/quickView';
  import WishlistToggle from './WishlistToggle.svelte';
  import { fade, fly } from 'svelte/transition';
  
  export let product;
  
  function addToCart() {
    cart.addItem(product);
  }
  
  function openQuickView() {
    quickView.open(product);
  }
</script>

<div class="product-card glass-card" in:fade={{ duration: 400 }}>
  <div class="product-image">
    <img src={product.image} alt={product.name} loading="lazy" />
    <div class="overlay">
      <button class="view-btn" on:click={openQuickView}>Quick View</button>
    </div>
    <div class="wishlist-pos">
      <WishlistToggle {product} />
    </div>
    <button class="add-to-cart" on:click|stopPropagation={addToCart} aria-label="Add to cart">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
    </button>
  </div>
  <div class="product-info">
    <div class="category">{product.category}</div>
    <div class="product-meta">
      <h3>{product.name}</h3>
      <span class="price">{product.price}</span>
    </div>
    <p>{product.desc}</p>
  </div>
</div>

<style>
  .product-card {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    height: 100%;
    transition: var(--transition-smooth);
  }
  
  .product-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 30px 60px rgba(58, 31, 31, 0.12);
  }
  
  .product-image {
    width: 100%;
    aspect-ratio: 1/1;
    position: relative;
    overflow: hidden;
  }
  
  .product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .product-card:hover .product-image img {
    transform: scale(1.1);
  }
  
  .overlay {
    position: absolute;
    inset: 0;
    background: rgba(58, 31, 31, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: var(--transition-smooth);
    backdrop-filter: blur(4px);
  }
  
  .product-card:hover .overlay {
    opacity: 1;
  }
  
  .wishlist-pos {
    position: absolute;
    top: 1rem;
    right: 1rem;
    z-index: 20;
    opacity: 0;
    transform: translateY(-10px);
    transition: var(--transition-smooth);
  }
  
  .product-card:hover .wishlist-pos {
    opacity: 1;
    transform: translateY(0);
  }
  
  .view-btn {
    background: white;
    color: var(--text);
    padding: 0.8rem 1.5rem;
    border: none;
    border-radius: 100px;
    font-weight: 600;
    cursor: pointer;
    transform: translateY(20px);
    transition: var(--transition-smooth);
  }
  
  .product-card:hover .view-btn {
    transform: translateY(0);
  }
  
  .add-to-cart {
    position: absolute;
    bottom: 1.5rem;
    right: 1.5rem;
    width: 44px;
    height: 44px;
    background: var(--rose-dark);
    color: white;
    border: none;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    z-index: 10;
    transition: var(--transition-smooth);
  }
  
  .add-to-cart:hover {
    background: var(--rose);
    transform: scale(1.1) rotate(90deg);
  }
  
  .product-info {
    padding: 2rem;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
  }
  
  .category {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--rose);
    margin-bottom: 0.5rem;
    font-weight: 700;
  }
  
  .product-meta {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 1rem;
  }
  
  .product-meta h3 {
    font-size: 1.6rem;
    color: var(--rose-dark);
  }
  
  .price {
    font-weight: bold;
    color: var(--text);
    font-size: 1.1rem;
  }
  
  .product-info p {
    font-size: 0.95rem;
    color: var(--text-muted);
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
