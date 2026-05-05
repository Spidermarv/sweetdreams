<script>
  let testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Local Foodie",
      text: "The XL Gourmet Cookies are life-changing. I've never had a cookie so gooey and flavorful. The Chocolate Chip is a masterpiece!",
      rating: 5
    },
    {
      name: "Michael Torres",
      role: "Event Planner",
      text: "We hired Sweet Dreams for a corporate brunch with their Mini Pancake Bar. It was the highlight of the event! Professional and delicious.",
      rating: 5
    },
    {
      name: "Elena Rodriguez",
      role: "Cake Lover",
      text: "Those Cake Jars are my go-to gift for friends. They look beautiful and taste even better. The Strawberry Shortcake is perfection.",
      rating: 5
    }
  ];
</script>

<section class="testimonials">
  <div class="container">
    <div class="section-header">
      <span class="eyebrow">Happy Customers</span>
      <h2>What People Are Saying</h2>
    </div>
    
    <div class="testimonials-grid">
      {#each testimonials as t}
        <div class="testimonial-card glass-card">
          <div class="rating">
            {#each Array(t.rating) as _}
              <span>⭐</span>
            {/each}
          </div>
          <p class="text">"{t.text}"</p>
          <div class="user">
            <div class="avatar">{t.name[0]}</div>
            <div class="info">
              <strong>{t.name}</strong>
              <span>{t.role}</span>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .testimonials {
    padding: 10rem 0;
    background: var(--white);
  }
  
  .section-header {
    text-align: center;
    margin-bottom: 6rem;
  }
  
  .section-header h2 {
    font-size: 3.5rem;
    color: var(--rose-dark);
  }
  
  .testimonials-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2.5rem;
  }
  
  .testimonial-card {
    padding: 3rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: var(--transition-smooth);
  }
  
  .testimonial-card:hover {
    transform: translateY(-10px);
    border-color: var(--rose);
  }
  
  .rating {
    margin-bottom: 1.5rem;
    font-size: 0.8rem;
  }
  
  .text {
    font-size: 1.15rem;
    font-style: italic;
    color: var(--text);
    line-height: 1.7;
    margin-bottom: 2.5rem;
    font-family: var(--font-serif);
  }
  
  .user {
    display: flex;
    align-items: center;
    gap: 1.2rem;
  }
  
  .avatar {
    width: 45px;
    height: 45px;
    background: var(--blush);
    color: var(--rose-dark);
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-weight: 700;
  }
  
  .info strong {
    display: block;
    color: var(--rose-dark);
  }
  
  .info span {
    font-size: 0.85rem;
    color: var(--text-muted);
  }
  
  @media (max-width: 1024px) {
    .testimonials-grid { grid-template-columns: 1fr; }
  }
</style>
