<script>
  import { products } from '$lib/products';
  import { page } from '$app/stores';
  import { cart } from '$lib/stores/cart';
  import ProductCard from '$lib/components/ProductCard.svelte';
  import { fade, fly } from 'svelte/transition';
  
  const id = parseInt($page.params.id);
  const product = products.find(p => p.id === id);
  
  let quantity = 1;
  let added = false;
  
  const relatedProducts = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 3);
  
  function addToCart() {
    for(let i=0; i<quantity; i++) {
      cart.addItem(product);
    }
    added = true;
    setTimeout(() => added = false, 2000);
  }
</script>

<svelte:head>
  <title>{product?.name || 'Product'} | Sweet Dreams & More</title>
</svelte:head>

{#if product}
  <section class="product-detail">
    <div class="container">
      <div class="detail-grid">
        <div class="image-gallery" in:fade={{ duration: 600 }}>
          <div class="main-image">
            <img src={product.image} alt={product.name} />
          </div>
        </div>
        
        <div class="product-info" in:fly={{ x: 50, duration: 600, delay: 200 }}>
          <nav class="breadcrumb">
            <a href="/shop">Shop</a> / <span>{product.category}</span>
          </nav>
          
          <h1>{product.name}</h1>
          <div class="price-tag">{product.price}</div>
          
          <div class="description">
            <p>{product.desc}</p>
            <p class="details">{product.details}</p>
          </div>
          
          <div class="purchase-zone">
            <div class="quantity-control">
              <button on:click={() => quantity > 1 ? quantity-- : null}>-</button>
              <input type="number" bind:value={quantity} min="1" />
              <button on:click={() => quantity++}>+</button>
            </div>
            
            <button class="premium-button add-btn" class:added on:click={addToCart}>
              {added ? 'Added to Cart! ✨' : 'Add to Cart'}
            </button>
          </div>
          
          <div class="product-meta-extra">
            <div class="meta-item">
              <span class="icon">🧁</span>
              <div>
                <strong>Freshly Baked</strong>
                <p>Made to order within 24 hours.</p>
              </div>
            </div>
            <div class="meta-item">
              <span class="icon">📦</span>
              <div>
                <strong>Local Delivery</strong>
                <p>Available across El Paso area.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  
  {#if relatedProducts.length > 0}
    <section class="related-products">
      <div class="container">
        <div class="section-header">
          <h2>You Might Also Like</h2>
        </div>
        <div class="products-grid">
          {#each relatedProducts as p}
            <ProductCard product={p} />
          {/each}
        </div>
      </div>
    </section>
  {/if}
{:else}
  <div class="container not-found">
    <h2>Product not found</h2>
    <a href="/shop" class="premium-button">Back to Shop</a>
  </div>
{/if}

<style>
  .product-detail {
    padding: 8rem 0;
    background: white;
  }
  
  .detail-grid {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 6rem;
    align-items: start;
  }
  
  .main-image {
    width: 100%;
    aspect-ratio: 1/1;
    border-radius: 40px;
    overflow: hidden;
    box-shadow: var(--shadow-premium);
  }
  
  .main-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .breadcrumb {
    font-size: 0.9rem;
    color: var(--text-muted);
    margin-bottom: 2rem;
  }
  
  .breadcrumb a:hover {
    color: var(--rose);
  }
  
  h1 {
    font-size: 4rem;
    color: var(--rose-dark);
    margin-bottom: 1rem;
  }
  
  .price-tag {
    font-size: 2.5rem;
    font-family: var(--font-serif);
    color: var(--rose);
    margin-bottom: 3rem;
    font-weight: 600;
  }
  
  .description {
    font-size: 1.2rem;
    line-height: 1.7;
    color: var(--text);
    margin-bottom: 4rem;
  }
  
  .details {
    margin-top: 2rem;
    font-size: 1rem;
    color: var(--text-muted);
    padding: 1.5rem;
    background: var(--cream);
    border-radius: 20px;
    border-left: 4px solid var(--rose);
  }
  
  .purchase-zone {
    display: flex;
    gap: 2rem;
    margin-bottom: 5rem;
  }
  
  .quantity-control {
    display: flex;
    align-items: center;
    background: var(--cream);
    border-radius: 100px;
    padding: 0.5rem;
    border: 1px solid var(--border);
  }
  
  .quantity-control button {
    background: none;
    border: none;
    width: 40px;
    height: 40px;
    font-size: 1.5rem;
    cursor: pointer;
    color: var(--rose-dark);
    transition: var(--transition-smooth);
  }
  
  .quantity-control button:hover {
    transform: scale(1.2);
  }
  
  .quantity-control input {
    width: 60px;
    text-align: center;
    background: none;
    border: none;
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--text);
    outline: none;
  }
  
  .add-btn {
    flex-grow: 1;
    font-size: 1.1rem;
    font-weight: 700;
  }
  
  .add-btn.added {
    background: #4caf50;
    box-shadow: 0 10px 20px rgba(76, 175, 80, 0.2);
  }
  
  .product-meta-extra {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    padding-top: 4rem;
    border-top: 1px solid var(--border);
  }
  
  .meta-item {
    display: flex;
    gap: 1.5rem;
  }
  
  .meta-item .icon {
    font-size: 2rem;
  }
  
  .meta-item strong {
    display: block;
    margin-bottom: 0.3rem;
    color: var(--rose-dark);
  }
  
  .meta-item p {
    font-size: 0.85rem;
    color: var(--text-muted);
  }
  
  .related-products {
    padding: 8rem 0;
    background: var(--cream);
  }
  
  .related-products .section-header {
    text-align: center;
    margin-bottom: 5rem;
  }
  
  .products-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3rem;
  }
  
  .not-found {
    padding: 15rem 0;
    text-align: center;
  }
  
  @media (max-width: 1024px) {
    .detail-grid { grid-template-columns: 1fr; gap: 4rem; }
    h1 { font-size: 3rem; }
    .products-grid { grid-template-columns: repeat(2, 1fr); }
  }
  
  @media (max-width: 768px) {
    .purchase-zone { flex-direction: column; }
    .product-meta-extra { grid-template-columns: 1fr; }
    .products-grid { grid-template-columns: 1fr; }
  }
</style>
