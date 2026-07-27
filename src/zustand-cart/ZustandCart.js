import { useEffect } from 'react';
import useCartStore from './cartStore';

function ZustandCart() {
  // Zustand — selective subscription
  // Sirf jo chahiye woh lo — better performance
  const items = useCartStore(state => state.items);
  const products = useCartStore(state => state.products);
  const loading = useCartStore(state => state.loading);
  const addItem = useCartStore(state => state.addItem);
  const removeItem = useCartStore(state => state.removeItem);
  const updateQty = useCartStore(state => state.updateQty);
  const getTotal = useCartStore(state => state.getTotal);
  const fetchProducts = useCartStore(state => state.fetchProducts);

  // Component load hote hi products fetch karo
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🛒 Zustand Cart</h2>

      {/* Products List */}
      <div style={styles.section}>
        <h3 style={styles.subheading}>Products</h3>
        {loading ? (
          <p>Loading products...</p>
        ) : (
          products.map(product => (
            <div key={product.id} style={styles.productRow}>
              <span>{product.name}</span>
              <span>₹{product.price}</span>
              {/* Direct function call — no dispatch needed */}
              <button
                style={styles.addBtn}
                onClick={() => addItem(product)}
              >
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>

      {/* Cart Items */}
      <div style={styles.section}>
        <h3 style={styles.subheading}>Cart Items</h3>
        {items.length === 0 ? (
          <p style={styles.empty}>Cart is empty</p>
        ) : (
          items.map(item => (
            <div key={item.id} style={styles.cartRow}>
              <span>{item.name}</span>

              {/* Quantity update — direct function */}
              <input
                type="number"
                value={item.qty}
                min="1"
                style={styles.qtyInput}
                onChange={(e) => updateQty(item.id, Number(e.target.value))}
              />

              <span>₹{item.price * item.qty}</span>

              {/* Remove — direct function */}
              <button
                style={styles.removeBtn}
                onClick={() => removeItem(item.id)}
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

      {/* Total — direct function call */}
      {items.length > 0 && (
        <div style={styles.total}>
          <strong>Total: ₹{getTotal()}</strong>
        </div>
      )}
    </div>
  );
}

// Same styles as Redux — same look
const styles = {
  container: {
    border: '2px solid #e63946',
    borderRadius: '8px',
    padding: '20px',
    width: '45%',
    background: '#fff0f0',
  },
  heading: {
    color: '#e63946',
    marginBottom: '15px',
    fontSize: '20px',
  },
  subheading: {
    fontSize: '15px',
    color: '#555',
    marginBottom: '10px',
    borderBottom: '1px solid #ddd',
    paddingBottom: '5px',
  },
  section: {
    marginBottom: '20px',
  },
  productRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 0',
    borderBottom: '1px solid #eee',
  },
  cartRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 0',
    borderBottom: '1px solid #eee',
    gap: '10px',
  },
  addBtn: {
    background: '#e63946',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  removeBtn: {
    background: '#764ba2',
    color: 'white',
    border: 'none',
    padding: '5px 8px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  qtyInput: {
    width: '50px',
    padding: '4px',
    textAlign: 'center',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },
  total: {
    textAlign: 'right',
    fontSize: '18px',
    color: '#e63946',
    borderTop: '2px solid #e63946',
    paddingTop: '10px',
  },
  empty: {
    color: '#999',
    fontStyle: 'italic',
  },
};

export default ZustandCart;