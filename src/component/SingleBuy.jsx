import "./singlebuy.css";

import { Header } from "./Header";

import { Footer } from "./Footer";

import QR from "../assets/qr.jfif";

import { useLocation } from "react-router-dom";

import { useState } from "react";

export const SingleBuy = () => {
  const location = useLocation();

  const product = location.state?.product;

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <>
        <Header />

        <h1
          style={{
            textAlign: "center",
            marginTop: "100px",
            fontSize: "40px",
            color: "red",
          }}
        >
          No Product Found
        </h1>

        <Footer />
      </>
    );
  }

  const today = new Date();

  const deliveryDate = new Date();

  deliveryDate.setDate(today.getDate() + 5);

  const formattedDate = deliveryDate.toDateString();

  const productPrice = Number(product.discountPrice);

  const gst = 50;

  const deliveryCharge = 80;

  const totalAmount = productPrice * quantity + gst + deliveryCharge;

  return (
    <>
      <Header />

      <div className="single-buy-container">
        <div className="buy-card">
          <div className="buy-left">
            <img
              src={product.image}
              alt={product.name}
              className="buy-product-image"
            />

            <h2>{product.brand}</h2>

            <h3>{product.name}</h3>

            <p className="price">₹{productPrice * quantity}</p>

            <div className="quantity-box">
              <button
                className="qty-btn"
                onClick={() => quantity > 1 && setQuantity(quantity - 1)}
              >
                -
              </button>

              <span className="qty-count">{quantity}</span>

              <button
                className="qty-btn"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>

            <p>Category :{product.category}</p>

            <p>Stock :{product.stock}</p>

            <p className="delivery-date">Delivery Date :{formattedDate}</p>
          </div>

          <div className="buy-right">
            <h2>Payment Details</h2>

            <div className="payment-box">
              <p>Product Price : ₹{productPrice * quantity}</p>

              <p>GST Charge : ₹{gst}</p>

              <p>Delivery Charge : ₹{deliveryCharge}</p>

              <hr />

              <h2>Total Payment : ₹{totalAmount}</h2>
            </div>

            <div className="qr-box">
              <h3>Scan QR To Pay</h3>

              <div className="qr-image-box">
                <img src={QR} alt="QR Code" className="qr-image" />
              </div>
            </div>

            <div className="address-box">
              <h3>Delivery Address</h3>

              <p>
                Nainital Mallital
                <br />
                7 Number Road
                <br />
                Bala Point
                <br />
                Uttarakhand
              </p>
            </div>

            <button className="confirm-btn">Confirm Booking</button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};
