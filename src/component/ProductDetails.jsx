
import { useParams, useNavigate } from "react-router-dom";
import Itemdata from "../api/products.json";
import { Header } from "./Header";
import { Footer } from "./Footer";
import "./productDetail.css";

export const ProductDetails = ({
  cartItems,
  setCartItems,
}) => {

  const { id } = useParams();

  const navigate = useNavigate();

  const product = Itemdata.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <>
        <Header />

        <h1
          style={{
            textAlign: "center",
            marginTop: "100px",
            color: "red",
          }}
        >
          Product Not Found
        </h1>

        <Footer />
      </>
    );
  }

  const addToCart = () => {

    const alreadyAdded = cartItems.find(
      (item) => item.id === product.id
    );

    if (alreadyAdded) {

      alert("Product Already Added");

      return;
    }

    const updatedCart = [
      ...cartItems,
      product,
    ];

    setCartItems(updatedCart);

    localStorage.setItem(
      "cartItems",
      JSON.stringify(updatedCart)
    );

    alert("Product Added To Cart");
  };

  const handleBuyNow = () => {

    navigate("/singlebuy", {
      state: {
        product: product,
      },
    });

  };

  return (
    <>
      <Header />

      <div className="details-container">

        <div className="details-card">


          <div className="details-image">

            <img
              src={product.image}
              alt={product.name}
            />

          </div>


          <div className="details-content">

            <div className="product-tag">
              PREMIUM PRODUCT
            </div>

            <h1 className="brand-name">
              {product.brand} - {product.name}
            </h1>

            <p className="description">
              Experience premium quality and modern
              fashion with this amazing product.
              Designed for comfort, style,
              and everyday use.
            </p>


            <div className="info-box">

              <div className="info-item">
                Category :
                {product.category}
              </div>

              <div className="info-item">
                Stock :
                {product.stock}
              </div>

              <div className="info-item">
                Sizes :
                {product.sizes.join(", ")}
              </div>

            </div>


            <div className="price-section">

              <span className="old-price">
                ₹{product.originalPrice}
              </span>

              <span className="price">
                ₹{product.discountPrice}
              </span>

            </div>

            <div className="button-group">

              <button
                className="buy-btn"
                onClick={handleBuyNow}
              >
                Buy Now
              </button>

              <button
                className="cart-btn"
                onClick={addToCart}
              >
                Add To Cart
              </button>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
};