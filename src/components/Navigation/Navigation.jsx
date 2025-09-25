/** @format */
import {useEffect} from 'react';
import './Navigation.css';

export default function Navigation({setActive, setItems, active}) {
  useEffect (
    () => {
      if (active === 'user') {
        fetch ('https://dummyjson.com/users')
          .then (res => res.json ())
          .then (data => setItems (data.users));
      }
    },
    [active]
  );
  useEffect (
    () => {
      if (active === 'recipes') {
        fetch ('https://dummyjson.com/recipes')
          .then (res => res.json ())
          .then (data => setItems (data.recipes));
      }
    },
    [active]
  );
  useEffect (
    () => {
      if (active === 'products') {
        fetch ('https://dummyjson.com/products')
          .then (res => res.json ())
          .then (data => setItems (data.products));
      }
    },
    [active]
  );
  return (
    <div className="nav-container">
      <button
        onClick={() => setActive ('user')}
        className={`nav-btn ${active === 'user' ? 'active' : ''}`}
      >
        Show Users
      </button>
      <button
        onClick={() => setActive ('recipes')}
        className={`nav-btn ${active === 'recipes' ? 'active' : ''}`}
      >
        Show Recipes
      </button>
      <button
        onClick={() => setActive ('products')}
        className={`nav-btn ${active === 'products' ? 'active' : ''}`}
      >
        Show Products
      </button>
    </div>
  );
}
