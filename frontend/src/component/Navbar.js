
import React, { useState, useContext } from "react";

import CartContext from "../store/cart-context";
import WishlistContext from "../store/wishlist-context";

import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PersonIcon from "@mui/icons-material/Person";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

import classes from "./style.module.css";

export default function Navbar(props) {
  const { isLoggedIn, setSearch } = props;

  const [menuOpen, setMenuOpen] = useState(false);

  const cart = useContext(CartContext);
  const wishlist = useContext(WishlistContext);

  const cartCount = cart.cartCount;
  const wishlistCount = wishlist.wishlistItems.length;

  // Search products
  const handleChange = (e) => {
    const inputValue = e.target.value.toLowerCase();
    setSearch(inputValue);
  };

  // Navigate to pages
  const navigateTo = (path) => {
    setMenuOpen(false);
    window.location.href = path;
  };

  // User profile
  const userHandler = () => {
    navigateTo(isLoggedIn ? "/user" : "/signup");
  };

  // Close or open menu
  const toggleMenu = () => {
    setMenuOpen((previousState) => !previousState);
  };

  return (
    <nav className={classes.navigation}>

      {/* Hamburger Menu and User Icon */}
      <div className={classes.iconLeft}>

        <div
          onClick={toggleMenu}
          style={{ cursor: "pointer", display: "flex" }}
          title="Menu"
        >
          {menuOpen ? (
            <CloseIcon style={{ fontSize: "30px" }} />
          ) : (
            <MenuIcon style={{ fontSize: "30px" }} />
          )}
        </div>

        <PersonIcon
          className={classes.personIcon}
          onClick={userHandler}
          style={{ cursor: "pointer" }}
        />

        {isLoggedIn && (
          <p style={{ marginLeft: "5px", display: "inline" }}>
            Logged in
          </p>
        )}

        {/* Dropdown Menu */}
        {menuOpen && (
          <div
            style={{
              position: "absolute",
              top: "45px",
              left: "0",
              width: "190px",
              backgroundColor: "white",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              borderRadius: "8px",
              zIndex: 1000,
              padding: "10px 0",
            }}
          >
            {[
              { label: "Home", path: "/" },
              { label: "My Wishlist", path: "/wishlist" },
              { label: "Shopping Cart", path: "/cart" },
              {
                label: isLoggedIn ? "My Profile" : "Sign Up",
                path: isLoggedIn ? "/user" : "/signup",
              },
            ].map((item) => (
              <div
                key={item.path}
                onClick={() => navigateTo(item.path)}
                style={{
                  padding: "12px 18px",
                  cursor: "pointer",
                  color: "#333",
                  fontSize: "15px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#f0f0f0";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "white";
                }}
              >
                {item.label}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Search Bar */}
      <div className={classes.searchBar}>
        <input
          type="text"
          placeholder="search by title/description..."
          id="search-input"
          onChange={handleChange}
        />

        <SearchIcon className={classes.searchIcon} />
      </div>

      {/* Wishlist and Shopping Cart */}
      <div className={classes.iconRight}>

        {/* Wishlist */}
        <div
          onClick={() => navigateTo("/wishlist")}
          title="My Wishlist"
          style={{ position: "relative", cursor: "pointer" }}
        >
          <span
            style={{
              position: "absolute",
              top: "-12px",
              right: "-9px",
              fontSize: "12px",
              fontWeight: "bold",
            }}
          >
            {wishlistCount}
          </span>

          <FavoriteBorderIcon
            style={{
              color: "red",
              fontSize: "28px",
            }}
          />
        </div>

        {/* Shopping Cart */}
        <div
          onClick={() => navigateTo("/cart")}
          title="Shopping Cart"
          style={{ position: "relative", cursor: "pointer" }}
        >
          <span
            style={{
              position: "absolute",
              top: "-12px",
              right: "-9px",
              fontSize: "12px",
              fontWeight: "bold",
            }}
          >
            {cartCount}
          </span>

          <ShoppingCartIcon className={classes.shoppingCart} />
        </div>

      </div>
    </nav>
  );
}
