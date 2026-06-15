import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { restaurantAPI, foodAPI } from '../services/api.js';
import { RestaurantCard } from '../components/RestaurantCard.jsx';
import { FoodCard } from '../components/FoodCard.jsx';
import { Loader } from '../components/Loader.jsx';
import '../styles/pages.css';

export const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [restaurantRes, foodRes] = await Promise.all([
        restaurantAPI.getAll(),
        foodAPI.getAll(),
      ]);
      setRestaurants(restaurantRes.data.restaurants);
      setFoods(foodRes.data.foods);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      try {
        const res = await foodAPI.search({ name: searchQuery });
        setFoods(res.data.foods);
      } catch (error) {
        console.error('Search error:', error);
      }
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="display-4">Welcome to FoodieHub</h1>
          <p className="lead">Order your favorite food from the best restaurants</p>
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              className="form-control"
              placeholder="Search for food..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-custom">
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">Featured Restaurants</h2>
          {restaurants.length > 0 ? (
            <div className="row g-4">
              {restaurants.slice(0, 6).map((restaurant) => (
                <div key={restaurant._id} className="col-md-6 col-lg-4">
                  <RestaurantCard restaurant={restaurant} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center">No restaurants available</p>
          )}
          <div className="text-center mt-4">
            <Link to="/restaurants" className="btn btn-outline-custom">
              View All Restaurants
            </Link>
          </div>
        </div>
      </section>

      <section className="popular-section">
        <div className="container">
          <h2 className="section-title">Popular Foods</h2>
          {foods.length > 0 ? (
            <div className="row g-4">
              {foods.slice(0, 6).map((food) => (
                <div key={food._id} className="col-md-6 col-lg-4">
                  <FoodCard food={food} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center">No foods available</p>
          )}
        </div>
      </section>
    </div>
  );
};
