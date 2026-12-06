
import React, { useContext } from "react";

import WishlistContext from "../store/wishlist-context";
import CartContext from "../store/cart-context";

import { Container } from "../UI/CommonStyle.js";
import Card from "../UI/Card.js";

import FavoriteIcon from "@mui/icons-material/Favorite";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";

// Product images
const getProductImage = (title) => {
  const name = title.toLowerCase();

  if (name.includes("headphone")) {
    return "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500";
  }

  if (name.includes("watch")) {
    return "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500";
  }

  if (name.includes("shoe")) {
    return "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500";
  }

  if (name.includes("backpack")) {
    return "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500";
  }

  if (name.includes("speaker")) {
    return "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500";
  }

  return "https://placehold.co/500x350?text=Product";
};

export default function Wishlist() {
  const wishlist = useContext(WishlistContext);
  const cart = useContext(CartContext);

  const addToCart = (product) => {
    if (product.quantity > 0) {
      cart.setCartItems(product);
      alert("Product added to cart!");
    } else {
      alert("This product is out of stock!");
    }
  };

  const removeFromWishlist = (product) => {
    wishlist.removeFromWishlist(product);
  };

  return (
    <Container>
      <div style={{ textAlign: "center", marginBottom: "25px" }}>
        <h1>
          <FavoriteIcon style={{ color: "red", verticalAlign: "middle" }} />
          {" "}My Wishlist
        </h1>

        <p>Your favourite products are saved here.</p>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {wishlist.wishlistItems.length > 0 ? (
          wishlist.wishlistItems.map((product) => (
            <Card key={product._id || product.id}>
              <div style={{ width: "250px", padding: "12px" }}>
                <img
                  src={getProductImage(product.title)}
                  alt={product.title}
                  onError={(event) => {
                    event.target.src =
                      "https://placehold.co/500x350?text=Product";
                  }}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "contain",
                    backgroundColor: "#f7f7f7",
                    borderRadius: "8px",
                  }}
                />

                <h3>{product.title}</h3>

                <p>{product.description}</p>

                <p>Price: <b>${product.price}</b></p>

                <p>
                  Quantity:{" "}
                  <b>
                    {product.quantity > 0
                      ? product.quantity
                      : "Out of Stock"}
                  </b>
                </p>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "12px",
                  }}
                >
                  <IconButton
                    onClick={() => addToCart(product)}
                    aria-label="Add to cart"
                  >
                    <AddShoppingCartIcon />
                  </IconButton>

                  <IconButton
                    onClick={() => removeFromWishlist(product)}
                    aria-label="Remove from wishlist"
                  >
                    <DeleteIcon style={{ color: "red" }} />
                  </IconButton>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <h3 style={{ textAlign: "center", margin: "40px" }}>
            Your wishlist is empty!
          </h3>
        )}
      </div>
    </Container>
  );
}
