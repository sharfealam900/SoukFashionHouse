
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
    FaShoppingBag,
    FaHeart,
    FaStar,
    FaTimes,
} from "react-icons/fa";

import toast from "react-hot-toast";

import { useDispatch, useSelector } from "react-redux";

import {
    addToCart,
    getCart,
} from "../../features/cart/cartApi";

import { setCart } from "../../features/cart/cartSlice";

import {
    addToWishlist,
    removeWishlistItem,
    getWishlist,
} from "../../features/wishlist/wishlistApi";

import { setWishlist } from "../../features/wishlist/wishlistSlice";

export default function ProductCard({ product }) {
    const dispatch = useDispatch();

    const { isAuthenticated } = useSelector(
        (state) => state.auth
    );

    const { wishlist = [] } = useSelector(
        (state) => state.wishlist
    );

    const images = useMemo(() => {
        if (!Array.isArray(product?.images)) {
            return [];
        }

        return product.images.filter((image) => image?.url);
    }, [product?.images]);

    const productSizes = useMemo(() => {
        let sizes = product?.sizes || [];

        if (
            Array.isArray(sizes) &&
            sizes.length === 1 &&
            typeof sizes[0] === "string"
        ) {
            try {
                sizes = JSON.parse(sizes[0]);
            } catch (error) {
                console.error("Invalid product sizes:", error);
                sizes = [];
            }
        }

        if (!Array.isArray(sizes)) {
            return [];
        }

        return sizes
            .map((item) => {
                if (!item || typeof item !== "object") {
                    return null;
                }

                return {
                    size: item.size,
                    stock: Number(item.stock || 0),
                };
            })
            .filter((item) => item && item.size !== undefined);
    }, [product?.sizes]);

const productColors = useMemo(() => {
    if (
        Array.isArray(product?.colorVariants) &&
        product.colorVariants.length > 0
    ) {
        return product.colorVariants
            .filter((item) => item?.name)
            .map((item) => ({
                name: String(item.name).trim(),
                hex: item.hex || "#000000",
            }));
    }

    if (Array.isArray(product?.colors)) {
        return product.colors
            .filter(Boolean)
            .map((color) => ({
                name: String(color).trim(),
                hex: "#000000",
            }));
    }

    return [];
}, [product?.colorVariants, product?.colors]);

    const hasSizes = productSizes.length > 0;
    const hasColors = productColors.length > 0;

    const hasAvailableSize = productSizes.some(
        (item) => Number(item.stock) > 0
    );

    const isOutOfStock = hasSizes
        ? !hasAvailableSize
        : Number(product?.stock || 0) <= 0;

    const isWishlisted = wishlist.some(
        (item) =>
            item?._id?.toString() === product?._id?.toString()
    );

    const discount = Number(product?.discount || 0);
    const originalPrice = Number(product?.price || 0);

    const finalPrice =
        originalPrice - (originalPrice * discount) / 100;

    const [currentImage, setCurrentImage] = useState(0);
    const [isHovering, setIsHovering] = useState(false);
    const [showSizeModal, setShowSizeModal] = useState(false);
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState("");
    const [addingToCart, setAddingToCart] = useState(false);

    useEffect(() => {
        if (currentImage >= images.length) {
            setCurrentImage(0);
        }
    }, [currentImage, images.length]);

    useEffect(() => {
        if (!isHovering || images.length <= 1) {
            return undefined;
        }

        const preloadNextImage = () => {
            const nextIndex = (currentImage + 1) % images.length;
            const nextUrl = images[nextIndex]?.url;

            if (!nextUrl) {
                return;
            }

            const image = new Image();
            image.decoding = "async";
            image.src = nextUrl;
        };

        preloadNextImage();

        const interval = setInterval(() => {
            setCurrentImage((previous) =>
                previous >= images.length - 1 ? 0 : previous + 1
            );
        }, 1500);

        return () => clearInterval(interval);
    }, [isHovering, currentImage, images]);

    const handleMouseEnter = () => {
        if (images.length > 1) {
            setIsHovering(true);
        }
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
        setCurrentImage(0);
    };

    const closeSizeModal = () => {
        if (addingToCart) {
            return;
        }

        setShowSizeModal(false);
        setSelectedSize(null);
        setSelectedColor("");
    };

    const handleAddToCart = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (addingToCart) {
            return;
        }

        if (!isAuthenticated) {
            toast.error("Please login first");
            return;
        }

        if (isOutOfStock) {
            toast.error("Product is out of stock");
            return;
        }

        if (hasSizes || hasColors) {
            setSelectedSize(null);
            setSelectedColor("");
            setShowSizeModal(true);
            return;
        }

        try {
            setAddingToCart(true);

            await addToCart(product._id, 1, null, null);

            const { data } = await getCart();

            dispatch(setCart(data.cart));

            toast.success("Product added to cart");
        } catch (error) {
            console.error("Add to cart error:", error);

            toast.error(
                error.response?.data?.message ||
                "Unable to add product"
            );
        } finally {
            setAddingToCart(false);
        }
    };

    const handleSizeAddToCart = async () => {
        if (addingToCart) {
            return;
        }

        if (hasSizes && !selectedSize) {
            toast.error("Please select a size");
            return;
        }

        if (hasColors && !selectedColor) {
            toast.error("Please select a color");
            return;
        }

        if (hasSizes) {
            const selectedSizeData = productSizes.find(
                (item) =>
                    String(item.size) === String(selectedSize)
            );

            if (!selectedSizeData) {
                toast.error("Selected size is unavailable");
                return;
            }

            if (Number(selectedSizeData.stock) <= 0) {
                toast.error("Selected size is out of stock");
                return;
            }
        }

        try {
            setAddingToCart(true);

            await addToCart(
                product._id,
                1,
                hasSizes ? selectedSize : null,
                hasColors ? selectedColor : null
            );

            const { data } = await getCart();

            dispatch(setCart(data.cart));

            setShowSizeModal(false);
            setSelectedSize(null);
            setSelectedColor("");

            toast.success("Product added to cart");
        } catch (error) {
            console.error("Cart error:", error);

            toast.error(
                error.response?.data?.message ||
                "Unable to add product"
            );
        } finally {
            setAddingToCart(false);
        }
    };

    const handleWishlist = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!isAuthenticated) {
            toast.error("Please login first");
            return;
        }

        try {
            if (isWishlisted) {
                await removeWishlistItem(product._id);
                toast.success("Removed from wishlist");
            } else {
                await addToWishlist(product._id);
                toast.success("Added to wishlist");
            }

            const { data } = await getWishlist();

            dispatch(
                setWishlist(data.wishlist?.products || [])
            );
        } catch (error) {
            console.error("Wishlist update error:", error);

            toast.error(
                error.response?.data?.message ||
                "Wishlist update failed"
            );
        }
    };

    const sliderPosition = currentImage * 100;

    return (
        <>
            <Link
                to={`/products/${product.slug}`}
                className="luxury-product-card"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                <div className="luxury-product-image">
                    <span className="luxury-product-index">
                        {String(
                            product?.position || currentImage + 1
                        ).padStart(2, "0")}
                    </span>

                    {discount > 0 && (
                        <span className="luxury-discount">
                            -{discount}%
                        </span>
                    )}

                    {product.featured && (
                        <span className="luxury-featured">
                            BESTSELLER
                        </span>
                    )}

                    <button
                        type="button"
                        className={`luxury-wishlist ${
                            isWishlisted ? "active" : ""
                        }`}
                        onClick={handleWishlist}
                        aria-label={
                            isWishlisted
                                ? "Remove from wishlist"
                                : "Add to wishlist"
                        }
                    >
                        <FaHeart />
                    </button>

                    <div className="luxury-image-viewport">
                        {images.length > 0 ? (
                            <div
                                className="luxury-image-track"
                                style={{
                                    width: `${images.length * 100}%`,
                                    transform: `translateX(-${sliderPosition / images.length}%)`,
                                }}
                            >
                                {images.map((image, index) => (
                                    <div
                                        className="luxury-image-slide"
                                        key={
                                            image.public_id ||
                                            image.url ||
                                            index
                                        }
                                        style={{
                                            flex: `0 0 ${100 / images.length}%`,
                                            width: `${100 / images.length}%`,
                                        }}
                                    >
                                        <img
                                            src={image.url}
                                            alt={`${product.name} ${index + 1}`}
                                            className={
                                                isOutOfStock
                                                    ? "luxury-disabled-image"
                                                    : ""
                                            }
                                            loading={
                                                index === 0 ? "eager" : "lazy"
                                            }
                                            decoding="async"
                                        />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="luxury-no-image">
                                <span>No Image</span>
                            </div>
                        )}
                    </div>

                    {isOutOfStock && (
                        <div className="luxury-stock-overlay">
                            <span>SOLD OUT</span>
                        </div>
                    )}

                    {images.length > 1 && (
                        <div className="luxury-image-indicators">
                            {images.map((image, index) => (
                                <span
                                    key={
                                        image._id ||
                                        image.public_id ||
                                        image.url ||
                                        index
                                    }
                                    className={
                                        currentImage === index ? "active" : ""
                                    }
                                />
                            ))}
                        </div>
                    )}
                </div>

                <div className="luxury-product-content">
                    <div className="luxury-rating">
                        <div className="luxury-stars">
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                        </div>

                        <span>
                            {product.averageRating
                                ? Number(product.averageRating).toFixed(1)
                                : "4.8"}
                        </span>
                    </div>

                    <span className="luxury-category">
                        {product.category?.name || "Collection"}
                    </span>

                    <h3 className="luxury-product-name">
                        {product.name}
                    </h3>

                    <div className="luxury-price">
                        <span className="luxury-current-price">
                            ₹{finalPrice.toFixed(0)}
                        </span>

                        {discount > 0 && (
                            <span className="luxury-original-price">
                                ₹{originalPrice.toFixed(0)}
                            </span>
                        )}
                    </div>

                    <div className="luxury-product-bottom">
                        {!isOutOfStock ? (
                            <span className="luxury-stock in">
                                In Stock
                            </span>
                        ) : (
                            <span className="luxury-stock out">
                                Out of Stock
                            </span>
                        )}

                        <button
                            type="button"
                            className={`luxury-cart-button ${
                                isOutOfStock ? "disabled" : ""
                            }`}
                            disabled={isOutOfStock || addingToCart}
                            onClick={handleAddToCart}
                        >
                            <FaShoppingBag />

                            <span>
                                {isOutOfStock
                                    ? "Sold Out"
                                    : addingToCart
                                        ? "Adding..."
                                        : "Add to Cart"}
                            </span>
                        </button>
                    </div>
                </div>
            </Link>

            {showSizeModal && (
                <div
                    className="luxury-size-overlay"
                    onClick={closeSizeModal}
                >
                    <div
                        className="luxury-size-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="luxury-size-close"
                            onClick={closeSizeModal}
                            disabled={addingToCart}
                        >
                            <FaTimes />
                        </button>

                        <div className="luxury-size-heading">
                            <span>COLLECTION / OPTIONS</span>

                            <h2>
                                {hasSizes && hasColors
                                    ? "Choose Your Size & Color"
                                    : hasSizes
                                        ? "Choose Your Size"
                                        : "Choose Your Color"}
                            </h2>

                            <p>
                                Select your preferred options before
                                adding this piece to your cart.
                            </p>
                        </div>

                        <div className="luxury-size-preview">
                            <div className="luxury-size-preview-image">
                                {images[0]?.url && (
                                    <img
                                        src={images[0].url}
                                        alt={product.name}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                )}
                            </div>

                            <div className="luxury-size-preview-content">
                                <span>
                                    {product.category?.name || "Collection"}
                                </span>

                                <h4>{product.name}</h4>

                                <strong>
                                    ₹{finalPrice.toFixed(0)}
                                </strong>
                            </div>
                        </div>

                        {hasColors && (
                            <div className="luxury-color-selection">
                                <div className="luxury-size-selection-header">
                                    <div>
                                        <strong>Select Color</strong>
                                        <span>Required</span>
                                    </div>

                                    {selectedColor && (
                                        <small>
                                            Selected: {selectedColor}
                                        </small>
                                    )}
                                </div>

                                <div className="luxury-size-options">
                                    {productColors.map((color) => (
                                        <button
                                            key={color.name}
                                            type="button"
                                            disabled={addingToCart}
                                            className={`luxury-size-option ${
                                                selectedColor === color.name
                                                    ? "selected"
                                                    : ""
                                            }`}
                                            onClick={() =>
                                                setSelectedColor(color.name)
                                            }
                                        >
                                            <span
                                                style={{
                                                    display: "inline-block",
                                                    width: "14px",
                                                    height: "14px",
                                                    borderRadius: "50%",
                                                    backgroundColor: color.hex,
                                                    border: "1px solid #ccc",
                                                    marginRight: "8px",
                                                    verticalAlign: "middle",
                                                }}
                                            />

                                            {color.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {hasSizes && (
                            <>
                                <div className="luxury-size-selection-header">
                                    <div>
                                        <strong>Select Size</strong>
                                        <span>Required</span>
                                    </div>

                                    {selectedSize && (
                                        <small>
                                            Selected: {selectedSize}
                                        </small>
                                    )}
                                </div>

                                <div className="luxury-size-options">
                                    {productSizes.map((item, index) => {
                                        const size = item.size;
                                        const stock = Number(item.stock || 0);
                                        const available = stock > 0;

                                        const selected =
                                            String(selectedSize) ===
                                            String(size);

                                        return (
                                            <button
                                                key={`${size}-${index}`}
                                                type="button"
                                                disabled={
                                                    !available || addingToCart
                                                }
                                                className={`
                                                    luxury-size-option
                                                    ${selected ? "selected" : ""}
                                                    ${!available ? "unavailable" : ""}
                                                `}
                                                onClick={() => {
                                                    if (available) {
                                                        setSelectedSize(size);
                                                    }
                                                }}
                                            >
                                                <span>{size}</span>

                                                {!available && (
                                                    <small>Sold Out</small>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                                {selectedSize && (
                                    <div className="luxury-selected-size">
                                        <span>Selected Size</span>
                                        <strong>{selectedSize}</strong>
                                    </div>
                                )}
                            </>
                        )}

                        <button
                            type="button"
                            className="luxury-size-add"
                            disabled={
                                (hasSizes && !selectedSize) ||
                                (hasColors && !selectedColor) ||
                                addingToCart
                            }
                            onClick={handleSizeAddToCart}
                        >
                            <FaShoppingBag />

                            <span>
                                {addingToCart
                                    ? "Adding..."
                                    : hasSizes && !selectedSize
                                        ? "Select a Size"
                                        : hasColors && !selectedColor
                                            ? "Select a Color"
                                            : "Add to Cart"}
                            </span>
                        </button>

                        <button
                            type="button"
                            className="luxury-size-continue"
                            onClick={closeSizeModal}
                            disabled={addingToCart}
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
