<script>
  import { fade } from 'svelte/transition';
  
  let messages = [
    "🚚 Free delivery on El Paso orders over $40!",
    "🍪 New Flavor Alert: Pistachio White Chocolate is here!",
    "🧁 Book us for your next event! Mini Pancake Bars available."
  ];
  
  let currentIndex = 0;
  
  setInterval(() => {
    currentIndex = (currentIndex + 1) % messages.length;
  }, 5000);
</script>

<div class="announcement-bar">
  <div class="container">
    {#key currentIndex}
      <p in:fade={{ duration: 400 }}>{messages[currentIndex]}</p>
    {/key}
  </div>
</div>

<style>
  .announcement-bar {
    background: var(--rose-dark);
    color: white;
    padding: 0.6rem 0;
    text-align: center;
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    overflow: hidden;
  }
  
  .container {
    height: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
