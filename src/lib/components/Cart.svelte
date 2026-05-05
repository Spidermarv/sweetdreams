<script>
  import { cart, cartTotal, cartCount } from '$lib/stores/cart';
  import { fade, fly } from 'svelte/transition';
  import CartItem from './CartItem.svelte';
  
  export let isOpen;
  export let toggleCart;
</script>

{#if isOpen}
  <!-- Overlay -->
  <div class="cart-overlay" on:click={toggleCart} transition:fade={{ duration: 300 }}></div>
  
  <!-- Sidebar -->
  <div class="cart-sidebar" transition:fly={{ x: 400, duration: 400 }}>
    <div class="cart-header">
      <h2>Your Cart <span class="count">({$cartCount})</span></h2>
      <button class="close-btn" on:click={toggleCart} aria-label="Close cart">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    </div>
    
    <div class="cart-items">
      {#if $cart.length === 0}
        <div class="empty-cart">
          <div class="icon">🧁</div>
          <p>Your cart is empty.</p>
          <button class="premium-button" on:click={toggleCart}>Start Shopping</button>
        </div>
      {:else}
        <div class="free-shipping-promo">
          {#if $cartTotal >= 40}
            <p>🎉 You've unlocked <strong>FREE DELIVERY!</strong></p>
            <div class="progress-bar full">
              <div class="progress" style="width: 100%"></div>
            </div>
          {:else}
            <p>Spend <strong>${(40 - $cartTotal).toFixed(2)}</strong> more for <strong>FREE DELIVERY</strong></p>
            <div class="progress-bar">
              <div class="progress" style="width: {($cartTotal / 40) * 100}%"></div>
            </div>
          {/if}
        </div>
        {#each $cart as item (item.id)}
          <CartItem {item} />
        {/each}
      {/if}
    </div>
    
    {#if $cart.length > 0}
      <div class="cart-footer">
        <div class="subtotal">
          <span>Subtotal</span>
          <span class="amount">${$cartTotal.toFixed(2)}</span>
        </div>
        <p class="shipping-note">Taxes and shipping calculated at checkout.</p>
        <a href="/checkout" class="premium-button checkout-btn" on:click={toggleCart}>Checkout Now</a>
      </div>
    {/if}
  </div>
{/if}

<style>
  .cart-overlay {
    position: fixed;
    inset: 0;
    background: rgba(58, 31, 31, 0.4);
    backdrop-filter: blur(4px);
    z-index: 2000;
  }
  
  .cart-sidebar {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    max-width: 450px;
    background: var(--cream);
    z-index: 2001;
    display: flex;
    flex-direction: column;
    box-shadow: -10px 0 30px rgba(0, 0, 0, 0.1);
  }
  
  .cart-header {
    padding: 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid var(--border);
  }
  
  .cart-header h2 {
    font-size: 1.8rem;
    color: var(--rose-dark);
  }
  
  .count {
    font-size: 1rem;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-weight: 400;
  }
  
  .close-btn {
    background: none;
    border: none;
    color: var(--text);
    cursor: pointer;
    padding: 0.5rem;
    transition: var(--transition-smooth);
  }
  
  .close-btn:hover {
    color: var(--rose);
    transform: rotate(90deg);
  }
  
  .cart-items {
    flex-grow: 1;
    overflow-y: auto;
    padding: 2rem;
  }
  
  .free-shipping-promo {
    background: var(--blush-light);
    padding: 1.5rem;
    border-radius: 16px;
    margin-bottom: 2rem;
    text-align: center;
  }
  
  .free-shipping-promo p {
    font-size: 0.9rem;
    margin-bottom: 0.8rem;
    color: var(--text);
  }
  
  .progress-bar {
    height: 6px;
    background: rgba(255, 255, 255, 0.5);
    border-radius: 10px;
    overflow: hidden;
  }
  
  .progress {
    height: 100%;
    background: var(--rose);
    transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .progress-bar.full .progress {
    background: #4caf50;
  }
  
  .empty-cart {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }
  
  .empty-cart .icon {
    font-size: 4rem;
    margin-bottom: 1rem;
  }
  
  .empty-cart p {
    font-size: 1.1rem;
    color: var(--text-muted);
    margin-bottom: 2rem;
  }
  
  .cart-footer {
    padding: 2rem;
    border-top: 1px solid var(--border);
    background: white;
  }
  
  .subtotal {
    display: flex;
    justify-content: space-between;
    font-size: 1.2rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
  }
  
  .amount {
    color: var(--rose-dark);
  }
  
  .shipping-note {
    font-size: 0.85rem;
    color: var(--text-muted);
    margin-bottom: 2rem;
  }
  
  .checkout-btn {
    width: 100%;
    padding: 1.2rem;
    font-size: 1rem;
  }
</style>
