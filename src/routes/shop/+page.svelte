<script>
  import { products, categories } from '$lib/products';
  import ProductCard from '$lib/components/ProductCard.svelte';
  import { page } from '$app/stores';
  import { fade, fly } from 'svelte/transition';
  import { onMount } from 'svelte';
  
  let searchQuery = '';
  let activeCategory = 'All';
  let sortBy = 'featured';
  
  // Update category from URL if present
  onMount(() => {
    const cat = $page.url.searchParams.get('cat');
    if (cat) activeCategory = cat;
  });
  
  $: filteredProducts = products
    .filter(p => activeCategory === 'All' || p.category === activeCategory)
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.desc.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'price-low') return parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', ''));
      if (sortBy === 'price-high') return parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', ''));
      return 0; // featured/default
    });
</script>

<svelte:head>
  <title>Shop All Treats | Sweet Dreams & More</title>
</svelte:head>

<section class="shop-header">
  <div class="container">
    <span class="eyebrow">Our Menu</span>
    <h1>All Sweet Treats</h1>
    <p>From our kitchen to your heart. Browse our full collection of handcrafted desserts.</p>
  </div>
</section>

<section class="shop-controls">
  <div class="container">
    <div class="controls-grid">
      <div class="search-box">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        <input type="text" placeholder="Search for treats..." bind:value={searchQuery} />
      </div>
      
      <div class="filters">
        <div class="category-pills">
          {#each categories as cat}
            <button 
              class="pill" 
              class:active={activeCategory === cat.name}
              on:click={() => activeCategory = cat.name}
            >
              {cat.icon} {cat.name}
            </button>
          {/each}
        </div>
      </div>
      
      <div class="sort-box">
        <select bind:value={sortBy}>
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>
    </div>
  </div>
</section>

<section class="shop-grid-section">
  <div class="container">
    {#if filteredProducts.length > 0}
      <div class="products-grid">
        {#each filteredProducts as product (product.id)}
          <div in:fade={{ duration: 300 }}>
            <ProductCard {product} />
          </div>
        {/each}
      </div>
    {:else}
      <div class="no-results">
        <div class="icon">🔍</div>
        <h3>No treats found</h3>
        <p>Try adjusting your search or category filters.</p>
        <button class="premium-button" on:click={() => { searchQuery = ''; activeCategory = 'All'; }}>Clear All Filters</button>
      </div>
    {/if}
  </div>
</section>

<style>
  .shop-header {
    padding: 8rem 0 4rem;
    background: var(--cream);
    text-align: center;
  }
  
  .shop-header h1 {
    font-size: 4rem;
    color: var(--rose-dark);
    margin: 1rem 0;
  }
  
  .shop-header p {
    color: var(--text-muted);
    font-size: 1.2rem;
    max-width: 600px;
    margin: 0 auto;
  }
  
  .shop-controls {
    padding: 2rem 0;
    background: white;
    position: sticky;
    top: 80px;
    z-index: 100;
    border-bottom: 1px solid var(--border);
    box-shadow: 0 10px 30px rgba(0,0,0,0.02);
  }
  
  .controls-grid {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2rem;
  }
  
  .search-box {
    position: relative;
    width: 300px;
  }
  
  .search-box svg {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--text-muted);
  }
  
  .search-box input {
    width: 100%;
    padding: 0.8rem 1rem 0.8rem 3rem;
    border-radius: 100px;
    border: 1px solid var(--border);
    background: var(--cream);
    outline: none;
    transition: var(--transition-smooth);
  }
  
  .search-box input:focus {
    border-color: var(--rose);
    background: white;
    box-shadow: 0 0 0 4px rgba(201, 107, 107, 0.1);
  }
  
  .category-pills {
    display: flex;
    gap: 0.5rem;
    overflow-x: auto;
    padding-bottom: 0.5rem;
  }
  
  .pill {
    padding: 0.6rem 1.2rem;
    border-radius: 100px;
    border: 1px solid var(--border);
    background: white;
    cursor: pointer;
    white-space: nowrap;
    font-weight: 500;
    transition: var(--transition-smooth);
    color: var(--text-muted);
  }
  
  .pill:hover {
    border-color: var(--rose);
    color: var(--rose);
  }
  
  .pill.active {
    background: var(--rose-dark);
    color: white;
    border-color: var(--rose-dark);
  }
  
  .sort-box select {
    padding: 0.8rem 1.5rem;
    border-radius: 100px;
    border: 1px solid var(--border);
    background: white;
    outline: none;
    cursor: pointer;
    font-weight: 500;
  }
  
  .shop-grid-section {
    padding: 6rem 0 10rem;
  }
  
  .products-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3rem;
  }
  
  .no-results {
    text-align: center;
    padding: 10rem 0;
  }
  
  .no-results .icon {
    font-size: 4rem;
    margin-bottom: 1.5rem;
  }
  
  .no-results h3 {
    font-size: 2rem;
    color: var(--rose-dark);
    margin-bottom: 1rem;
  }
  
  .no-results p {
    color: var(--text-muted);
    margin-bottom: 2rem;
  }
  
  @media (max-width: 1024px) {
    .controls-grid { flex-direction: column; align-items: stretch; }
    .search-box { width: 100%; }
    .products-grid { grid-template-columns: repeat(2, 1fr); }
  }
  
  @media (max-width: 768px) {
    .products-grid { grid-template-columns: 1fr; }
  }
</style>
