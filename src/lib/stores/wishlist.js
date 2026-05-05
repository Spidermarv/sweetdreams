import { writable } from 'svelte/store';

function createWishlist() {
  const { subscribe, set, update } = writable([]);

  return {
    subscribe,
    toggle: (product) => update(items => {
      const exists = items.find(item => item.id === product.id);
      if (exists) {
        return items.filter(item => item.id !== product.id);
      }
      return [...items, product];
    }),
    remove: (productId) => update(items => items.filter(item => item.id !== productId)),
    clear: () => set([])
  };
}

export const wishlist = createWishlist();
