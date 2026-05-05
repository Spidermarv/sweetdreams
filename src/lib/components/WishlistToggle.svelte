<script>
  import { wishlist } from '$lib/stores/wishlist';
  
  export let product;
  
  $: isWishlisted = $wishlist.some(item => item.id === product.id);
  
  function toggle() {
    wishlist.toggle(product);
  }
</script>

<button class="wishlist-toggle" class:active={isWishlisted} on:click|stopPropagation={toggle} aria-label="Toggle Wishlist">
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
</button>

<style>
  .wishlist-toggle {
    background: white;
    border: none;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 4px 10px rgba(0,0,0,0.05);
    transition: var(--transition-smooth);
    color: var(--text-muted);
  }
  
  .wishlist-toggle:hover {
    transform: scale(1.1);
    color: var(--rose);
  }
  
  .wishlist-toggle.active {
    color: var(--rose);
    background: var(--blush-light);
  }
</style>
