import { writable } from 'svelte/store';

function createQuickView() {
  const { subscribe, set, update } = writable({ isOpen: false, product: null });

  return {
    subscribe,
    open: (product) => set({ isOpen: true, product }),
    close: () => set({ isOpen: false, product: null })
  };
}

export const quickView = createQuickView();
