
import {
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";

import {
    FaShoppingBag,
    FaHeart,
    FaStar,
} from "react-icons/fa";

// 3D Add to Cart animation
import { animateProductToCart } from "../../utils/animateProductToCart";

// Product selection modal
import ProductQuickAddModal from "./ProductQuickAddModal";

// Cart API and Redux
import {
    addToCart,
    getCart,
} from "../../features/cart/cartApi";

import { setCart } from "../../features/cart/cartSlice";

// Wishlist API and Redux
import {
    addToWishlist,
    removeWishlistItem,
    getWishlist,
} from "../../features/wishlist/wishlistApi";

import { setWishlist } from "../../features/wishlist/wishlistSlice";


export default function ProductCard({
    product,
    mobileAnimationDuration = 1550,
}) {

    const dispatch = useDispatch();

    // Reference to the actual product card.
    const productCardRef = useRef(null);

    const { isAuthenticated } = useSelector(
        (state) => state.auth
    );

    const { wishlist = [] } = useSelector(
        (state) => state.wishlist
    );


    // ==========================================
    // PRODUCT IMAGES
    // ==========================================

    const images = useMemo(() => {

        if (!Array.isArray(product?.images)) {
            return [];
        }

        return product.images.filter(
            (image) => image?.url
        );

    }, [product?.images]);


    // ==========================================
    // PRODUCT SIZES
    // ==========================================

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
                console.error(
                    "Invalid product sizes:",
                    error
                );

                sizes = [];
            }
        }

        if (!Array.isArray(sizes)) {
            return [];
        }

        return sizes
            .map((item) => {

                if (
                    !item ||
                    typeof item !== "object"
                ) {
                    return null;
                }

                return {
                    size: item.size,
                    stock: Number(item.stock || 0),
                };

            })
            .filter(
                (item) =>
                    item && item.size !== undefined
            );

    }, [product?.sizes]);


    // ==========================================
    // PRODUCT COLOURS
    // ==========================================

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

    }, [
        product?.colorVariants,
        product?.colors,
    ]);


    // ==========================================
    // SIZE AND STOCK CHECKS
    // ==========================================

    const hasSizes = productSizes.length > 0;

    const hasColors = productColors.length > 0;

    const hasAvailableSize = productSizes.some(
        (item) => Number(item.stock) > 0
    );

    const isOutOfStock = hasSizes
        ? !hasAvailableSize
        : Number(product?.stock || 0) <= 0;


    // ==========================================
    // WISHLIST CHECK
    // ==========================================

    const isWishlisted = wishlist.some(
        (item) =>
            item?._id?.toString() ===
            product?._id?.toString()
    );


    // ==========================================
    // PRODUCT PRICING
    // ==========================================

    const discount = Number(
        product?.discount || 0
    );

    const originalPrice = Number(
        product?.price || 0
    );

    const finalPrice =
        originalPrice -
        (originalPrice * discount) / 100;


    // ==========================================
    // COMPONENT STATES
    // ==========================================

    const [currentImage, setCurrentImage] =
        useState(0);

    const [isHovering, setIsHovering] =
        useState(false);

    const [showSizeModal, setShowSizeModal] =
        useState(false);

    const [selectedSize, setSelectedSize] =
        useState(null);

    const [selectedColor, setSelectedColor] =
        useState("");

    const [addingToCart, setAddingToCart] =
        useState(false);


    // ==========================================
    // IMAGE SLIDER RESET
    // ==========================================

    useEffect(() => {

        if (currentImage >= images.length) {
            setCurrentImage(0);
        }

    }, [
        currentImage,
        images.length,
    ]);


    // ==========================================
    // AUTOMATIC IMAGE SLIDER ON HOVER
    // ==========================================

    useEffect(() => {

        if (
            !isHovering ||
            images.length <= 1
        ) {
            return undefined;
        }

        const preloadNextImage = () => {

            const nextIndex =
                (currentImage + 1) % images.length;

            const nextUrl =
                images[nextIndex]?.url;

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
                previous >= images.length - 1
                    ? 0
                    : previous + 1
            );

        }, 1500);

        return () => clearInterval(interval);

    }, [
        isHovering,
        currentImage,
        images,
    ]);


    // ==========================================
    // HOVER HANDLERS
    // ==========================================

    const handleMouseEnter = () => {

        if (images.length > 1) {
            setIsHovering(true);
        }

    };

    const handleMouseLeave = () => {

        setIsHovering(false);

        setCurrentImage(0);

    };


    // ==========================================
    // GET SELECTED PRODUCT IMAGE FOR ANIMATION
    // ==========================================

    const getAnimationImage = (colorName = "") => {

        if (
            colorName &&
            Array.isArray(product?.colorVariants)
        ) {

            const selectedVariant =
                product.colorVariants.find(
                    (variant) =>
                        String(variant?.name || "")
                            .trim()
                            .toLowerCase() ===
                        String(colorName)
                            .trim()
                            .toLowerCase()
                );

            const variantImage =
                selectedVariant?.images?.find(
                    (image) => image?.url
                )?.url;

            if (variantImage) {
                return variantImage;
            }
        }

        return (
            images[currentImage]?.url ||
            images[0]?.url ||
            product?.image ||
            ""
        );
    };


    // ==========================================
    // 3D CART ANIMATION TRIGGER
    // ==========================================

    const playCartAnimation = (colorName = "") => {

        try {

            const sourceElement =
                productCardRef.current?.querySelector(
                    ".luxury-image-viewport"
                ) ||
                productCardRef.current?.querySelector(
                    ".luxury-product-image"
                );

            animateProductToCart({
                imageUrl: getAnimationImage(colorName),
                sourceElement,
                mobileDuration: mobileAnimationDuration,
            });

        } catch (error) {

            console.warn(
                "Product animation error:",
                error
            );

        }
    };


    // ==========================================
    // CLOSE SIZE MODAL
    // ==========================================

    const closeSizeModal = () => {

        if (addingToCart) {
            return;
        }

        setShowSizeModal(false);

        setSelectedSize(null);

        setSelectedColor("");

    };


    // ==========================================
    // DIRECT ADD TO CART
    // PRODUCTS WITHOUT SIZE / COLOUR OPTIONS
    // ==========================================

    const handleAddToCart = async (e) => {

        e.preventDefault();
        e.stopPropagation();

        if (addingToCart) return;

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

            // Add product first.
            await addToCart(
                product._id,
                1,
                null,
                null
            );

            // Start animation immediately after successful addition.
            playCartAnimation();

            // Refresh cart without delaying the animation.
            const { data } = await getCart();

            dispatch(setCart(data.cart));

            toast.success("Product added to cart");

        } catch (error) {

            console.error(
                "Add to cart error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to add product"
            );

        } finally {

            setAddingToCart(false);

        }
    };


    // ==========================================
    // ADD TO CART AFTER SIZE / COLOUR SELECTION
    // ==========================================

    const handleSizeAddToCart = async () => {

        if (addingToCart) return;

        const validSize =
            selectedSize !== null &&
            selectedSize !== undefined &&
            selectedSize !== "";

        if (hasSizes && !validSize) {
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

            // Start animation immediately.
            playCartAnimation(
                hasColors ? selectedColor : ""
            );

            // Refresh cart after successful addition.
            const { data } = await getCart();

            dispatch(setCart(data.cart));

            setShowSizeModal(false);
            setSelectedSize(null);
            setSelectedColor("");

            toast.success("Product added to cart");

        } catch (error) {

            console.error(
                "Cart error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to add product"
            );

        } finally {

            setAddingToCart(false);

        }
    };


    // ==========================================
    // WISHLIST HANDLER
    // ==========================================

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

                toast.success(
                    "Removed from wishlist"
                );

            } else {

                await addToWishlist(product._id);

                toast.success(
                    "Added to wishlist"
                );

            }

            const { data } = await getWishlist();

            dispatch(
                setWishlist(
                    data.wishlist?.products || []
                )
            );

        } catch (error) {

            console.error(
                "Wishlist update error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Wishlist update failed"
            );

        }

    };


    // ==========================================
    // IMAGE SLIDER POSITION
    // ==========================================

    const sliderPosition =
        currentImage * 100;


    // ==========================================
    // RENDER
    // ==========================================

    return (
        <>

            {/* PRODUCT CARD */}

            <Link
                ref={productCardRef}
                to={`/products/${product.slug}`}
                className="luxury-product-card"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >

                {/* PRODUCT IMAGE */}

                <div className="luxury-product-image">

                    <span className="luxury-product-index">
                        {String(
                            product?.position ||
                            currentImage + 1
                        ).padStart(2, "0")}
                    </span>

                    {/* DISCOUNT */}

                    {discount > 0 && (
                        <span className="luxury-discount">
                            -{discount}%
                        </span>
                    )}

                    {/* FEATURED */}

                    {product.featured && (
                        <span className="luxury-featured">
                            BESTSELLER
                        </span>
                    )}

                    {/* WISHLIST */}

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

                    {/* PRODUCT IMAGES */}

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
                                                index === 0
                                                    ? "eager"
                                                    : "lazy"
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

                    {/* SOLD OUT OVERLAY */}

                    {isOutOfStock && (
                        <div className="luxury-stock-overlay">
                            <span>SOLD OUT</span>
                        </div>
                    )}

                    {/* IMAGE INDICATORS */}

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
                                        currentImage === index
                                            ? "active"
                                            : ""
                                    }
                                />

                            ))}

                        </div>

                    )}

                </div>


                {/* PRODUCT INFORMATION */}

                <div className="luxury-product-content">

                    {/* RATING */}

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
                                ? Number(
                                    product.averageRating
                                ).toFixed(1)
                                : "4.8"}
                        </span>

                    </div>


                    {/* CATEGORY */}

                    <span className="luxury-category">
                        {product.category?.name || "Collection"}
                    </span>


                    {/* NAME */}

                    <h3 className="luxury-product-name">
                        {product.name}
                    </h3>


                    {/* PRICING */}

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


                    {/* STOCK AND ADD TO CART */}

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
                            disabled={
                                isOutOfStock ||
                                addingToCart
                            }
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


            {/* QUICK ADD MODAL */}

            {showSizeModal && (

                <ProductQuickAddModal
                    product={product}
                    images={images}
                    productSizes={productSizes}
                    productColors={productColors}
                    hasSizes={hasSizes}
                    hasColors={hasColors}
                    finalPrice={finalPrice}
                    originalPrice={originalPrice}
                    discount={discount}
                    selectedSize={selectedSize}
                    selectedColor={selectedColor}
                    setSelectedSize={setSelectedSize}
                    setSelectedColor={setSelectedColor}
                    addingToCart={addingToCart}
                    onClose={closeSizeModal}
                    onAddToCart={handleSizeAddToCart}
                />

            )}

        </>
    );
}
