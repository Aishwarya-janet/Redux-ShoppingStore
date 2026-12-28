import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToProduct, deleteProduct } from "../redux/productSlice";

const Admin = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price) return;

    dispatch(
      addToProduct({
        id: Date.now(),
        name,
        price: Number(price),
        image,
        description,
      })
    );

    setName("");
    setPrice("");
    setImage("");
    setDescription("");
  };

  return (
    <div className="container mt-5">
      <h2 className="fw-bold mb-4">Admin Dashboard</h2>

      <div className="card shadow-sm p-4 mb-5">
        <h4 className="mb-3">Add New Product</h4>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            className="form-control mb-3"
            placeholder="Product Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Product Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit" className="btn btn-success">
            <i className="bi bi-plus-circle me-2"></i>Add Product
          </button>
        </form>
      </div>

      <h4 className="mb-3">Manage Products</h4>
      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 mb-3" key={product.id}>
            <div className="card p-3 shadow-sm">
              <h5>{product.name}</h5>
              <p>${product.price}</p>
              <button className="btn btn-primary mb-2">
                Update Product
              </button>
              <button
                className="btn btn-danger"
                onClick={() => dispatch(deleteProduct(product.id))}
              >
                Delete Product
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;