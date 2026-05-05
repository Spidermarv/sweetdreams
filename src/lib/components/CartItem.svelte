<script>
  import { cart } from '$lib/stores/cart';
  import { slide } from 'svelte/transition';
  
  export let item;
  
  function increment() {
    cart.updateQuantity(item.id, item.quantity + 1);
  }
  
  function decrement() {
    if (item.quantity > 1) {
      cart.updateQuantity(item.id, item.quantity - 1);
    } else {
      cart.removeItem(item.id);
    }
  }
  
  function remove() {
    cart.removeItem(item.id);
  }
</script>

<div class="cart-item" transition:slide>
  <div class="item-image">
    <img src={item.image} alt={item.name} />
  </div>
  <div class="item-details">
    <div class="item-header">
      <h4>{item.name}</h4>
      <button class="remove-btn" on:click={remove} aria-label="Remove item">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
      </button>
    </div>
    <p class="item-price">{item.price}</p>
    <div class="item-controls">
      <div class="quantity-selector">
        <button on:click={decrement}>-</button>
        <span>{item.quantity}</span>
        <button on:click={increment}>+</button>
      </div>
      <span class="total">${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}</span>
    </div>
  </div>
</div>

<style>
  .cart-item {
    display: flex;
    gap: 1.5rem;
    padding: 1.5rem 0;
    border-bottom: 1px solid rgba(201, 107, 107, 0.1);
  }
  
  .cart-item:last-child {
    border-bottom: none;
  }
  
  .item-image {
    width: 80px;
    height: 80px;
    border-radius: 12px;
    overflow: hidden;
    flex-shrink: 0;
  }
  
  .item-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .item-details {
    flex-grow: 1;
  }
  
  .item-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.2rem;
  }
  
  .item-header h4 {
    font-size: 1.1rem;
    color: var(--text);
  }
  
  .remove-btn {
    background: none;
    border: none;
    color: var(--text-muted);
    cursor: pointer;
    padding: 0.2rem;
    transition: var(--transition-smooth);
  }
  
  .remove-btn:hover {
    color: var(--rose);
  }
  
  .item-price {
    color: var(--rose);
    font-weight: 500;
    font-size: 0.9rem;
    margin-bottom: 1rem;
  }
  
  .item-controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .quantity-selector {
    display: flex;
    align-items: center;
    background: var(--blush-light);
    border-radius: 100px;
    padding: 0.2rem;
  }
  
  .quantity-selector button {
    background: none;
    border: none;
    width: 24px;
    height: 24px;
    cursor: pointer;
    font-size: 1rem;
    color: var(--rose-dark);
  }
  
  .quantity-selector span {
    width: 30px;
    text-align: center;
    font-size: 0.9rem;
    font-weight: 600;
  }
  
  .total {
    font-weight: 700;
    color: var(--text);
  }
</style>
