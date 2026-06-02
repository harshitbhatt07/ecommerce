
import "./header.css";

import { Link } from "react-router-dom";

import { HiOutlineShoppingCart } from "react-icons/hi";

import { IoSettingsOutline } from "react-icons/io5";

import { RiAccountCircleFill } from "react-icons/ri";

import { FiSearch } from "react-icons/fi";

import { useState } from "react";

export const Header = ({
  cartItems,
}) => {

  const [menuOpen, setMenuOpen] =
    useState(false);
  return (
    <header className="header">

      <div className="logo">
        <img
          src="/logo.png"
          alt="logo"
        />
        <h2>
          Bhatt Brothers E-Shop
        </h2>
      </div>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search products..."
        />
        <FiSearch className="search-icon" />

      </div>

      <nav
        className={`nav-links ${
          menuOpen ? "active" : ""
        }`}
      >
        <Link to="/">
          Home
        </Link>

        <Link to="">
          Shop
        </Link>

        <Link to="/offers">
          Offers
        </Link>

        <Link to="/profile">
          Profile
        </Link>

        <Link to="/contact">
          Contact
        </Link>

      </nav>

      <div className="right-section">

        <div className="cart">

          <Link
            to="/cart"
            className="cart-link"
          >
            <HiOutlineShoppingCart
              className="cart-icon"
            />
            <span className="cart-count">
              {cartItems?.length || 0}
            </span>
          </Link>
          <IoSettingsOutline
            style={{
              margin: "10px",
              color: "white",
              fontSize: "24px",
            }}
          />

          <RiAccountCircleFill
            style={{
              margin: "10px",
              color: "white",
              fontSize: "24px",
            }}
          />

        </div>

        <div
          className="menu-icon"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          ☰
        </div>

      </div>

    </header>

  );

};
