// src/pages/Landing.jsx
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <section className="landing">
      <h1>Welcome to Paradise Nursery</h1>
      <p>Find aromatic, medicinal, and ornamental house plants.</p>
      <Link className="btn" to="/products">Browse Plants</Link>
    </section>
  );
}
