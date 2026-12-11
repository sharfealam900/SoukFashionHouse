
import React, { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import SEO from "../Components/SEO";
import { getProducts } from "../features/product/productApi";
import { getCategories } from "../admin/services/adminApi";
import useQueryParams from "../hooks/useQueryParams";

export default function CategoryProducts() {
    const { categorySlug } = useParams();

    const {
        searchParams,
        updateParams,
    } = useQueryParams();

    const search = searchParams.get("search") || "";
    const sort = searchParams.get("sort") || "featured";

    const parsedPage = Number.parseInt(searchParams.get("page") || "1", 10);
    const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

    const [categoryInfo, setCategoryInfo] = useState(null);
    const [categoryId, setCategoryId] = useState("");
    const [categoryLoading, setCategoryLoading] = useState(true);

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [showFilters, setShowFilters] = useState(false);

    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [hasNextPage, setHasNextPage] = useState(false);
    const [hasPreviousPage, setHasPreviousPage] = useState(false);

    const limit = 20;

    const updateCategoryParams = (updates, replace = false) => {
        const normalizedUpdates = { ...updates };

        if (normalizedUpdates.sort === "featured") {
            normalizedUpdates.sort = null;
        }

        if (Number(normalizedUpdates.page) === 1) {
            normalizedUpdates.page = null;
        }

        updateParams(normalizedUpdates, { replace });
    };

    useEffect(() => {
        let active = true;

        const fetchCategory = async () => {
            try {
                setCategoryLoading(true);
                setLoading(true);
                setError("");
                setCategoryId("");
                setCategoryInfo(null);

                const { data } = await getCategories();

                const categories = data?.categories || [];

                const matchedCategory = categories.find(
                    (item) =>
                        item.slug?.toLowerCase() ===
                        categorySlug?.toLowerCase()
                );

                if (!active) return;

                if (!matchedCategory) {
                    setError("Category not found.");
                    setLoading(false);
                    return;
                }

                setCategoryInfo(matchedCategory);
                setCategoryId(matchedCategory._id);
            } catch (err) {
                console.error("Category Fetch Error:", err);

                if (active) {
                    setError(
                        err?.response?.data?.message ||
                        "Unable to load category."
                    );

                    setLoading(false);
                }
            } finally {
                if (active) {
                    setCategoryLoading(false);
                }
            }
        };

        fetchCategory();

        return () => {
            active = false;
        };
    }, [categorySlug]);

    const fetchProducts = useCallback(async () => {
        if (!categoryId) return;

        try {
            setLoading(true);
            setError("");

            const { data } = await getProducts({
                page,
                limit,
                search: search.trim(),
                category: categoryId,
                sort,
            });

            setProducts(data?.products || []);
            setTotal(data?.pagination?.total || 0);
            setTotalPages(data?.pagination?.totalPages || 1);
            setHasNextPage(Boolean(data?.pagination?.hasNextPage));
            setHasPreviousPage(Boolean(data?.pagination?.hasPreviousPage));
        } catch (err) {
            console.error("Category Products Error:", err);

            setError(
                err?.response?.data?.message ||
                "Unable to load products."
            );

            setProducts([]);
        } finally {
            setLoading(false);
        }
    }, [categoryId, page, search, sort]);

    useEffect(() => {
        if (!categoryId) return;

        const timer = setTimeout(() => {
            fetchProducts();
        }, 300);

        return () => clearTimeout(timer);
    }, [categoryId, page, search, sort, fetchProducts]);

    const handleSearchChange = (value) => {
        updateCategoryParams(
            {
                search: value,
                page: 1,
            },
            true
        );
    };

    const handleSortChange = (value) => {
        updateCategoryParams({
            sort: value,
            page: 1,
        });
    };

    const handlePageChange = (value) => {
        updateCategoryParams({
            page: value,
        });
    };

    const clearFilters = () => {
        updateCategoryParams({
            search: "",
            sort: "featured",
            page: 1,
        });
    };

    const getProductPrice = (product) => {
        const price = Number(product?.price || 0);
        const discount = Number(product?.discount || 0);

        if (discount <= 0) return price;

        return price - (price * discount) / 100;
    };

    const getProductImage = (product) => {
        if (!product?.images?.length) {
            return "/logo.jpg";
        }

        const firstImage = product.images[0];

        if (typeof firstImage === "string") {
            return firstImage;
        }

        return (
            firstImage?.url ||
            firstImage?.secure_url ||
            "/logo.jpg"
        );
    };

    const hasActiveFilters =
        search.trim() !== "" || sort !== "featured";

    return (
        <>
            <SEO
                title={`${categoryInfo?.name || "Collection"} | Souk Fashion House`}
                description={`Explore ${categoryInfo?.name || "our fashion collection"} at Souk Fashion House. Discover elegant styles and timeless designs.`}
                keywords={`${categoryInfo?.name || "fashion"}, Souk Fashion House, women's fashion, ethnic wear`}
                url={`/category/${categorySlug}`}
            />

            <Navbar />

            <main className="shop-page">
                <section className="shop-hero">
                    <div className="shop-hero-content">
                        <span className="shop-eyebrow">
                            SOUK COLLECTION
                        </span>

                        <h1>
                            Discover Our
                            <span>
                                {" "}
                                {categoryInfo?.name || "Collection"}
                            </span>
                        </h1>

                        <p>
                            Explore our curated collection of
                            elegant designs, timeless fabrics
                            and refined craftsmanship.
                        </p>
                    </div>
                </section>

                <section className="shop-container">
                    <div className="shop-topbar">
                        <div>
                            <span className="shop-result-label">
                                OUR COLLECTION
                            </span>

                            <h2>
                                {categoryInfo?.name || "Collection"}
                            </h2>

                            {!loading && !categoryLoading && (
                                <p>
                                    {total}{" "}
                                    {total === 1 ? "product" : "products"}
                                </p>
                            )}
                        </div>

                        <button
                            type="button"
                            className="shop-filter-toggle"
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <SlidersHorizontal size={18} />
                            <span>Filters</span>
                        </button>
                    </div>

                    <div
                        className={`shop-filters ${
                            showFilters ? "shop-filters-open" : ""
                        }`}
                    >
                        <div className="shop-search">
                            <Search size={18} />

                            <input
                                type="search"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) =>
                                    handleSearchChange(e.target.value)
                                }
                            />

                            {search && (
                                <button
                                    type="button"
                                    onClick={() => handleSearchChange("")}
                                    aria-label="Clear search"
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>

                        <div className="shop-sort">
                            <select
                                value={sort}
                                onChange={(e) =>
                                    handleSortChange(e.target.value)
                                }
                            >
                                <option value="featured">Featured</option>
                                <option value="newest">Newest</option>
                                <option value="price-low">
                                    Price: Low to High
                                </option>
                                <option value="price-high">
                                    Price: High to Low
                                </option>
                            </select>
                        </div>

                        {hasActiveFilters && (
                            <button
                                type="button"
                                className="shop-clear-filter"
                                onClick={clearFilters}
                            >
                                Clear All
                            </button>
                        )}
                    </div>

                    {error && (
                        <div className="shop-error">
                            <p>{error}</p>

                            <button
                                type="button"
                                onClick={() => {
                                    if (!categoryId) {
                                        window.location.reload();
                                    } else {
                                        fetchProducts();
                                    }
                                }}
                            >
                                Try Again
                            </button>
                        </div>
                    )}

                    {(loading || categoryLoading) && !error && (
                        <div className="shop-product-grid">
                            {Array.from({ length: 8 }).map((_, index) => (
                                <div
                                    className="shop-skeleton-card"
                                    key={index}
                                >
                                    <div className="shop-skeleton-image" />
                                    <div className="shop-skeleton-line" />
                                    <div className="shop-skeleton-small" />
                                    <div className="shop-skeleton-price" />
                                </div>
                            ))}
                        </div>
                    )}

                    {!loading &&
                        !categoryLoading &&
                        !error &&
                        products.length > 0 && (
                            <div className="shop-product-grid">
                                {products.map((product) => {
                                    const finalPrice =
                                        getProductPrice(product);

                                    const originalPrice =
                                        Number(product?.price || 0);

                                    const discount =
                                        Number(product?.discount || 0);

                                    return (
                                        <Link
                                            key={product._id}
                                            to={`/products/${product.slug}`}
                                            className="shop-product-card"
                                        >
                                            <div className="shop-product-image">
                                                <img
                                                    src={getProductImage(product)}
                                                    alt={
                                                        product?.name ||
                                                        "Fashion product"
                                                    }
                                                    loading="lazy"
                                                    decoding="async"
                                                />

                                                {discount > 0 && (
                                                    <span className="shop-discount-badge">
                                                        -{discount}%
                                                    </span>
                                                )}

                                                {product?.stock <= 0 && (
                                                    <span className="shop-stock-badge">
                                                        OUT OF STOCK
                                                    </span>
                                                )}
                                            </div>

                                            <div className="shop-product-info">
                                                <span className="shop-product-category">
                                                    {product?.category?.name}
                                                </span>

                                                <h3>{product?.name}</h3>

                                                <div className="shop-product-price">
                                                    <strong>
                                                        ₹
                                                        {finalPrice.toLocaleString(
                                                            "en-IN"
                                                        )}
                                                    </strong>

                                                    {discount > 0 && (
                                                        <span>
                                                            ₹
                                                            {originalPrice.toLocaleString(
                                                                "en-IN"
                                                            )}
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="shop-product-view">
                                                    <span>View Product</span>
                                                    <span>→</span>
                                                </div>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        )}

                    {!loading &&
                        !categoryLoading &&
                        !error &&
                        products.length === 0 && (
                            <div className="shop-empty">
                                <div className="shop-empty-icon">
                                    <Search size={28} />
                                </div>

                                <h3>No products found</h3>

                                <p>
                                    There are currently no products in this
                                    collection matching your search.
                                </p>

                                <button
                                    type="button"
                                    onClick={clearFilters}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}

                    {!loading &&
                        !categoryLoading &&
                        !error &&
                        totalPages > 1 && (
                            <div className="shop-pagination">
                                <button
                                    type="button"
                                    disabled={!hasPreviousPage}
                                    onClick={() =>
                                        handlePageChange(Math.max(page - 1, 1))
                                    }
                                >
                                    Previous
                                </button>

                                <span>
                                    Page {page} of {totalPages}
                                </span>

                                <button
                                    type="button"
                                    disabled={!hasNextPage}
                                    onClick={() =>
                                        handlePageChange(
                                            Math.min(page + 1, totalPages)
                                        )
                                    }
                                >
                                    Next
                                </button>
                            </div>
                        )}
                </section>
            </main>

            <Footer />
        </>
    );
}
