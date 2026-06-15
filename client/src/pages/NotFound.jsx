import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages.css';

export const NotFound = () => {
  return (
    <div className="notfound-page container my-5 text-center">
      <h1 className="display-1">404</h1>
      <h2>Page Not Found</h2>
      <p className="text-muted">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-custom">
        Go Home
      </Link>
    </div>
  );
};
