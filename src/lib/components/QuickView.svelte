<script>
  import { fade, fly, scale } from 'svelte/transition';
  import { cart } from '$lib/stores/cart';
  
  export let product;
  export let isOpen;
  export let close;
  
  let quantity = 1;
  let added = false;
  
  function addToCart() {
    for(let i=0; i<quantity; i++) {
      cart.addItem(product);
    }
    added = true;
    setTimeout(() => {
      added = false;
      close();
    }, 1500);
  }
</script>

{#if isOpen && product}
  <div class="quick-view-overlay" on:click={close} transition:fade={{ duration: 300 }}>
    <div class="quick-view-modal" on:click|stopPropagation transition:scale={{ duration: 400, start: 0.95 }}>
      <button class="close-btn" on:click={close}>&times;</button>
      
      <div class="modal-content">
        <div class="product-image">
          <img src={product.image} alt={product.name} />
        </div>
        
        <div class="product-info">
          <span class="category">{product.category}</span>
          <h2>{product.name}</h2>
          <div class="price">{product.price}</div>
          <p>{product.desc}</p>
          
          <div class="purchase-zone">
            <div class="quantity-control">
              <button on:click={() => quantity > 1 ? quantity-- : null}>-</button>
              <span>{quantity}</span>
              <button on:click={() => quantity++}>+</button>
            </div>
            <button class="premium-button add-btn" class:added on:click={addToCart}>
              {added ? 'Added! ✨' : 'Add to Cart'}
            </button>
          </div>
          
          <a href="/shop/{product.id}" class="view-full" on:click={close}>View Full Details →</a>
        </div>
      </div>
    </div>
  </div>
{/if}

<style>
  .quick-view-overlay {
    position: fixed;
    inset: 0;
    background: rgba(58, 31, 31, 0.4);
    backdrop-filter: blur(8px);
    z-index: 3000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
  }
  
  .quick-view-modal {
    background: var(--cream);
    width: 100%;
    max-width: 900px;
    border-radius: 40px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 50px 100px rgba(0,0,0,0.2);
  }
  
  .close-btn {
    position: absolute;
    top: 1.5rem;
    right: 1.5rem;
    background: white;
    border: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    font-size: 1.5rem;
    cursor: pointer;
    z-index: 10;
    transition: var(--transition-smooth);
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  }
  
  .close-btn:hover {
    transform: rotate(90deg);
    color: var(--rose);
  }
  
  .modal-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    height: 100%;
  }
  
  .product-image {
    width: 100%;
    height: 100%;
  }
  
  .product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .product-info {
    padding: 4rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  
  .category {
    text-transform: uppercase;
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    color: var(--rose);
    font-weight: 700;
    margin-bottom: 0.5rem;
  }
  
  h2 {
    font-size: 3rem;
    color: var(--rose-dark);
    margin-bottom: 1rem;
  }
  
  .price {
    font-size: 2rem;
    font-family: var(--font-serif);
    color: var(--text);
    margin-bottom: 2rem;
  }
  
  p {
    color: var(--text-muted);
    line-height: 1.6;
    margin-bottom: 3rem;
  }
  
  .purchase-zone {
    display: flex;
    gap: 1.5rem;
    margin-bottom: 3rem;
  }
  
  .quantity-control {
    display: flex;
    align-items: center;
    background: white;
    border-radius: 100px;
    padding: 0.3rem;
    border: 1px solid var(--border);
  }
  
  .quantity-control button {
    background: none;
    border: none;
    width: 35px;
    height: 35px;
    cursor: pointer;
    font-size: 1.2rem;
  }
  
  .quantity-control span {
    width: 40px;
    text-align: center;
    font-weight: 700;
  }
  
  .add-btn {
    flex-grow: 1;
  }
  
  .add-btn.added {
    background: #4caf50;
  }
  
  .view-full {
    font-weight: 700;
    color: var(--rose-dark);
    text-decoration: none;
    font-size: 0.9rem;
    transition: var(--transition-smooth);
  }
  
  .view-full:hover {
    padding-left: 10px;
  }
  
  @media (max-width: 768px) {
    .modal-content { grid-template-columns: 1fr; }
    .product-image { height: 300px; }
    .product-info { padding: 2.5rem; }
  }
</style>
