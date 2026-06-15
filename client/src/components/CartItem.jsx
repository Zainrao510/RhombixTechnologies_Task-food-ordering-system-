import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext.jsx';
import '../styles/cartitem.css';

export const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useContext(CartContext);

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      <div className="cart-item-details">
        <h6>{item.name}</h6>
        <p className="text-muted">₹{item.price}</p>
      </div>
      <div className="cart-item-quantity">
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => updateQuantity(item._id, item.quantity - 1)}
        >
          -
        </button>
        <span className="mx-2">{item.quantity}</span>
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => updateQuantity(item._id, item.quantity + 1)}
        >
          +
        </button>
      </div>
      <div className="cart-item-total">
        <h6>₹{(item.price * item.quantity).toFixed(2)}</h6>
      </div>
      <button
        className="btn btn-sm btn-danger"
        onClick={() => removeFromCart(item._id)}
      >
        Remove
      </button>
    </div>
  );
};
