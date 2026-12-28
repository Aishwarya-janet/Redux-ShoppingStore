import React from "react";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const products = useSelector((state) => state.products.items);

  return (
    <div className="container mt-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Welcome to Shoopy</h2>
        <p className="text-muted">
          Find your favourite products at the best prices.
        </p>
      </div>
      <div className="row">
        {products.map((product) => (
          <ProductCard key={product.id} 
          product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;