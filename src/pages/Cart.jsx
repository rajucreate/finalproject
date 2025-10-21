// src/pages/Cart.jsx
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { selectCartArray, selectCartTotal } from '../features/cart/cartSlice';
import CartItemCard from '../components/CartItemCard';

export default function Cart() {
  const items = useSelector(selectCartArray);
  const total = useSelector(selectCartTotal);

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <p>
          Your cart is empty. <Link to="/products">Continue shopping</Link>
        </p>
      ) : (
        <>
          <div className="cart-list">
            {items.map((it) => (
              <CartItemCard key={it.id} item={it} />
            ))}
          </div>
          <div className="cart-summary">
            <h3>Total: ₹{total.toFixed(2)}</h3>
            <div className="actions">
              <Link className="btn" to="/products">Continue Shopping</Link>
              <button className="btn primary" onClick={() => alert('Checkout coming soon!')}>Checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
