
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Check,
  ShoppingBag,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const formatPrice = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;

export default function ProductQuickAddModal({
  product,
  images = [],
  productSizes = [],
  productColors = [],
  hasSizes,
  hasColors,
  finalPrice,
  originalPrice,
  discount = 0,
  selectedSize,
  selectedColor,
  setSelectedSize,
  setSelectedColor,
  addingToCart,
  onClose,
  onAddToCart,
}) {
  const closeButtonRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Lock background scrolling and support Escape.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCloseRef.current?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, []);

  const selectedVariant = product?.colorVariants?.find(
    (variant) =>
      String(variant?.name || "").toLowerCase() ===
      String(selectedColor || "").toLowerCase()
  );

  // Change preview image when the selected color has
  // its own image gallery.
  const previewImage =
    selectedVariant?.images?.find((image) => image?.url)?.url ||
    images?.[0]?.url ||
    "";

  const categoryName =
    product?.category?.name || "Souk Collection";

  const missingOptions = [];

  if (hasColors && !selectedColor) {
    missingOptions.push("colour");
  }

  if (
    hasSizes &&
    (selectedSize === null ||
      selectedSize === undefined ||
      selectedSize === "")
  ) {
    missingOptions.push("size");
  }

  const canAdd = missingOptions.length === 0;

  const selectionText = [
    selectedColor,
    selectedSize ? `Size ${selectedSize}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  const buttonLabel = addingToCart
    ? "Adding to bag..."
    : missingOptions.length > 0
      ? `Choose ${missingOptions.join(" & ")}`
      : "Add to My Bag";

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className="souk-quick-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="souk-quick-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="souk-quick-heading"
        aria-busy={addingToCart}
      >
        {/* Product image and information */}
        <div className="souk-quick-visual">

          <div className="souk-quick-photo">
            {previewImage ? (
              <img
                src={previewImage}
                alt={product?.name || "Selected product"}
                decoding="async"
              />
            ) : (
              <div className="souk-quick-no-image">
                Image unavailable
              </div>
            )}
          </div>

          <div className="souk-quick-visual-caption">
            <span>{categoryName}</span>

            <h3>{product?.name}</h3>

            <div className="souk-quick-visual-prices">
              <strong>{formatPrice(finalPrice)}</strong>

              {Number(discount) > 0 && (
                <>
                  <del>{formatPrice(originalPrice)}</del>
                  <span>{discount}% OFF</span>
                </>
              )}
            </div>
          </div>

        </div>

        {/* Selection panel */}
        <div className="souk-quick-panel">

          <button
            ref={closeButtonRef}
            type="button"
            className="souk-quick-close"
            onClick={onClose}
            disabled={addingToCart}
            aria-label="Close product selection"
          >
            <X size={19} />
          </button>

          {/* Heading */}
          <header className="souk-quick-header">

            <span>THE SOUK EXPERIENCE</span>

            <h2 id="souk-quick-heading">
              Make it yours.
            </h2>

            <p>
              Choose your preferred options to add
              this beautiful piece to your bag.
            </p>

          </header>

          {/* Color selection */}
          {hasColors && (
            <section className="souk-quick-option-section">

              <div className="souk-quick-section-heading">
                <div>
                  <span className="souk-quick-step">
                    01
                  </span>

                  <h3>Choose your colour</h3>

                  <span className="souk-quick-required">
                    Required
                  </span>
                </div>

                {selectedColor && (
                  <small>{selectedColor}</small>
                )}
              </div>

              <div className="souk-quick-colors">

                {productColors.map((color) => {
                  const selected =
                    selectedColor === color.name;

                  return (
                    <button
                      key={color.name}
                      type="button"
                      disabled={addingToCart}
                      aria-pressed={selected}
                      className={`souk-quick-color ${
                        selected ? "is-selected" : ""
                      }`}
                      onClick={() =>
                        setSelectedColor(color.name)
                      }
                    >
                      <span
                        className="souk-quick-color-swatch"
                        style={{
                          "--souk-swatch":
                            color.hex || "#c7b9a8",
                        }}
                      >
                        {selected && (
                          <Check
                            size={13}
                            color={
                              color.hex?.toLowerCase() === "#ffffff" ||
                              color.hex?.toLowerCase() === "white"
                                ? "#222"
                                : "#fff"
                            }
                          />
                        )}
                      </span>

                      <span>{color.name}</span>
                    </button>
                  );
                })}

              </div>
            </section>
          )}

          {/* Size selection */}
          {hasSizes && (
            <section className="souk-quick-option-section">

              <div className="souk-quick-section-heading">
                <div>
                  <span className="souk-quick-step">
                    {hasColors ? "02" : "01"}
                  </span>

                  <h3>Choose your size</h3>

                  <span className="souk-quick-required">
                    Required
                  </span>
                </div>

                {selectedSize && (
                  <small>Size {selectedSize}</small>
                )}
              </div>

              <div className="souk-quick-sizes">

                {productSizes.map((item, index) => {
                  const available =
                    Number(item.stock || 0) > 0;

                  const selected =
                    String(selectedSize) ===
                    String(item.size);

                  return (
                    <button
                      key={`${item.size}-${index}`}
                      type="button"
                      disabled={!available || addingToCart}
                      aria-pressed={selected}
                      className={`souk-quick-size ${
                        selected ? "is-selected" : ""
                      } ${
                        !available ? "is-unavailable" : ""
                      }`}
                      onClick={() => {
                        if (available) {
                          setSelectedSize(item.size);
                        }
                      }}
                    >
                      <strong>{item.size}</strong>

                      {!available && (
                        <span>Sold out</span>
                      )}
                    </button>
                  );
                })}

              </div>

            </section>
          )}

          {/* Footer */}
          <footer className="souk-quick-footer">

            <div className="souk-quick-selection-summary">
              <div>
                <span>Your selection</span>

                <strong>
                  {selectionText || "Select your preferences"}
                </strong>
              </div>

              <strong className="souk-quick-footer-price">
                {formatPrice(finalPrice)}
              </strong>
            </div>

            <button
              type="button"
              className="souk-quick-submit"
              disabled={!canAdd || addingToCart}
              onClick={onAddToCart}
            >
              <ShoppingBag size={17} />

              <span>{buttonLabel}</span>

              {!addingToCart && (
                <ArrowRight size={17} />
              )}
            </button>

            <div className="souk-quick-trust">
              <ShieldCheck size={14} />

              <span>
                A thoughtful choice, just for you.
              </span>
            </div>

          </footer>

        </div>
      </section>
    </div>,
    document.body
  );
}
