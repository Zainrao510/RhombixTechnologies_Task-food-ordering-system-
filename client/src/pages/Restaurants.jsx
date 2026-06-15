import React, { useState, useEffect } from 'react';
import { restaurantAPI, foodAPI } from '../services/api.js';
import { RestaurantCard } from '../components/RestaurantCard.jsx';
import { Loader } from '../components/Loader.jsx';
import '../styles/pages.css';

export const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    setLoading(true);
    try {
      const res = await restaurantAPI.getAll();
      setRestaurants(res.data.restaurants);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredRestaurants = restaurants.filter((restaurant) =>
    restaurant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <Loader />;

  return (
    <div className="restaurants-page container my-5">
      <h1 className="mb-4">All Restaurants</h1>

      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search restaurants..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {filteredRestaurants.length > 0 ? (
        <div className="row g-4">
          {filteredRestaurants.map((restaurant) => (
            <div key={restaurant._id} className="col-md-6 col-lg-4">
              <RestaurantCard restaurant={restaurant} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center">No restaurants found</p>
      )}
    </div>
  );
};
