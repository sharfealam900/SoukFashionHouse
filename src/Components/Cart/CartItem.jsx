
import React from "react";
import {
  AlertCircle,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";

const formatPrice = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
  availableStock = 0,
  stockMessage = "",
}) {
  const product = item?.product;

  if (!product) return null;

  const selectedVariant = product?.colorVariants?.find(
    (variant) =>
      variant.name?.toLowerCase() ===
      String(item.color || "").toLowerCase()
  );

  const productImage =
    selectedVariant?.images?.[0]?.url ||
    product?.images?.[0]?.url ||
    product?.image ||
    "";

  const originalPrice = Number(product?.price || 0);
  const discount = Number(product?.discount || 0);

  const finalPrice =
    originalPrice - (originalPrice * discount) / 100;

  const itemTotal =
    finalPrice * Number(item.quantity || 0);

  const isMinimumQuantity =
    Number(item.quantity || 0) <= 1;

  const isMaximumQuantity =
    availableStock > 0 &&
    Number(item.quantity || 0) >= availableStock;

  const isOutOfStock = availableStock <= 0;

  return (
    <article className="sf-cart-item">

      {/* Product image */}
      <div className="sf-cart-image-wrap">
        {productImage ? (
          <img
            src={productImage}
            alt={product.name || "Selected product"}
            className="sf-cart-image"
            loading="lazy"
          />
        ) : (
          <div className="sf-cart-image-placeholder">
            Image unavailable
          </div>
        )}
      </div>

      {/* Product information */}
      <div className="sf-cart-item-details">

        <div className="sf-cart-product-heading">
          <span className="sf-cart-product-kicker">
            YOUR SELECTED PIECE
          </span>

          <h2 className="sf-cart-product-title">
            {product.name}
          </h2>
        </div>

        {/* Size and color */}
        {(item.size || item.color) && (
          <div className="sf-cart-variant-list">

            {item.size !== undefined &&
              item.size !== null &&
              item.size !== "" && (
                <span className="sf-cart-variant-chip">
                  <span>Size</span>
                  <strong>{item.size}</strong>
                </span>
              )}

            {item.color && (
              <span className="sf-cart-variant-chip">
                <span>Color</span>
                <strong>{item.color}</strong>
              </span>
            )}

          </div>
        )}

        {/* Price */}
        <div className="sf-cart-price-row">
          <strong className="sf-cart-current-price">
            {formatPrice(finalPrice)}
          </strong>

          {discount > 0 && (
            <>
              <span className="sf-cart-original-price">
                {formatPrice(originalPrice)}
              </span>

              <span className="sf-cart-discount-badge">
                {discount}% OFF
              </span>
            </>
          )}
        </div>

        {/* Quantity */}
        <div className="sf-cart-item-controls">

          <div
            className="sf-cart-quantity"
            role="group"
            aria-label={`Quantity for ${product.name}`}
          >
            <button
              type="button"
              className="sf-cart-quantity-button"
              onClick={() => onDecrease(item)}
              disabled={isMinimumQuantity}
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>

            <span
              className="sf-cart-quantity-value"
              aria-live="polite"
            >
              {item.quantity}
            </span>

            <button
              type="button"
              className="sf-cart-quantity-button"
              onClick={() => onIncrease(item)}
              disabled={isMaximumQuantity || isOutOfStock}
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>

          {stockMessage && (
            <p className="sf-cart-stock-message">
              <AlertCircle size={14} />
              <span>{stockMessage}</span>
            </p>
          )}

        </div>
      </div>

      {/* Item total and remove */}
      <div className="sf-cart-item-side">

        <div className="sf-cart-line-total">
          <span>Item total</span>
          <strong>{formatPrice(itemTotal)}</strong>
        </div>

        <button
          type="button"
          className="sf-cart-remove-button"
          onClick={() => onRemove(item)}
          aria-label={`Remove ${product.name} from cart`}
        >
          <Trash2 size={15} />
          <span>Remove</span>
        </button>

      </div>
    </article>
  );
}
