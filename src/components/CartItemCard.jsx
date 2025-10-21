// src/components/CartItemCard.jsx
import { useDispatch } from 'react-redux';
import { increment, decrement, removeItem } from '../features/cart/cartSlice';

export default function CartItemCard({ item }) {
  const dispatch = useDispatch();
  const lineTotal = item.qty * item.price;
  return (
    <div className="cart-card">
      <img src={item.image} alt={item.name} className="thumb" />
      <div className="info">
        <h4>{item.name}</h4>
        <p>Unit: ₹{item.price.toFixed(2)}</p>
        <p>Line: ₹{lineTotal.toFixed(2)}</p>
        <div className="controls">
          <button onClick={() => dispatch(decrement(item.id))}>-</button>
          <span>{item.qty}</span>
          <button onClick={() => dispatch(increment(item.id))}>+</button>
          <button className="danger" onClick={() => dispatch(removeItem(item.id))}>Delete</button>
        </div>
      </div>
    </div>
  );
}
