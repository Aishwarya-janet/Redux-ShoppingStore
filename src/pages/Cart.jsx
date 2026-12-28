import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="container mt-5">
      <h2 className="fw-bold mb-4">Your Cart</h2>

      {cartItems.length === 0 ? (
        <div className="alert alert-info">Your cart is empty</div>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="card mb-3 shadow-sm" key={item.id}>
              <div className="card-body d-flex align-items-center">
                <img
                  src={item.image}
                  alt={item.name}
                  width="100"
                  height="100"
                  style={{ objectFit: "cover" }}
                />

                <div className="ms-4 flex-grow-1">
                  <h5>{item.name}</h5>
                  <p className="mb-1">Price: ${item.price}</p>
                  <p className="mb-0">Quantity: {item.quantity}</p>
                </div>

                <button
                  className="btn btn-danger"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  <i className="bi bi-trash me-1"></i> Remove
                </button>
              </div>
            </div>
          ))}

          <div className="card p-4 mt-4 shadow-sm">
            <h4 className="mb-0">Total Amount: ${totalAmount}</h4>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;