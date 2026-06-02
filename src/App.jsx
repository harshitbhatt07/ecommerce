import { useEffect, useState } from "react";

import { Routes, Route } from "react-router-dom";

import { Home } from "./pages/Home";

import { Product } from "./component/Product";

import { ProductDetails } from "./component/ProductDetails";

import { Cart } from "./component/Cart";

import { Buy } from "./component/Buy";

import { SingleBuy } from "./component/SingleBuy";

import { Offers } from "./pages/Offers";

import { Profile } from "./pages/Profile";

import { Contact } from "./pages/Contact";
const App = () => {
  const [cartItems, setCartItems] = useState(() => {
    const savedItems = localStorage.getItem("cartItems");

    return savedItems ? JSON.parse(savedItems) : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/products" element={<Product />} />

      <Route
        path="/product/:id"
        element={
          <ProductDetails cartItems={cartItems} setCartItems={setCartItems} />
        }
      />

      <Route
        path="/cart"
        element={<Cart cartItems={cartItems} setCartItems={setCartItems} />}
      />

      <Route path="/buy" element={<Buy cartItems={cartItems} />} />

      <Route path="/singlebuy" element={<SingleBuy />} />

      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Product />} />
      <Route path="/offers" element={<Offers />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};

export default App;
