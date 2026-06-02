import "./cart.css";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useNavigate } from "react-router-dom";

export const Cart = ({ cartItems, setCartItems }) => {

  const navigate = useNavigate();

  const removeItem = (id) => {

    const updatedCart = cartItems.filter(
      (item) => item.id !== id
    );

    setCartItems(updatedCart);

    localStorage.setItem(
      "cartItems",
      JSON.stringify(updatedCart)
    );

    alert("Item Removed");
  };

  return (
    <>
      <Header />

      <div className="cart-container">

        <h1 className="cart-heading">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (

          <h2 className="empty-cart">
            Cart is Empty
          </h2>

        ) : (

          cartItems.map((item) => (

            <div className="cart-card" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
              />

              <div className="cart-details">

                <h2>
                  {item.brand} - {item.name}
                </h2>

                <p>
                  ₹{item.discountPrice}
                </p>

                <p>
                  Category: {item.category}
                </p>

                <p>
                  Stock: {item.stock}
                </p>

                <div className="cart-btn-group">

                  <button
                    className="buy-now-btn"
                    onClick={() =>
                      navigate(
                        "/singlebuy",
                        {
                          state: {
                            product: item
                          }
                        }
                      )
                    }
                  >
                    Buy Now
                  </button>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeItem(item.id)
                    }
                  >
                    Remove Cart
                  </button>

                </div>

              </div>

            </div>

          ))
        )}

      </div>

      <Footer />
    </>
  );
};