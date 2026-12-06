
import React, { useState, useEffect, useContext } from "react";

import CartContext from "../store/cart-context";
import WishlistContext from "../store/wishlist-context";

import { Container } from "../UI/CommonStyle.js";
import Card from "../UI/Card.js";
import Spinner from "../UI/Spinner.js";

import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import AddIcon from "@mui/icons-material/Add";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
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

export default function Homepage(props) {
  const { isLoggedIn, search } = props;

  const [loading, setLoading] = useState(false);
  const [initialState, setInitialState] = useState([]);
  const [filteredState, setFilteredState] = useState([]);

  const cart = useContext(CartContext);
  const wishlist = useContext(WishlistContext);

  // Fetch products from backend
  const fetchData = async () => {
    try {
      const response = await fetch("/api");

      if (response.ok) {
        const result = await response.json();
        setInitialState(result);
      } else {
        throw new Error("Unable to fetch products");
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await fetchData();
      setLoading(false);
    };

    loadData();
  }, []);

  // Search products
  useEffect(() => {
    const searchText = search.trim().toLowerCase();

    if (searchText.length > 0) {
      const result = initialState.filter(
        (each) =>
          each.title.toLowerCase().includes(searchText) ||
          each.description.toLowerCase().includes(searchText)
      );

      setFilteredState(result);
    } else {
      setFilteredState(initialState);
    }
  }, [search, initialState]);

  // Open product details
  const handleClick = (id) => {
    if (isLoggedIn) {
      window.location = "/product/" + id;
    } else {
      alert("Please log in to add, edit or delete the product!");
    }
  };

  // Add product to cart
  const addToCart = (event, item) => {
    event.stopPropagation();
    cart.setCartItems(item);
  };

  // Add or remove product from wishlist
  const toggleWishlist = (event, item) => {
    event.stopPropagation();

    if (wishlist.isInWishlist(item)) {
      wishlist.removeFromWishlist(item);
    } else {
      wishlist.addToWishlist(item);
    }
  };

  // Display product cards
  const renderProducts = (products) => {
    return products.map((each) => {
      const productId = each._id || each.id;
      const isWishlisted = wishlist.isInWishlist(each);

      return (
        <Card key={productId}>
          <div
            style={{
              width: "100%",
              position: "relative",
            }}
          >
            {/* Wishlist heart button */}
            <IconButton
              onClick={(event) => toggleWishlist(event, each)}
              aria-label="Toggle wishlist"
              style={{
                position: "absolute",
                top: "8px",
                right: "8px",
                zIndex: 2,
                backgroundColor: "white",
              }}
            >
              {isWishlisted ? (
                <FavoriteIcon style={{ color: "red" }} />
              ) : (
                <FavoriteBorderIcon style={{ color: "#555" }} />
              )}
            </IconButton>

            {/* Product image */}
            <div
              style={{
                height: "190px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "15px",
                backgroundColor: "#f7f7f7",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              <img
                src={getProductImage(each.title)}
                alt={each.title}
                onError={(event) => {
                  event.target.src =
                    "https://placehold.co/500x350?text=Product";
                }}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            </div>

            {/* Product details */}
            <ul
              onClick={() => handleClick(productId)}
              style={{ cursor: "pointer" }}
            >
              <li>
                Title: <b>{each.title}</b>
              </li>

              <li>
                Description: <b>{each.description}</b>
              </li>

              <li>
                Quantity:{" "}
                <b>
                  {each.quantity > 0
                    ? each.quantity
                    : "Not Available"}
                </b>
              </li>

              <li>
                Price: <b>${each.price}</b>
              </li>
            </ul>

            {/* Add to cart */}
            {each.quantity > 0 ? (
              <div style={{ textAlign: "right", marginTop: "12px" }}>
                <IconButton
                  onClick={(event) => addToCart(event, each)}
                  aria-label="Add to cart"
                >
                  <AddShoppingCartIcon />
                </IconButton>
              </div>
            ) : (
              <p style={{ color: "red", textAlign: "center" }}>
                <b>Please Restock</b>
              </p>
            )}
          </div>
        </Card>
      );
    });
  };

  return (
    <React.Fragment>
      <Container>
        {/* Welcome section */}
        <div
          style={{
            marginBottom: "35px",
            marginTop: "20px",
            textAlign: "center",
            lineHeight: "1.6",
          }}
        >
          <h1
            style={{
              fontSize: "38px",
              fontWeight: "bold",
              marginBottom: "8px",
            }}
          >
            Welcome to Lavanova!
          </h1>

          <p style={{ fontSize: "18px", color: "#555" }}>
            Discover amazing products at great prices.
          </p>

          <p style={{ fontSize: "16px", color: "#777" }}>
            Find your favourites and start shopping today!
          </p>
        </div>

        {/* Product list */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            width: "100%",
          }}
        >
          {loading ? (
            <Spinner />
          ) : filteredState.length > 0 ? (
            renderProducts(filteredState)
          ) : (
            <h3 style={{ color: "red", margin: "50px" }}>
              {search.trim()
                ? "No products found for your search!"
                : "No products available!"}
            </h3>
          )}
        </div>

        {/* Add new product */}
        <div style={{ marginTop: "30px" }}>
          {isLoggedIn ? (
            <h3>
              Add a new item for sale
              <AddIcon
                style={{
                  marginLeft: "10px",
                  cursor: "pointer",
                  position: "absolute",
                }}
                onClick={() => {
                  window.location = "/product";
                }}
              />
            </h3>
          ) : (
            <h3>
              You have to log in in order to add a new product, or edit and
              delete existing ones!
            </h3>
          )}
        </div>
      </Container>
    </React.Fragment>
  );
}
