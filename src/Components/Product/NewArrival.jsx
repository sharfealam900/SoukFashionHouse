
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { getHomeSections } from "../../features/product/productApi";
import ProductCard from "./ProductCard";
import "swiper/css";
import "swiper/css/navigation";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function NewArrival() {
    const [products, setProducts] = useState([]);
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    useEffect(() => {
        let mounted = true;

        const loadProducts = async () => {
            try {
                const { data } = await getHomeSections();
                if (mounted) setProducts(data?.newArrivals || []);
            } catch (error) {
                if (mounted) setProducts([]);
                console.error("New Arrival Error:", error.response?.data || error.message);
            }
        };

        loadProducts();

        return () => {
            mounted = false;
        };
    }, []);

    return (
        <section className="new-arrival-section">
            <style>{`
                .new-arrival-slider {
                    position: relative;
                    overflow: hidden;
                    padding: 12px 0 22px;
                }

                .new-arrival-swiper {
                    width: 100%;
                    overflow: visible;
                    padding: 8px 0 16px;
                }

                .new-arrival-swiper .swiper-wrapper {
                    align-items: stretch;
                    transition-timing-function: cubic-bezier(.22, .61, .36, 1);
                }

                .new-arrival-swiper .swiper-slide {
                    height: auto;
                    transform: scale(.96);
                    opacity: .88;
                    transition:
                        transform 550ms cubic-bezier(.22, .61, .36, 1),
                        opacity 450ms ease;
                    transform-origin: center center;
                    will-change: transform;
                }

                .new-arrival-swiper .swiper-slide-active {
                    transform: scale(1.035);
                    opacity: 1;
                    z-index: 2;
                }

                .new-arrival-swiper .swiper-slide > * {
                    height: 100%;
                }

                @media (max-width: 767px) {
                    .new-arrival-slider {
                        margin: 0 -4px;
                        padding: 14px 0 24px;
                    }

                    .new-arrival-swiper {
                        overflow: visible;
                        padding: 10px 0 18px;
                    }

                    .new-arrival-swiper .swiper-slide {
                        transform: scale(.91);
                        opacity: .72;
                    }

                    .new-arrival-swiper .swiper-slide-active {
                        transform: scale(1.035);
                        opacity: 1;
                    }

                    .new-arrival-swiper .swiper-slide-prev,
                    .new-arrival-swiper .swiper-slide-next {
                        opacity: .82;
                        transform: scale(.94);
                    }

                    .new-arrival-slider .new-arrival-arrow {
                        display: none !important;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .new-arrival-swiper .swiper-slide {
                        transition: none;
                    }
                }
            `}</style>

            <div className="container new-arrival-container">
                <div className="new-arrival-topline">
                    <span>THE LATEST EDIT</span>
                    <div className="new-arrival-topline-center">
                        <span />
                        NEW SEASON
                        <span />
                    </div>
                    <span>2026 COLLECTION</span>
                </div>

                <div className="new-arrival-header">
                    <div className="new-arrival-heading">
                        <span className="new-arrival-eyebrow">JUST DROPPED</span>
                        <h2>
                            New
                            <em> Arrivals</em>
                        </h2>
                        <div className="new-arrival-title-line">
                            <span />
                            <span />
                        </div>
                    </div>

                    <div className="new-arrival-copy">
                        <p>
                            Discover the latest pieces added to our
                            collection — refined silhouettes, considered
                            fabrics and effortless style for the season ahead.
                        </p>

                        <Link to="/shop" className="new-arrival-explore">
                            <span>EXPLORE NEW</span>
                            <span className="new-arrival-explore-icon">
                                <ArrowUpRight size={17} />
                            </span>
                        </Link>
                    </div>
                </div>

                <div className="new-arrival-note">
                    <div className="new-arrival-note-icon">
                        <Sparkles size={16} />
                    </div>
                    <div>
                        <strong>FRESH FROM THE HOUSE</strong>
                        <span>
                            Newly selected pieces, carefully curated for you.
                        </span>
                    </div>
                </div>

                {products.length > 0 && (
                    <div className="new-arrival-products">
                        <div className="new-arrival-slider">
                            <button
                                ref={prevRef}
                                type="button"
                                className="new-arrival-arrow new-arrival-prev"
                                aria-label="Previous products"
                            >
                                <span>←</span>
                            </button>

                            <Swiper
                                modules={[Navigation]}
                                className="new-arrival-swiper"
                                speed={700}
                                grabCursor={true}
                                slidesPerGroup={1}
                                loop={products.length > 2}
                                centeredSlides={true}
                                watchSlidesProgress={true}
                                threshold={5}
                                touchRatio={1}
                                resistanceRatio={0.85}
                                longSwipesRatio={0.25}
                                navigation={{
                                    prevEl: prevRef.current,
                                    nextEl: nextRef.current,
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
                                onSwiper={(swiper) => {
                                    const updateNavigation = () => {
                                        if (swiper.destroyed || !prevRef.current || !nextRef.current) return;

                                        swiper.params.navigation.prevEl = prevRef.current;
                                        swiper.params.navigation.nextEl = nextRef.current;
                                        swiper.navigation.destroy();
                                        swiper.navigation.init();
                                        swiper.navigation.update();
                                    };

                                    requestAnimationFrame(updateNavigation);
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
                                            />
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            <button
                                ref={nextRef}
                                type="button"
                                className="new-arrival-arrow new-arrival-next"
                                aria-label="Next products"
                            >
                                <span>→</span>
                            </button>
                        </div>

                        <div className="new-arrival-footer">
                            <div />
                            <span>NEW SEASON · NEW PERSPECTIVE</span>
                            <div />
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
