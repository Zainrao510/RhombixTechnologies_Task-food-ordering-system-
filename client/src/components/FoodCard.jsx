import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext.jsx';
import { toast } from 'react-toastify';
import '../styles/cards.css';

export const FoodCard = ({ food }) => {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(food);
    toast.success('Item added to cart!');
  };

  return (
    <div className="card food-card h-100">
      <img src={food.image} className="card-img-top" alt={food.name} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{food.name}</h5>
        <p className="card-text text-muted small flex-grow-1">{food.description}</p>
        <div className="d-flex justify-content-between align-items-center mt-2">
          <span className="h5 mb-0 text-danger">₹{food.price}</span>
          <span className="badge bg-secondary">{food.category}</span>
        </div>
        {food.availability ? (
          <button
            className="btn btn-custom mt-3 w-100"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        ) : (
          <button className="btn btn-secondary mt-3 w-100" disabled>
            Out of Stock
          </button>
        )}
      </div>
    </div>
  );
};
