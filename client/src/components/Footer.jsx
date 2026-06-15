import React from 'react';
import '../styles/footer.css';

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-custom mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5>🍔 FoodieHub</h5>
            <p>Your favorite online food ordering platform</p>
          </div>
          <div className="col-md-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/">Home</a></li>
              <li><a href="/restaurants">Restaurants</a></li>
              <li><a href="/orders">Orders</a></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5>Contact Us</h5>
            <p>Email: support@foodiehub.com</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
        </div>
        <hr />
        <div className="text-center">
          <p>&copy; {year} FoodieHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
