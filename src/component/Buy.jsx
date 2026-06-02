import "./Buy.css";
import { Header } from "./Header";
import { Footer } from "./Footer";
import QR from "../assets/qr.jfif";
export const Buy = ({ cartItems }) => {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.discountPrice,
    0,
  );
  const today = new Date();
  const deliveryDate = new Date();
  deliveryDate.setDate(today.getDate() + 5);
  return (
    <>
      <Header />
      <div className="buy-container">
        <h1 className="buy-heading">Confirm Your Order</h1>
        <div className="buy-wrapper">
          <div className="buy-left">
            <h2 className="section-title">Product Details</h2>
            {cartItems.map((item) => (
              <div className="buy-card" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="buy-details">
                  <h3>
                    {item.brand} - {item.name}
                  </h3>
                  <p>Category: {item.category}</p>
                  <p>Price: ₹{item.discountPrice}</p>
                  <p>Stock: {item.stock}</p>
                </div>
              </div>
            ))}
            <div className="delivery-box">
              <h2>Delivery Details</h2>
              <p>Delivery Date: {deliveryDate.toDateString()}</p>
              <p>Address: 7 Number Road, Bora Point, Nainital, Pin - 263001</p>
            </div>
          </div>
          <div className="buy-right">
            <h2 className="payment-title">Payment Details</h2>
            <img src={QR} alt="QR Code" className="qr-image" />
            <h3 className="contact-number">Contact: +91 9027266480</h3>
            <div className="price-box">
              <h2>Total Price</h2>
              <h1>₹{totalPrice}</h1>
            </div>
            <button className="confirm-btn">Confirm Booking</button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};