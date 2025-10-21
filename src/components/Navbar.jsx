// src/components/Navbar.jsx
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../features/cart/cartSlice';

export default function Navbar() {
  const count = useSelector(selectCartCount);
  return (
    <nav className="navbar">
      <Link to="/">Paradise Nursery</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Plants</Link>
        <Link to="/cart">Cart ({count})</Link>
      </div>
    </nav>
  );
}
