import { Link } from "react-router-dom";
import Itemdata from "../api/products.json";

import "./product.css";

export const Product = () => {
  return (
    <div className="main-container">
      {Itemdata.map((currentEle) => {
        return (
          <div className="item-card" key={currentEle.id}>
            <img src={currentEle.image} alt={currentEle.name} />

            <h3>
              {currentEle.brand} - {currentEle.name}
            </h3>

            <p>Category: {currentEle.category}</p>

            <p>Sizes: {currentEle.sizes.join(", ")}</p>

            <p>Stock: {currentEle.stock}</p>

            <p>₹{currentEle.discountPrice}</p>

            <Link to={`/product/${currentEle.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        );
      })}
    </div>
  );
};
