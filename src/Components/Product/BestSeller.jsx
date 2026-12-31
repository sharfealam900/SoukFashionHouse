
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import { getHomeSections } from "../../features/product/productApi";
import ProductCard from "./ProductCard";

import "swiper/css";
import "swiper/css/navigation";

import {
    ArrowUpRight,
    Leaf,
    LockKeyhole,
    Star,
} from "lucide-react";

export default function BestSeller() {
    const [products, setProducts] = useState([]);

    const prevRef = useRef(null);
    const nextRef = useRef(null);

    useEffect(() => {
        let mounted = true;

        const loadProducts = async () => {
            try {
                const { data } = await getHomeSections();

                if (mounted) {
                    setProducts(data?.bestSellers || []);
                }
            } catch (error) {
                if (mounted) {
                    setProducts([]);
                }

                console.error(
                    "Best Seller Error:",
                    error.response?.data || error.message
                );
            }
        };

        loadProducts();

        return () => {
            mounted = false;
        };
    }, []);

    return (
        <section className="best-seller-section">

            <style>{`
                .best-seller-slider {
                    position: relative;
                    overflow: hidden;
                    padding: 12px 0 22px;
                }

                .best-seller-swiper {
                    width: 100%;
                    overflow: visible;
                    padding: 8px 0 16px;
                }

                .best-seller-swiper .swiper-wrapper {
                    align-items: stretch;
                    transition-timing-function: cubic-bezier(.22, .61, .36, 1);
                }

                .best-seller-swiper .swiper-slide {
                    height: auto;
                    opacity: 1 !important;
                    filter: none !important;
                    transform: scale(.96);
                    transform-origin: center center;
                    transition:
                        transform 550ms cubic-bezier(.22, .61, .36, 1);
                    will-change: transform;
                }

                .best-seller-swiper .swiper-slide-active {
                    transform: scale(1.035);
                    opacity: 1 !important;
                    z-index: 2;
                }

                .best-seller-swiper .swiper-slide > * {
                    height: 100%;
                }

                .best-seller-swiper .new-arrival-product {
                    width: 100%;
                    height: 100%;
                    opacity: 1;
                    filter: none;
                }

                .best-seller-swiper .new-arrival-product img {
                    opacity: 1 !important;
                    filter: none !important;
                }

                @media (max-width: 767px) {
                    .best-seller-slider {
                        margin: 0 -4px;
                        padding: 14px 0 24px;
                    }

                    .best-seller-swiper {
                        overflow: visible;
                        padding: 10px 0 18px;
                    }

                    .best-seller-swiper .swiper-slide {
                        transform: scale(.91);
                        opacity: 1 !important;
                    }

                    .best-seller-swiper .swiper-slide-active {
                        transform: scale(1.035);
                        opacity: 1 !important;
                    }

                    .best-seller-swiper .swiper-slide-prev,
                    .best-seller-swiper .swiper-slide-next {
                        transform: scale(.94);
                        opacity: 1 !important;
                    }

                    .best-seller-slider .best-seller-arrow {
                        display: none !important;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .best-seller-swiper .swiper-slide {
                        transition: none;
                    }
                }
            `}</style>

            <div className="container best-seller-container">

                <div className="best-seller-intro">

                    <div className="best-seller-heading">

                        <span className="best-seller-eyebrow">
                            THE MOST LOVED
                        </span>

                        <h2>
                            Best Sellers
                        </h2>

                        <div className="best-seller-heading-line" />

                    </div>

                    <div className="best-seller-description">

                        <p>
                            Discover the pieces our customers return
                            to again and again — timeless silhouettes
                            designed for effortless everyday elegance.
                        </p>

                        <Link
                            to="/shop"
                            className="best-seller-link"
                        >
                            <span>View Collection</span>

                            <span className="best-seller-link-arrow">
                                <ArrowUpRight size={16} />
                            </span>
                        </Link>

                    </div>

                </div>

                <div className="best-seller-benefits">

                    <div className="best-seller-benefit">

                        <div className="best-seller-benefit-icon">
                            <Star size={17} />
                        </div>

                        <div>
                            <strong>Top Rated</strong>
                            <span>Loved by our customers</span>
                        </div>

                    </div>

                    <div className="best-seller-benefit-divider" />

                    <div className="best-seller-benefit">

                        <div className="best-seller-benefit-icon">
                            <Leaf size={17} />
                        </div>

                        <div>
                            <strong>Premium Quality</strong>
                            <span>Thoughtfully selected materials</span>
                        </div>

                    </div>

                    <div className="best-seller-benefit-divider" />

                    <div className="best-seller-benefit">

                        <div className="best-seller-benefit-icon">
                            <LockKeyhole size={17} />
                        </div>

                        <div>
                            <strong>Secure Shopping</strong>
                            <span>Safe & protected checkout</span>
                        </div>

                    </div>

                </div>

                {products.length > 0 && (
                    <div className="best-seller-products">

                        <div className="best-seller-slider">

                            <button
                                ref={prevRef}
                                type="button"
                                className="best-seller-arrow best-seller-prev"
                                aria-label="Previous products"
                            >
                                <span>←</span>
                            </button>

                            <Swiper
                                modules={[Navigation]}
                                className="best-seller-swiper"
                                speed={700}
                                slidesPerGroup={1}
                                loop={products.length > 5}
                                centeredSlides={true}
                                grabCursor={true}
                                watchSlidesProgress={true}
                                threshold={5}
                                touchRatio={1}
                                resistanceRatio={0.85}
                                longSwipesRatio={0.25}
                                navigation={{
                                    prevEl: prevRef.current,
                                    nextEl: nextRef.current,
                                }}
                                onSwiper={(swiper) => {
                                    requestAnimationFrame(() => {
                                        if (
                                            swiper.destroyed ||
                                            !swiper.navigation ||
                                            !prevRef.current ||
                                            !nextRef.current
                                        ) {
                                            return;
                                        }

                                        swiper.params.navigation.prevEl =
                                            prevRef.current;

                                        swiper.params.navigation.nextEl =
                                            nextRef.current;

                                        swiper.navigation.destroy();
                                        swiper.navigation.init();
                                        swiper.navigation.update();
                                    });
                                }}
                                breakpoints={{
                                    0: {
                                        slidesPerView: 1.22,
                                        spaceBetween: 10,
                                        centeredSlides: true,
                                    },
                                    360: {
                                        slidesPerView: 1.32,
                                        spaceBetween: 12,
                                        centeredSlides: true,
                                    },
                                    390: {
                                        slidesPerView: 1.38,
                                        spaceBetween: 13,
                                        centeredSlides: true,
                                    },
                                    430: {
                                        slidesPerView: 1.48,
                                        spaceBetween: 14,
                                        centeredSlides: true,
                                    },
                                    480: {
                                        slidesPerView: 1.65,
                                        spaceBetween: 16,
                                        centeredSlides: true,
                                    },
                                    576: {
                                        slidesPerView: 2.1,
                                        spaceBetween: 17,
                                        centeredSlides: false,
                                    },
                                    768: {
                                        slidesPerView: 3,
                                        spaceBetween: 20,
                                        centeredSlides: false,
                                    },
                                    992: {
                                        slidesPerView: 4,
                                        spaceBetween: 22,
                                        centeredSlides: false,
                                    },
                                    1200: {
                                        slidesPerView: 4,
                                        spaceBetween: 24,
                                        centeredSlides: false,
                                    },
                                    1600: {
                                        slidesPerView: 5,
                                        spaceBetween: 24,
                                        centeredSlides: false,
                                    },
                                }}
                            >

                                {products.map((product, index) => (
                                    <SwiperSlide key={product._id}>

                                        <div className="new-arrival-product">

                                            <span className="new-arrival-number">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <ProductCard
                                                product={product}
                                                showWishlistButton={true}
                                                mobileAnimationDuration={5400}
                                            />

                                        </div>

                                    </SwiperSlide>
                                ))}

                            </Swiper>

                            <button
                                ref={nextRef}
                                type="button"
                                className="best-seller-arrow best-seller-next"
                                aria-label="Next products"
                            >
                                <span>→</span>
                            </button>

                        </div>

                        <div className="best-seller-footer">

                            <span className="best-seller-footer-line" />

                            <span>
                                CURATED WITH INTENTION
                            </span>

                            <span className="best-seller-footer-line" />

                        </div>

                    </div>
                )}

            </div>

        </section>
    );
}
