import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, updateQty, fetchProducts, selectTotal } from './cartSlice';

function ReduxCart() {
  // dispatch — actions bhejne ke liye
  const dispatch = useDispatch();

  // useSelector — store se data lene ke liye
  const items = useSelector(state => state.cart.items);
  const products = useSelector(state => state.cart.products);
  const loading = useSelector(state => state.cart.loading);
  const total = useSelector(selectTotal); // computed total

  // Component load hote hi products fetch karo
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🛒 Redux Cart</h2>

      {/* Products List */}
      <div style={styles.section}>
        <h3 style={styles.subheading}>Products</h3>
        {loading ? (
          <p>Loading products...</p> // API call chal rahi hai
        ) : (
          products.map(product => (
            <div key={product.id} style={styles.productRow}>
              <span>{product.name}</span>
              <span>₹{product.price}</span>
              {/* Add to cart button — addItem action dispatch karo */}
              <button
                style={styles.addBtn}
                onClick={() => dispatch(addItem(product))}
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

              {/* Quantity update */}
              <input
                type="number"
                value={item.qty}
                min="1"
                style={styles.qtyInput}
                onChange={(e) =>
                  dispatch(updateQty({ id: item.id, qty: Number(e.target.value) }))
                }
              />

              <span>₹{item.price * item.qty}</span>

              {/* Remove item */}
              <button
                style={styles.removeBtn}
                onClick={() => dispatch(removeItem(item.id))}
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

      {/* Total */}
      {items.length > 0 && (
        <div style={styles.total}>
          <strong>Total: ₹{total}</strong>
        </div>
      )}
    </div>
  );
}

// Inline styles
const styles = {
  container: {
    border: '2px solid #764ba2',
    borderRadius: '8px',
    padding: '20px',
    width: '45%',
    background: '#f9f0ff',
  },
  heading: {
    color: '#764ba2',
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
    background: '#764ba2',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  removeBtn: {
    background: '#e63946',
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
    color: '#764ba2',
    borderTop: '2px solid #764ba2',
    paddingTop: '10px',
  },
  empty: {
    color: '#999',
    fontStyle: 'italic',
  },
};

export default ReduxCart;