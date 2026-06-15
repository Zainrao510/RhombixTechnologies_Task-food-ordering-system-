import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext.jsx';
import { CartItem } from '../components/CartItem.jsx';
import '../styles/pages.css';

export const Cart = () => {
  const { cart, total, clearCart } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="container my-5 text-center">
        <h1>Your Cart is Empty</h1>
        <p className="text-muted">Add some delicious items to your cart</p>
        <Link to="/restaurants" className="btn btn-custom">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page container my-5">
      <h1 className="mb-4">Shopping Cart</h1>
      <div className="row">
        <div className="col-md-8">
          <div className="cart-items">
            {cart.map((item) => (
              <CartItem key={item._id} item={item} />
            ))}
          </div>
        </div>
        <div className="col-md-4">
          <div className="card cart-summary">
            <div className="card-body">
              <h5 className="card-title">Order Summary</h5>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <span>Subtotal:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Delivery Charge:</span>
                <span>₹0</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-4">
                <strong>Total:</strong>
                <strong>₹{total.toFixed(2)}</strong>
              </div>
              <Link to="/checkout" className="btn btn-custom w-100 mb-2">
                Proceed to Checkout
              </Link>
              <button
                className="btn btn-outline-secondary w-100"
                onClick={clearCart}
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
