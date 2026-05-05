<script>
  import { cart, cartTotal } from '$lib/stores/cart';
  import { fade, fly } from 'svelte/transition';
  
  let step = 1;
  let form = {
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  };
  
  function nextStep() {
    if (step < 3) step++;
  }
  
  function prevStep() {
    if (step > 1) step--;
  }
</script>

<svelte:head>
  <title>Secure Checkout | Sweet Dreams & More</title>
</svelte:head>

<section class="checkout-page">
  <div class="container">
    <div class="checkout-grid">
      <div class="checkout-form-side">
        <div class="steps">
          <div class="step" class:active={step >= 1}><span>1</span> Shipping</div>
          <div class="step-line"></div>
          <div class="step" class:active={step >= 2}><span>2</span> Payment</div>
          <div class="step-line"></div>
          <div class="step" class:active={step >= 3}><span>3</span> Review</div>
        </div>
        
        {#if step === 1}
          <div class="form-section" in:fade>
            <h2>Shipping Information</h2>
            <div class="input-grid">
              <div class="input-group">
                <label>First Name</label>
                <input type="text" bind:value={form.firstName} placeholder="John" />
              </div>
              <div class="input-group">
                <label>Last Name</label>
                <input type="text" bind:value={form.lastName} placeholder="Doe" />
              </div>
            </div>
            <div class="input-group">
              <label>Email Address</label>
              <input type="email" bind:value={form.email} placeholder="john@example.com" />
            </div>
            <div class="input-group">
              <label>Street Address</label>
              <input type="text" bind:value={form.address} placeholder="123 Sweet St" />
            </div>
            <div class="input-grid">
              <div class="input-group">
                <label>City</label>
                <input type="text" bind:value={form.city} placeholder="El Paso" />
              </div>
              <div class="input-group">
                <label>ZIP Code</label>
                <input type="text" bind:value={form.zip} placeholder="79928" />
              </div>
            </div>
            <button class="premium-button next-btn" on:click={nextStep}>Continue to Payment</button>
          </div>
        {:else if step === 2}
          <div class="form-section" in:fade>
            <h2>Payment Details</h2>
            <div class="input-group">
              <label>Card Number</label>
              <input type="text" bind:value={form.cardNumber} placeholder="**** **** **** ****" />
            </div>
            <div class="input-grid">
              <div class="input-group">
                <label>Expiry Date</label>
                <input type="text" bind:value={form.expiry} placeholder="MM/YY" />
              </div>
              <div class="input-group">
                <label>CVV</label>
                <input type="text" bind:value={form.cvv} placeholder="***" />
              </div>
            </div>
            <div class="actions">
              <button class="btn-text" on:click={prevStep}>← Back</button>
              <button class="premium-button next-btn" on:click={nextStep}>Review Order</button>
            </div>
          </div>
        {:else}
          <div class="form-section success-msg" in:fly={{ y: 20 }}>
            <div class="icon">✨</div>
            <h2>Ready to Bake!</h2>
            <p>Your order is ready to be processed. Once you click "Place Order", we'll start preparing your treats.</p>
            <div class="summary-box">
              <p><strong>Shipping to:</strong> {form.address}, {form.city}</p>
              <p><strong>Total:</strong> ${$cartTotal.toFixed(2)}</p>
            </div>
            <div class="actions">
              <button class="btn-text" on:click={prevStep}>← Back</button>
              <button class="premium-button next-btn" on:click={() => alert('Order Placed! This is a demo.')}>Place Order</button>
            </div>
          </div>
        {/if}
      </div>
      
      <div class="order-summary-side">
        <div class="glass-card summary-card">
          <h3>Order Summary</h3>
          <div class="summary-items">
            {#each $cart as item}
              <div class="summary-item">
                <div class="item-img">
                  <img src={item.image} alt={item.name} />
                  <span class="qty">{item.quantity}</span>
                </div>
                <div class="item-info">
                  <span class="name">{item.name}</span>
                  <span class="price">${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            {/each}
          </div>
          
          <div class="totals">
            <div class="row">
              <span>Subtotal</span>
              <span>${$cartTotal.toFixed(2)}</span>
            </div>
            <div class="row">
              <span>Shipping</span>
              <span class="free">FREE</span>
            </div>
            <div class="row grand-total">
              <span>Total</span>
              <span>${$cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .checkout-page {
    padding: 10rem 0;
    min-height: 100vh;
    background: var(--cream);
  }
  
  .checkout-grid {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 6rem;
    align-items: start;
  }
  
  .steps {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    margin-bottom: 4rem;
  }
  
  .step {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    font-weight: 600;
    color: var(--text-muted);
  }
  
  .step span {
    width: 30px;
    height: 30px;
    border: 2px solid var(--border);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.9rem;
  }
  
  .step.active {
    color: var(--rose-dark);
  }
  
  .step.active span {
    background: var(--rose-dark);
    color: white;
    border-color: var(--rose-dark);
  }
  
  .step-line {
    flex-grow: 1;
    height: 2px;
    background: var(--border);
  }
  
  .form-section h2 {
    font-size: 2.5rem;
    color: var(--rose-dark);
    margin-bottom: 2.5rem;
  }
  
  .input-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }
  
  .input-group {
    margin-bottom: 1.5rem;
  }
  
  .input-group label {
    display: block;
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: var(--text-muted);
  }
  
  .input-group input {
    width: 100%;
    padding: 1rem;
    border-radius: 12px;
    border: 1px solid var(--border);
    background: white;
    outline: none;
    font-family: inherit;
    transition: var(--transition-smooth);
  }
  
  .input-group input:focus {
    border-color: var(--rose);
    box-shadow: 0 0 0 4px rgba(201, 107, 107, 0.1);
  }
  
  .next-btn {
    width: 100%;
    margin-top: 2rem;
    padding: 1.2rem;
  }
  
  .actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 2rem;
  }
  
  .btn-text {
    background: none;
    border: none;
    color: var(--text-muted);
    font-weight: 600;
    cursor: pointer;
  }
  
  .summary-card {
    padding: 3rem;
  }
  
  .summary-card h3 {
    font-size: 1.5rem;
    margin-bottom: 2rem;
    color: var(--rose-dark);
  }
  
  .summary-items {
    margin-bottom: 2rem;
  }
  
  .summary-item {
    display: flex;
    gap: 1.5rem;
    margin-bottom: 1.5rem;
  }
  
  .item-img {
    position: relative;
    width: 60px;
    height: 60px;
    border-radius: 12px;
    overflow: hidden;
  }
  
  .item-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .qty {
    position: absolute;
    top: -5px;
    right: -5px;
    background: var(--rose);
    color: white;
    font-size: 0.7rem;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
  }
  
  .item-info {
    flex-grow: 1;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .item-info .name {
    font-weight: 500;
  }
  
  .item-info .price {
    font-weight: 700;
  }
  
  .totals {
    border-top: 1px solid var(--border);
    padding-top: 2rem;
  }
  
  .row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 1rem;
    color: var(--text-muted);
  }
  
  .free {
    color: #4caf50;
    font-weight: 700;
  }
  
  .grand-total {
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px dashed var(--border);
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--text);
  }
  
  .success-msg {
    text-align: center;
  }
  
  .success-msg .icon {
    font-size: 4rem;
    margin-bottom: 2rem;
  }
  
  .summary-box {
    background: var(--cream);
    padding: 2rem;
    border-radius: 20px;
    margin: 2rem 0;
    text-align: left;
  }
  
  @media (max-width: 1024px) {
    .checkout-grid { grid-template-columns: 1fr; }
    .order-summary-side { order: -1; }
  }
</style>
