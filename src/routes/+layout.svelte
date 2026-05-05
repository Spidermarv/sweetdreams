<script>
  import '../app.css';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Cart from '$lib/components/Cart.svelte';
  import QuickView from '$lib/components/QuickView.svelte';
  import { quickView } from '$lib/stores/quickView';
  
  let { children } = $props();
  let cartOpen = $state(false);
  
  function toggleCart() {
    cartOpen = !cartOpen;
  }
</script>

<Header {toggleCart} />
<Cart isOpen={cartOpen} {toggleCart} />
<QuickView isOpen={$quickView.isOpen} product={$quickView.product} close={quickView.close} />

<main>
  {@render children()}
</main>

<Footer />

<style>
  main {
    min-height: 100vh;
  }
</style>
