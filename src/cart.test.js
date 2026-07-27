// ─── Redux Tests ──────────────────────────────
import cartReducer, { addItem, removeItem, updateQty, selectTotal } from './redux-cart/cartSlice';

describe('Redux Cart Tests', () => {

  const initialState = { items: [], loading: false, products: [] };
  const product = { id: 1, name: "iPhone 15", price: 79999 };

  // Test 1
  test('add item increases total', () => {
    const newState = cartReducer(initialState, addItem(product));
    expect(selectTotal({ cart: newState })).toBe(79999);
  });

  // Test 2
  test('adding same item increases qty', () => {
    let state = cartReducer(initialState, addItem(product));
    state = cartReducer(state, addItem(product));
    expect(state.items[0].qty).toBe(2);
  });

  // Test 3
  test('remove item decreases total', () => {
    let state = cartReducer(initialState, addItem(product));
    state = cartReducer(state, removeItem(1));
    expect(selectTotal({ cart: state })).toBe(0);
  });

  // Test 4
  test('update qty changes total', () => {
    let state = cartReducer(initialState, addItem(product));
    state = cartReducer(state, updateQty({ id: 1, qty: 3 }));
    expect(selectTotal({ cart: state })).toBe(239997);
  });
});

// ─── Zustand Tests ────────────────────────────
import useCartStore from './zustand-cart/cartStore';

describe('Zustand Cart Tests', () => {

  const product = { id: 1, name: "iPhone 15", price: 79999 };

  // Har test ke pehle store reset
  beforeEach(() => {
    useCartStore.setState({ items: [], products: [], loading: false });
  });

  // Test 1
  test('add item increases total', () => {
    const { addItem, getTotal } = useCartStore.getState();
    addItem(product);
    expect(getTotal()).toBe(79999);
  });

  // Test 2
  test('adding same item increases qty', () => {
    const { addItem } = useCartStore.getState();
    addItem(product);
    addItem(product);
    expect(useCartStore.getState().items[0].qty).toBe(2);
  });

  // Test 3
  test('remove item decreases total', () => {
    const { addItem, removeItem, getTotal } = useCartStore.getState();
    addItem(product);
    removeItem(1);
    expect(getTotal()).toBe(0);
  });

  // Test 4
  test('update qty changes total', () => {
    const { addItem, updateQty, getTotal } = useCartStore.getState();
    addItem(product);
    updateQty(1, 3);
    expect(getTotal()).toBe(239997);
  });
});