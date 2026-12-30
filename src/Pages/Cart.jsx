
import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-hot-toast";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import SEO from "../Components/SEO";

import CartItem from "../Components/Cart/CartItem";
import EmptyCart from "../Components/Cart/EmptyCart";
import CartSummary from "../Components/Cart/CartSummary";

import {
  updateCart,
  removeCartItem,
} from "../features/cart/cartApi";

import {
  setCart,
  updateItemQuantity,
  removeItem,
} from "../features/cart/cartSlice";

export default function Cart() {
  const { items = [], cart } = useSelector(
    (state) => state.cart
  );

  const dispatch = useDispatch();

  const validItems = items.filter(
    (item) => item?.product
  );

  // Get available stock for the selected size.
  const getAvailableStock = (item) => {
    const product = item?.product;

    if (!product) return 0;

    if (
      Array.isArray(product.sizes) &&
      product.sizes.length > 0 &&
      item.size !== undefined &&
      item.size !== null &&
      item.size !== ""
    ) {
      const selectedSize = product.sizes.find(
        (sizeItem) =>
          Number(sizeItem.size) === Number(item.size)
      );

      return selectedSize
        ? Math.max(0, Number(selectedSize.stock || 0))
        : 0;
    }

    return Math.max(0, Number(product.stock || 0));
  };

  // Display stock availability messages.
  const getStockMessage = (item) => {
    const availableStock = getAvailableStock(item);

    if (availableStock <= 0) {
      return "This item is currently unavailable";
    }

    if (item.quantity >= availableStock) {
      if (item.size !== undefined && item.size !== null && item.size !== "") {
        return `Only ${availableStock} ${
          availableStock === 1 ? "item" : "items"
        } available in size ${item.size}`;
      }

      return `Only ${availableStock} ${
        availableStock === 1 ? "item" : "items"
      } available`;
    }

    return "";
  };

  // Increase quantity.
  const handleIncrease = async (item) => {
    const availableStock = getAvailableStock(item);

    if (
      availableStock <= 0 ||
      item.quantity >= availableStock
    ) {
      return;
    }

    const newQuantity = item.quantity + 1;

    dispatch(
      updateItemQuantity({
        productId: item.product._id,
        size: item.size || "",
        color: item.color || "",
        quantity: newQuantity,
      })
    );

    try {
      await updateCart(
        item.product._id,
        newQuantity,
        item.size || "",
        item.color || ""
      );
    } catch (error) {
      dispatch(
        updateItemQuantity({
          productId: item.product._id,
          size: item.size || "",
          color: item.color || "",
          quantity: item.quantity,
        })
      );

      toast.error(
        error.response?.data?.message ||
        "Unable to update quantity"
      );
    }
  };

  // Decrease quantity.
  const handleDecrease = async (item) => {
    if (item.quantity <= 1) return;

    const newQuantity = item.quantity - 1;

    dispatch(
      updateItemQuantity({
        productId: item.product._id,
        size: item.size || "",
        color: item.color || "",
        quantity: newQuantity,
      })
    );

    try {
      await updateCart(
        item.product._id,
        newQuantity,
        item.size || "",
        item.color || ""
      );
    } catch (error) {
      dispatch(
        updateItemQuantity({
          productId: item.product._id,
          size: item.size || "",
          color: item.color || "",
          quantity: item.quantity,
        })
      );

      toast.error(
        error.response?.data?.message ||
        "Unable to update quantity"
      );
    }
  };

  // Remove product.
  const handleRemove = async (item) => {
    const previousCart = cart;

    dispatch(
      removeItem({
        productId: item.product._id,
        size: item.size || "",
        color: item.color || "",
      })
    );

    try {
      await removeCartItem(
        item.product._id,
        item.size || "",
        item.color || ""
      );

      toast.success("Item removed from cart");
    } catch (error) {
      dispatch(setCart(previousCart));
      toast.error("Unable to remove item");
    }
  };

  return (
    <>
      <SEO
        title="Shopping Cart | Souk Fashion House"
        noIndex
      />

      <Navbar />

      <main className="sf-cart-page">
        <div className="sf-cart-container">

          {/* Breadcrumb */}
          <nav
            className="sf-cart-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Shopping Bag</span>
          </nav>

          {/* Page heading */}
          <header className="sf-cart-header">
            <div className="sf-cart-header-copy">
              <span className="sf-cart-eyebrow">
                SOUK FASHION HOUSE
              </span>

              <h1>Your Shopping Bag</h1>

              <p>
                Review your selected pieces before moving
                to checkout.
              </p>
            </div>

            <div className="sf-cart-count-pill">
              <span className="sf-cart-count-number">
                {validItems.length}
              </span>

              <span>
                {validItems.length === 1 ? "item" : "items"}
              </span>
            </div>
          </header>

          {/* Cart content */}
          {validItems.length === 0 ? (
            <EmptyCart />
          ) : (
            <div className="sf-cart-layout">

              {/* Product list */}
              <section
                className="sf-cart-list-column"
                aria-label="Cart items"
              >
                <div className="sf-cart-list-heading">
                  <div>
                    <h2>Your Items</h2>
                    <p>
                      {validItems.length}{" "}
                      {validItems.length === 1
                        ? "product"
                        : "products"}{" "}
                      in your bag
                    </p>
                  </div>

                  <Link
                    to="/shop"
                    className="sf-cart-continue-link"
                  >
                    Continue shopping →
                  </Link>
                </div>

                <div className="sf-cart-items">
                  {validItems.map((item) => {
                    const availableStock =
                      getAvailableStock(item);

                    return (
                      <CartItem
                        key={`${item.product._id}-${item.size || "no-size"}-${item.color || "no-color"}`}
                        item={item}
                        onIncrease={handleIncrease}
                        onDecrease={handleDecrease}
                        onRemove={handleRemove}
                        availableStock={availableStock}
                        stockMessage={getStockMessage(item)}
                      />
                    );
                  })}
                </div>
              </section>

              {/* Order summary */}
              <CartSummary items={validItems} />

            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
