
import React, { useState, useEffect } from "react";

const WishlistContext = React.createContext({
  wishlistItems: [],
  addToWishlist: (item) => {},
  removeFromWishlist: (item) => {},
  isInWishlist: (item) => false,
});

export const WishlistContextProvider = (props) => {
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const storedItems = localStorage.getItem("wishlistItems");
      return storedItems ? JSON.parse(storedItems) : [];
    } catch (error) {
      console.error("Error loading wishlist:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "wishlistItems",
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems]);

  const addToWishlistHandler = (item) => {
    setWishlistItems((previousItems) => {
      const alreadyExists = previousItems.some(
        (each) =>
          (each._id || each.id) === (item._id || item.id)
      );

      if (alreadyExists) {
        return previousItems;
      }

      return [...previousItems, item];
    });
  };

  const removeFromWishlistHandler = (item) => {
    setWishlistItems((previousItems) =>
      previousItems.filter(
        (each) =>
          (each._id || each.id) !== (item._id || item.id)
      )
    );
  };

  const isInWishlistHandler = (item) => {
    return wishlistItems.some(
      (each) =>
        (each._id || each.id) === (item._id || item.id)
    );
  };

  const contextValue = {
    wishlistItems,
    addToWishlist: addToWishlistHandler,
    removeFromWishlist: removeFromWishlistHandler,
    isInWishlist: isInWishlistHandler,
  };

  return (
    <WishlistContext.Provider value={contextValue}>
      {props.children}
    </WishlistContext.Provider>
  );
};

export default WishlistContext;
