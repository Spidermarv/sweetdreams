import { writable, derived } from 'svelte/store';

function createCart() {
  const { subscribe, set, update } = writable([]);

  return {
    subscribe,
    addItem: (product) => update(items => {
      const existingItem = items.find(item => item.id === product.id);
      if (existingItem) {
        return items.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...items, { ...product, quantity: 1 }];
    }),
    removeItem: (productId) => update(items => items.filter(item => item.id !== productId)),
    updateQuantity: (productId, quantity) => update(items => 
      items.map(item => item.id === productId ? { ...item, quantity } : item)
    ),
    clear: () => set([])
  };
}

export const cart = createCart();

export const cartTotal = derived(cart, ($cart) => {
  return $cart.reduce((total, item) => total + (parseFloat(item.price.replace('$', '')) * item.quantity), 0);
});

export const cartCount = derived(cart, ($cart) => {
  return $cart.reduce((count, item) => count + item.quantity, 0);
});
