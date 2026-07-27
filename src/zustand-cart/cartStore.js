import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

// Mock products — same as Redux
const mockProducts = [
  { id: 1, name: "iPhone 15", price: 79999 },
  { id: 2, name: "Samsung TV", price: 49999 },
  { id: 3, name: "Nike Shoes", price: 8999 },
  { id: 4, name: "Laptop Bag", price: 2999 },
];

// Zustand store — state + actions ek jagah
// Redux jaisa alag slice, reducer, store nahi banana padta
const useCartStore = create(
  devtools((set, get) => ({
    // State
    items: [],
    products: [],
    loading: false,

    // Action — item add karo
    addItem: (product) => {
      const items = get().items;
      const existing = items.find(i => i.id === product.id);
      if (existing) {
        // pehle se hai — qty badhao
        set({
          items: items.map(i =>
            i.id === product.id ? { ...i, qty: i.qty + 1 } : i
          )
        });
      } else {
        // naya item add karo
        set({ items: [...items, { ...product, qty: 1 }] });
      }
    },

    // Action — item remove karo
    removeItem: (id) => {
      set({ items: get().items.filter(i => i.id !== id) });
    },

    // Action — quantity update karo
    updateQty: (id, qty) => {
      set({
        items: get().items.map(i =>
          i.id === id ? { ...i, qty } : i
        )
      });
    },

    // Computed — total price
    // Zustand mein direct function — no selector needed
    getTotal: () => {
      return get().items.reduce((sum, item) => sum + item.price * item.qty, 0);
    },

    // Async fetch — no middleware needed
    // Redux mein thunk chahiye tha, yahan direct async function
    fetchProducts: async () => {
      set({ loading: true });
      await new Promise(res => setTimeout(res, 1000)); // 1 sec mock delay
      set({ products: mockProducts, loading: false });
    },
  }))
);

export default useCartStore;