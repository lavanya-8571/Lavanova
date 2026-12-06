
import React from "react";
import ReactDOM from "react-dom";

import "./index.css";
import App from "./App";

import { BrowserRouter as Router } from "react-router-dom";
import { AuthContextProvider } from "./store/auth-context";
import { CartContextProvider } from "./store/cart-context";
import { WishlistContextProvider } from "./store/wishlist-context";

ReactDOM.render(
  <AuthContextProvider>
    <CartContextProvider>
      <WishlistContextProvider>
        <Router>
          <App />
        </Router>
      </WishlistContextProvider>
    </CartContextProvider>
  </AuthContextProvider>,
  document.getElementById("root")
);
