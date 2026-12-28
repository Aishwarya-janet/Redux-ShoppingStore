import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand fw-bold" to="/">
        Shoopy
      </Link>
      <div className="ms-auto d-flex gap-3">
        <Link to="/" className="btn btn-outline-light">
          Home
        </Link>
        <Link to="/cart" className="btn btn-warning">
          <i className="bi bi-cart"></i> Cart {cartCount}
        </Link>
        <Link to="/admin" className="btn btn-outline-light">
          Admin
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;