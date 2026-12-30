
import React from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  LockKeyhole,
  ShieldCheck,
  Truck,
} from "lucide-react";

const FREE_SHIPPING_THRESHOLD = 2999;
const SHIPPING_FEE = 1;

const formatPrice = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;

export default function CartSummary({ items = [] }) {
  const navigate = useNavigate();

  const validItems = items.filter(
    (item) => item?.product
  );

  const subtotal = validItems.reduce((total, item) => {
    const price = Number(item.product.price || 0);
    const discount = Number(item.product.discount || 0);

    const discountedPrice =
      price - (price * discount) / 100;

    return total + discountedPrice * Number(item.quantity || 0);
  }, 0);

  const savings = validItems.reduce((total, item) => {
    const price = Number(item.product.price || 0);
    const discount = Number(item.product.discount || 0);

    return total +
      ((price * discount) / 100) * Number(item.quantity || 0);
  }, 0);

  // Existing store shipping calculation.
  const shipping =
    subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : SHIPPING_FEE;

  const total = subtotal + shipping;

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );

  const shippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );

  const totalPieces = validItems.reduce(
    (count, item) =>
      count + Number(item.quantity || 0),
    0
  );

  return (
    <aside
      className="sf-cart-summary"
      aria-label="Order summary"
    >

      {/* Heading */}
      <div className="sf-cart-summary-heading">
        <div>
          <span className="sf-cart-summary-kicker">
            ALMOST YOURS
          </span>

          <h2>Order Summary</h2>
        </div>

        <span className="sf-cart-summary-secure">
          <ShieldCheck size={15} />
          Secure
        </span>
      </div>

      {/* Items */}
      <div className="sf-cart-summary-line sf-cart-summary-items-count">
        <span>Items ({totalPieces})</span>
        <strong>{formatPrice(subtotal)}</strong>
      </div>

      {/* Free shipping progress */}
      <div className="sf-cart-shipping-box">

        <div className="sf-cart-shipping-copy">
          <span className="sf-cart-shipping-icon">
            <Truck size={17} />
          </span>

          {shipping === 0 ? (
            <p>
              You've unlocked <strong>free shipping!</strong>
            </p>
          ) : (
            <p>
              Add{" "}
              <strong>
                {formatPrice(remainingForFreeShipping)}
              </strong>{" "}
              more for free shipping.
            </p>
          )}
        </div>

        <div
          className="sf-cart-shipping-track"
          role="progressbar"
          aria-label="Progress toward free shipping"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(shippingProgress)}
        >
          <span
            style={{ width: `${shippingProgress}%` }}
          />
        </div>

        <div className="sf-cart-shipping-threshold">
          <span>₹0</span>

          <span>
            FREE SHIPPING AT ₹
            {FREE_SHIPPING_THRESHOLD.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* Price breakdown */}
      <div className="sf-cart-summary-breakdown">

        <div className="sf-cart-summary-line">
          <span>Subtotal</span>
          <strong>{formatPrice(subtotal)}</strong>
        </div>

        {savings > 0 && (
          <div className="sf-cart-summary-line sf-cart-savings-line">
            <span>Your savings</span>
            <strong>−{formatPrice(savings)}</strong>
          </div>
        )}

        <div className="sf-cart-summary-line">
          <span>Shipping</span>

          {shipping === 0 ? (
            <strong className="sf-cart-free-shipping">
              FREE
            </strong>
          ) : (
            <strong>{formatPrice(shipping)}</strong>
          )}
        </div>

      </div>

      {/* Final total */}
      <div className="sf-cart-total-row">
        <div>
          <span>Total</span>
          <small>
            Inclusive of applicable discounts
          </small>
        </div>

        <strong>{formatPrice(total)}</strong>
      </div>

      {/* Checkout */}
      <button
        type="button"
        className="sf-cart-checkout-button"
        onClick={() => navigate("/checkout")}
      >
        <span>Proceed to Checkout</span>
        <ArrowRight size={18} />
      </button>

      <p className="sf-cart-checkout-note">
        <LockKeyhole size={13} />
        You can review your details on the next step.
      </p>

    </aside>
  );
}
