import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    alert("Product added to cart!");
  };

  return (
    <div className="col-md-4 mb-4">
      <div className="card product-card h-100 shadow-sm">
        <img
          src={product.image}
          alt={product.name}
          className="card-img-top"
        />
        <div className="card-body">
          <h5 className="card-title">{product.name}</h5>
          <p className="text-muted">{product.description}</p>
          <h5 className="text-primary">${product.price}</h5>
          <button
            className="btn btn-dark w-100 mt-2"
            onClick={handleAddToCart}
          >
            <i className="bi bi-cart-plus"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;