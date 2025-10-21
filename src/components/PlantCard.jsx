// src/components/PlantCard.jsx
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';

export default function PlantCard({ plant }) {
  const dispatch = useDispatch();
  return (
    <div className="card">
      <img src={plant.image} alt={plant.name} />
      <h3>{plant.name}</h3>
      <p>{plant.description}</p>
      <div className="card-footer">
        <span>₹{plant.price.toFixed(2)}</span>
        <button
          onClick={() =>
            dispatch(addToCart({ id: plant.id, name: plant.name, price: plant.price, image: plant.image }))
          }
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
