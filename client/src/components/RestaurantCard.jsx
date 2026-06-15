import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/cards.css';

export const RestaurantCard = ({ restaurant }) => {
  return (
    <Link to={`/restaurants/${restaurant._id}`} className="text-decoration-none">
      <div className="card restaurant-card h-100">
        <img src={restaurant.image} className="card-img-top" alt={restaurant.name} />
        <div className="card-body">
          <h5 className="card-title">{restaurant.name}</h5>
          <p className="card-text text-muted small">{restaurant.description}</p>
          <div className="d-flex justify-content-between align-items-center">
            <span className="badge bg-primary">⭐ {restaurant.rating}</span>
            <span className="text-muted">{restaurant.address}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};
