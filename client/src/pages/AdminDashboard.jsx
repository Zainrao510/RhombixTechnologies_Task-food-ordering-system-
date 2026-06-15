import React, { useState, useEffect } from 'react';
import { orderAPI, userAPI, restaurantAPI, foodAPI } from '../services/api.js';
import { Loader } from '../components/Loader.jsx';
import '../styles/pages.css';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalUsers: 0,
    totalRestaurants: 0,
    totalFoods: 0,
    revenue: 0,
  });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [ordersRes, usersRes, restaurantsRes, foodsRes] = await Promise.all([
        orderAPI.getAllOrders(),
        userAPI.getAll(),
        restaurantAPI.getAll(),
        foodAPI.getAll(),
      ]);

      const allOrders = ordersRes.data.orders;
      const totalRevenue = allOrders.reduce((sum, order) => sum + order.totalAmount, 0);

      setStats({
        totalOrders: allOrders.length,
        totalUsers: usersRes.data.count,
        totalRestaurants: restaurantsRes.data.count,
        totalFoods: foodsRes.data.count,
        revenue: totalRevenue,
      });

      setOrders(allOrders.slice(0, 10));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="admin-dashboard container-fluid my-5">
      <h1 className="mb-4">Admin Dashboard</h1>

      <div className="row g-4 mb-5">
        <div className="col-md-6 col-lg-3">
          <div className="card stat-card">
            <div className="card-body">
              <h6 className="text-muted">Total Orders</h6>
              <h3>{stats.totalOrders}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-3">
          <div className="card stat-card">
            <div className="card-body">
              <h6 className="text-muted">Total Users</h6>
              <h3>{stats.totalUsers}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-3">
          <div className="card stat-card">
            <div className="card-body">
              <h6 className="text-muted">Total Restaurants</h6>
              <h3>{stats.totalRestaurants}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-3">
          <div className="card stat-card">
            <div className="card-body">
              <h6 className="text-muted">Revenue</h6>
              <h3>₹{stats.revenue.toFixed(0)}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h5>Recent Orders</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Total Amount</th>
                  <th>Status</th>
                  <th>Payment Method</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id.slice(-8)}</td>
                    <td>₹{order.totalAmount.toFixed(2)}</td>
                    <td>
                      <span className={`badge bg-${order.status === 'Delivered' ? 'success' : 'warning'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{order.paymentMethod}</td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
