
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import SEO from "../Components/SEO";

import {
    getMyOrders,
    getMyReturnRequests,
    submitReturnRequest,
} from "../features/order/orderApi";

import "./Orders.css";

const RETURN_REASONS = [
    "Different from images or description",
    "Damaged or defective product",
    "Wrong product received",
    "Wrong size or fitting issue",
    "Product quality not as expected",
    "Colour or design differs",
    "Product does not suit me",
    "Incomplete order received",
    "Other",
];

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [returnRequests, setReturnRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedItem, setSelectedItem] = useState(null);
    const [reason, setReason] = useState("");
    const [description, setDescription] = useState("");
    const [images, setImages] = useState([]);
    const [conditionConfirmed, setConditionConfirmed] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const [ordersResponse, returnsResponse] = await Promise.all([
                getMyOrders(),
                getMyReturnRequests(),
            ]);

            const receivedOrders = Array.isArray(ordersResponse.data?.orders)
                ? ordersResponse.data.orders
                : [];

            const uniqueOrders = Array.from(
                new Map(
                    receivedOrders.map((order) => [
                        String(order._id),
                        order,
                    ])
                ).values()
            );

            setOrders(uniqueOrders);

            setReturnRequests(
                Array.isArray(returnsResponse.data?.requests)
                    ? returnsResponse.data.requests
                    : []
            );
        } catch (error) {
            console.error(
                "Failed to fetch orders:",
                error.response?.data || error.message
            );

            setOrders([]);
            setReturnRequests([]);
        } finally {
            setLoading(false);
        }
    };

    const getStatusClass = (status) => {
        switch (status?.toLowerCase()) {
            case "delivered":
                return "order-status delivered";

            case "cancelled":
            case "canceled":
                return "order-status cancelled";

            case "shipped":
            case "out for delivery":
                return "order-status shipped";

            case "packed":
            case "processing":
                return "order-status processing";

            case "confirmed":
                return "order-status confirmed";

            case "pending":
                return "order-status pending";

            default:
                return "order-status";
        }
    };

    const formatDate = (date) => {
        if (!date) return "";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const getProductImage = (product) => {
        if (!product) return null;

        if (Array.isArray(product.images) && product.images.length > 0) {
            const firstImage = product.images[0];

            if (typeof firstImage === "string") {
                return firstImage;
            }

            if (typeof firstImage === "object") {
                return (
                    firstImage.url ||
                    firstImage.secure_url ||
                    firstImage.path ||
                    null
                );
            }
        }

        if (typeof product.image === "string") {
            return product.image;
        }

        if (typeof product.imageUrl === "string") {
            return product.imageUrl;
        }

        return null;
    };

    const getDeliveredDate = (order) => {
        const deliveredEntry = order.trackingHistory
            ?.filter((entry) => entry.status === "Delivered")
            .sort(
                (a, b) =>
                    new Date(b.updatedAt) - new Date(a.updatedAt)
            )[0];

        return deliveredEntry?.updatedAt
            ? new Date(deliveredEntry.updatedAt)
            : null;
    };

    const isReturnEligible = (order) => {
        if (order.orderStatus !== "Delivered") {
            return false;
        }

        const deliveredDate = getDeliveredDate(order);

        if (!deliveredDate || Number.isNaN(deliveredDate.getTime())) {
            return false;
        }

        const now = new Date();
        const expiryDate = new Date(
            deliveredDate.getTime() + 7 * 24 * 60 * 60 * 1000
        );

        return now >= deliveredDate && now <= expiryDate;
    };

    const getReturnRequest = (orderId, itemIndex) => {
        return returnRequests.find(
            (request) =>
                String(request.order?._id || request.order) ===
                    String(orderId) &&
                Number(request.itemIndex) === itemIndex
        );
    };

    const getReturnStatusClass = (status) => {
        switch (status?.toLowerCase()) {
            case "approved":
            case "received":
            case "refunded":
                return "return-status return-status-success";

            case "rejected":
                return "return-status return-status-rejected";

            default:
                return "return-status return-status-pending";
        }
    };

    const openReturnModal = (order, item, itemIndex) => {
        setSelectedItem({
            order,
            item,
            itemIndex,
        });

        setReason("");
        setDescription("");
        setImages([]);
        setConditionConfirmed(false);
        setError("");
    };

    const closeReturnModal = () => {
        if (submitting) return;

        setSelectedItem(null);
        setReason("");
        setDescription("");
        setImages([]);
        setConditionConfirmed(false);
        setError("");
    };

    const handleImageChange = (event) => {
        const selectedFiles = Array.from(event.target.files || []);

        if (selectedFiles.length > 3) {
            setError("You can upload a maximum of 3 photos.");
            event.target.value = "";
            return;
        }

        const invalidFile = selectedFiles.find(
            (file) =>
                !file.type.startsWith("image/") ||
                file.size > 5 * 1024 * 1024
        );

        if (invalidFile) {
            setError("Each photo must be an image smaller than 5 MB.");
            event.target.value = "";
            return;
        }

        setError("");
        setImages(selectedFiles);
    };

    const handleReturnSubmit = async (event) => {
        event.preventDefault();

        if (!selectedItem) return;

        if (!reason) {
            setError("Please select a return reason.");
            return;
        }

        if (!conditionConfirmed) {
            setError("Please confirm the product condition.");
            return;
        }

        const formData = new FormData();

        formData.append("orderId", selectedItem.order._id);
        formData.append("itemIndex", selectedItem.itemIndex);
        formData.append("reason", reason);
        formData.append("description", description);
        formData.append("conditionConfirmed", "true");

        images.forEach((image) => {
            formData.append("images", image);
        });

        try {
            setSubmitting(true);
            setError("");

            await submitReturnRequest(formData);

            await fetchOrders();
            setSelectedItem(null);
            setReason("");
            setDescription("");
            setImages([]);
            setConditionConfirmed(false);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                    "Unable to submit your return request. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <>
                <SEO title="Orders | Souk Fashion House" noIndex />
                <Navbar />

                <main className="orders-page">
                    <div className="orders-container">
                        <div className="orders-loading">
                            <div className="orders-spinner"></div>
                            <p>Loading your orders...</p>
                        </div>
                    </div>
                </main>

                <Footer />
            </>
        );
    }

    return (
        <>
            <SEO title="Orders | Souk Fashion House" noIndex />
            <Navbar />

            <main className="orders-page">
                <div className="orders-container">
                    <div className="orders-header">
                        <div>
                            <span className="orders-eyebrow">
                                SOUK FASHION HOUSE
                            </span>

                            <h1>
                                My <em>Orders</em>
                            </h1>

                            <p>
                                Every purchase, carefully preserved in one place.
                            </p>
                        </div>

                        {orders.length > 0 && (
                            <div className="orders-count">
                                <strong>{orders.length}</strong>

                                <span>
                                    COLLECTION
                                    <small>
                                        {orders.length === 1 ? "Order" : "Orders"}
                                    </small>
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="orders-divider">
                        <span></span>
                        <i></i>
                        <span></span>
                    </div>

                    {orders.length === 0 ? (
                        <div className="empty-orders">
                            <div className="empty-orders-icon">
                                <span>SO</span>
                            </div>

                            <h2>No orders yet</h2>

                            <p>
                                You haven't placed any orders yet. Explore our
                                collection and your purchases will appear here.
                            </p>

                            <Link to="/shop" className="shop-now-btn">
                                Explore Collection
                                <span>→</span>
                            </Link>
                        </div>
                    ) : (
                        <div className="orders-list">
                            {orders.map((order) => {
                                const orderId = String(order._id);
                                const status = order.orderStatus || "Pending";
                                const paymentMethod =
                                    order.paymentMethod || "COD";

                                const items = Array.isArray(order.items)
                                    ? order.items
                                    : [];

                                const totalAmount = Number(
                                    order.finalAmount ??
                                        order.totalAmount ??
                                        0
                                );

                                const returnEligible =
                                    isReturnEligible(order);

                                    console.log("RETURN DEBUG:", {
    orderId,
    orderStatus: order.orderStatus,
    trackingHistory: order.trackingHistory,
    deliveredDate: getDeliveredDate(order),
    returnEligible: isReturnEligible(order),
});

                                return (
                                    <article
                                        key={orderId}
                                        className="order-card"
                                    >
                                        <div className="order-card-top">
                                            <div className="order-main-info">
                                                <span className="order-label">
                                                    ORDER
                                                </span>

                                                <div className="order-title-row">
                                                    <h2>
                                                        #
                                                        {orderId
                                                            .slice(-6)
                                                            .toUpperCase()}
                                                    </h2>

                                                    {order.createdAt && (
                                                        <span className="order-date">
                                                            Placed on{" "}
                                                            {formatDate(
                                                                order.createdAt
                                                            )}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            <span
                                                className={getStatusClass(status)}
                                            >
                                                <span className="status-dot"></span>
                                                {status}
                                            </span>
                                        </div>

                                        <div className="order-info-grid">
                                            <div className="order-info-item">
                                                <span className="order-info-label">
                                                    PLACED ON
                                                </span>

                                                <strong>
                                                    {formatDate(order.createdAt)}
                                                </strong>
                                            </div>

                                            <div className="order-info-item">
                                                <span className="order-info-label">
                                                    ITEMS
                                                </span>

                                                <strong>
                                                    {items.length}{" "}
                                                    {items.length === 1
                                                        ? "Item"
                                                        : "Items"}
                                                </strong>
                                            </div>

                                            <div className="order-info-item">
                                                <span className="order-info-label">
                                                    PAYMENT
                                                </span>

                                                <strong>
                                                    {paymentMethod === "RAZORPAY"
                                                        ? "Razorpay"
                                                        : paymentMethod}
                                                </strong>
                                            </div>
                                        </div>

                                        <div className="order-products">
                                            <span className="order-products-label">
                                                PURCHASED PIECES
                                            </span>

                                            {items.length > 0 ? (
                                                <div className="order-product-list">
                                                    {items.map((item, index) => {
                                                        const product = item.product;
                                                        const image =
                                                            getProductImage(product);

                                                        const itemKey = `${
                                                            product?._id ||
                                                            "product"
                                                        }-${index}`;

                                                        const returnRequest =
                                                            getReturnRequest(
                                                                orderId,
                                                                index
                                                            );

                                                            console.log("RETURN ITEM DEBUG:", {
    orderId,
    itemIndex: index,
    returnRequest,
    returnEligible,
});

                                                        return (
                                                            <div
                                                                key={itemKey}
                                                                className="order-product"
                                                            >
                                                                <div className="order-product-image">
                                                                    {image ? (
                                                                        <img
                                                                            src={image}
                                                                            alt={
                                                                                product?.name ||
                                                                                "Purchased product"
                                                                            }
                                                                            onError={(
                                                                                event
                                                                            ) => {
                                                                                event.currentTarget.style.display =
                                                                                    "none";
                                                                            }}
                                                                        />
                                                                    ) : (
                                                                        <div className="order-product-placeholder">
                                                                            {product?.name?.charAt(
                                                                                0
                                                                            ) || "S"}
                                                                        </div>
                                                                    )}
                                                                </div>

                                                                <div className="order-product-info">
                                                                    <strong>
                                                                        {product?.name ||
                                                                            "Product"}
                                                                    </strong>

                                                                    <span>
                                                                        Qty:{" "}
                                                                        {item.quantity}
                                                                    </span>

                                                                    {item.size !==
                                                                        undefined &&
                                                                        item.size !==
                                                                            null && (
                                                                            <span>
                                                                                Size:{" "}
                                                                                {item.size}
                                                                            </span>
                                                                        )}

                                                                    {item.color && (
                                                                        <span>
                                                                            Colour:{" "}
                                                                            {item.color}
                                                                        </span>
                                                                    )}

                                                                    {returnRequest && (
                                                                        <span
                                                                            className={getReturnStatusClass(
                                                                                returnRequest.status
                                                                            )}
                                                                        >
                                                                            Return:{" "}
                                                                            {
                                                                                returnRequest.status
                                                                            }
                                                                        </span>
                                                                    )}
                                                                </div>

                                                                <div className="order-product-action">
                                                                    {returnRequest ? (
                                                                        <span className="return-request-exists">
                                                                            Request submitted
                                                                        </span>
                                                                    ) : returnEligible ? (
                                                                        <button
                                                                            type="button"
                                                                            className="request-return-btn"
                                                                            onClick={() =>
                                                                                openReturnModal(
                                                                                    order,
                                                                                    item,
                                                                                    index
                                                                                )
                                                                            }
                                                                        >
                                                                            Request Return
                                                                        </button>
                                                                    ) : status ===
                                                                          "Delivered" ? (
                                                                        <span className="return-window-closed">
                                                                            Return window closed
                                                                        </span>
                                                                    ) : null}
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            ) : (
                                                <p className="no-products">
                                                    No product information available.
                                                </p>
                                            )}
                                        </div>

                                        <div className="order-card-bottom">
                                            <div className="order-payment">
                                                <span className="payment-icon">
                                                    ₹
                                                </span>

                                                <div>
                                                    <span>PAYMENT METHOD</span>

                                                    <strong>
                                                        {paymentMethod ===
                                                        "RAZORPAY"
                                                            ? "Razorpay"
                                                            : "Cash on Delivery"}
                                                    </strong>
                                                </div>
                                            </div>

                                            <div className="order-total-wrapper">
                                                <div className="order-total">
                                                    <span>TOTAL</span>

                                                    <strong>
                                                        ₹
                                                        {totalAmount.toLocaleString(
                                                            "en-IN"
                                                        )}
                                                    </strong>
                                                </div>

                                                <Link
                                                    to={`/orders/${orderId}`}
                                                    className="view-order-btn"
                                                >
                                                    View Details
                                                    <span>→</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </div>
            </main>

            {selectedItem && (
                <div
                    className="return-modal-overlay"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            closeReturnModal();
                        }
                    }}
                >
                    <div
                        className="return-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="return-modal-title"
                    >
                        <div className="return-modal-header">
                            <div>
                                <span className="orders-eyebrow">
                                    SOUK CUSTOMER CARE
                                </span>

                                <h2 id="return-modal-title">
                                    Request a <em>Return</em>
                                </h2>
                            </div>

                            <button
                                type="button"
                                className="return-modal-close"
                                onClick={closeReturnModal}
                                disabled={submitting}
                                aria-label="Close return form"
                            >
                                ×
                            </button>
                        </div>

                        <div className="return-policy">
                            <h3>Return Policy</h3>

                            <p>
                                Return requests must be submitted within 7 days
                                of delivery. Items must be unused and unwashed,
                                with original tags and packaging.
                            </p>

                            <p>
                                Our team will review your request and notify you
                                of the decision.
                            </p>
                        </div>

                        <div className="return-selected-product">
                            <strong>
                                {selectedItem.item.product?.name || "Product"}
                            </strong>

                            <span>
                                Quantity: {selectedItem.item.quantity}
                            </span>
                        </div>

                        <form
                            className="return-form"
                            onSubmit={handleReturnSubmit}
                        >
                            <label htmlFor="return-reason">
                                Reason for return
                            </label>

                            <select
                                id="return-reason"
                                value={reason}
                                onChange={(event) =>
                                    setReason(event.target.value)
                                }
                                required
                            >
                                <option value="">Select a reason</option>

                                {RETURN_REASONS.map((option) => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>

                            <label htmlFor="return-description">
                                Additional details
                                <span>Optional</span>
                            </label>

                            <textarea
                                id="return-description"
                                value={description}
                                onChange={(event) =>
                                    setDescription(event.target.value)
                                }
                                placeholder="Tell us more about the issue..."
                                maxLength={1000}
                                rows={4}
                            />

                            <label htmlFor="return-images">
                                Upload photos
                                <span>Optional · Maximum 3 photos</span>
                            </label>

                            <input
                                id="return-images"
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={handleImageChange}
                            />

                            {images.length > 0 && (
                                <p className="return-file-count">
                                    {images.length} photo
                                    {images.length > 1 ? "s" : ""} selected
                                </p>
                            )}

                            <label className="return-confirmation">
                                <input
                                    type="checkbox"
                                    checked={conditionConfirmed}
                                    onChange={(event) =>
                                        setConditionConfirmed(
                                            event.target.checked
                                        )
                                    }
                                />

                                <span>
                                    I confirm that the product is unused,
                                    unwashed and has its original tags and
                                    packaging.
                                </span>
                            </label>

                            {error && (
                                <p className="return-form-error">
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="return-submit-btn"
                                disabled={submitting}
                            >
                                {submitting
                                    ? "Submitting Request..."
                                    : "Submit Return Request"}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <Footer />
        </>
    );
}
