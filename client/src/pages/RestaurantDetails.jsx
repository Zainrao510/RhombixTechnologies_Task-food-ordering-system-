import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { restaurantAPI, foodAPI } from '../services/api.js';
import { FoodCard } from '../components/FoodCard.jsx';
import { Loader } from '../components/Loader.jsx';
import '../styles/pages.css';

export const RestaurantDetails = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [restaurantRes, foodsRes] = await Promise.all([
        restaurantAPI.getById(id),
        foodAPI.getAll({ restaurant: id }),
      ]);
      setRestaurant(restaurantRes.data.restaurant);
      setFoods(foodsRes.data.foods);
      const categories = [...new Set(foodsRes.data.foods.map((f) => f.category))];
      if (categories.length > 0) {
        setSelectedCategory(categories[0]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (!restaurant) return <div className="alert alert-danger">Restaurant not found</div>;

  const filteredFoods = selectedCategory
    ? foods.filter((f) => f.category === selectedCategory)
    : foods;

  const categories = [...new Set(foods.map((f) => f.category))];

  return (
    <div className="restaurant-details-page container my-5">
      <div className="row mb-5">
        <div className="col-md-6">
          <img src={restaurant.image} alt={restaurant.name} className="img-fluid" />
        </div>
        <div className="col-md-6">
          <h1>{restaurant.name}</h1>
          <p className="text-muted">{restaurant.description}</p>
          <p>
            <strong>Address:</strong> {restaurant.address}
          </p>
          <p>
            <strong>Phone:</strong> {restaurant.phone}
          </p>
          <p>
            <strong>Rating:</strong> ⭐ {restaurant.rating}
          </p>
        </div>
      </div>

      <h2 className="mb-4">Menu</h2>

      {categories.length > 0 && (
        <div className="mb-4">
          {categories.map((category) => (
            <button
              key={category}
              className={`btn ${selectedCategory === category ? 'btn-custom' : 'btn-outline-custom'} me-2`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {filteredFoods.length > 0 ? (
        <div className="row g-4">
          {filteredFoods.map((food) => (
            <div key={food._id} className="col-md-6 col-lg-4">
              <FoodCard food={food} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center">No items in this category</p>
      )}
    </div>
  );
};
