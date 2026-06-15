import React, { useState, useEffect } from 'react';
import { orderAPI } from '../services/api.js';
import { Loader } from '../components/Loader.jsx';
import '../styles/pages.css';

export const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await orderAPI.getUserOrders();
      setOrders(res.data.orders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="orders-page container my-5">
      <h1 className="mb-4">My Orders</h1>

      {orders.length === 0 ? (
        <div className="alert alert-info">
          You haven't placed any orders yet.
        </div>
      ) : (
        <div className="row">
          {orders.map((order) => (
            <div key={order._id} className="col-md-6 mb-4">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">Order #{order._id.slice(-8)}</h5>
                  <p className="text-muted">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                  <hr />
                  <p>
                    <strong>Status:</strong>{' '}
                    <span className="badge bg-info">{order.status}</span>
                  </p>
                  <p>
                    <strong>Total:</strong> ₹{order.totalAmount.toFixed(2)}
                  </p>
                  <p>
                    <strong>Delivery:</strong> {order.deliveryAddress}
                  </p>
                  <p>
                    <strong>Payment:</strong> {order.paymentMethod}
                  </p>
                  <hr />
                  <strong>Items:</strong>
                  <ul className="list-unstyled mt-2">
                    {order.items.map((item, idx) => (
                      <li key={idx}>
                        {item.name} x{item.quantity} - ₹{(item.price * item.quantity).toFixed(2)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
