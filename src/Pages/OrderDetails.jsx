
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import OrderTracking from "../Components/OrderTracking";
import SEO from "../Components/SEO";
import PageLoader from "../Components/PageLoader";

import {
    getOrderDetails,
    cancelOrder,
    getMyReturnRequests,
    submitReturnRequest,
} from "../features/order/orderApi";

import { toast } from "react-hot-toast";

import "./OrderDetails.css";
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

export default function OrderDetails() {
    const { orderId } = useParams();

    const [order, setOrder] = useState(null);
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
        fetchOrder();
    }, [orderId]);

    const fetchOrder = async () => {
        try {
            const { data } = await getOrderDetails(orderId);
            setOrder(data.order);
        } catch (error) {
            toast.error("Unable to load order.");
        } finally {
            setLoading(false);
        }

        try {
            const { data } = await getMyReturnRequests();

            setReturnRequests(
                Array.isArray(data?.requests) ? data.requests : []
            );
        } catch (error) {
            console.error(
                "Unable to load return requests:",
                error.response?.data || error.message
            );
        }
    };

    const handleCancel = async () => {
        try {
            const { data } = await cancelOrder(orderId);
            toast.success(data.message);
            await fetchOrder();
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Unable to cancel order."
            );
        }
    };

    const formatPrice = (price) =>
        `₹${Number(price || 0).toLocaleString("en-IN")}`;

    const getDeliveredDate = () => {
        const deliveredEntry = order?.trackingHistory
            ?.filter((entry) => entry.status === "Delivered")
            .sort(
                (a, b) =>
                    new Date(b.updatedAt) - new Date(a.updatedAt)
            )[0];

        return deliveredEntry?.updatedAt
            ? new Date(deliveredEntry.updatedAt)
            : null;
    };

    const isReturnEligible = () => {
        if (order?.orderStatus !== "Delivered") return false;

        const deliveredDate = getDeliveredDate();

        if (!deliveredDate || Number.isNaN(deliveredDate.getTime())) {
            return false;
        }

        const expiryDate = new Date(
            deliveredDate.getTime() + 7 * 24 * 60 * 60 * 1000
        );

        const now = new Date();

        return now >= deliveredDate && now <= expiryDate;
    };

    const getReturnRequest = (itemIndex) => {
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

    const openReturnModal = (item, itemIndex) => {
        setSelectedItem({ item, itemIndex });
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

        formData.append("orderId", order._id);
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

            toast.success("Return request submitted successfully.");

            await fetchOrder();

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
                <Navbar />
                <PageLoader />
                <Footer />
            </>
        );
    }

    if (!order) {
        return (
            <>
                <Navbar />
                <div className="order-details-empty">
                    <h2>Order not found</h2>
                    <p>We couldn't find the order you're looking for.</p>
                    <Link to="/orders">Back to My Orders</Link>
                </div>
                <Footer />
            </>
        );
    }

    const isDelivered = order.orderStatus === "Delivered";
    const isCancelled = order.orderStatus === "Cancelled";
    const returnEligible = isReturnEligible();

    return (
        <>
            <SEO title="Order Details | Souk Fashion House" noIndex />

            <Navbar />

            <main className="order-details-page">
                <div className="order-details-container">
                    <div className="order-details-heading">
                        <div>
                            <span className="order-details-eyebrow">
                                YOUR SOUK PURCHASE
                            </span>

                            <h1>
                                Order <em>Details</em>
                            </h1>

                            <p>
                                Track your order and review your purchase information.
                            </p>
                        </div>

                        <Link to="/my-orders" className="order-back-link">
                            <span>←</span> My Orders
                        </Link>
                    </div>

                    <section className="order-overview-card">
                        <div className="order-overview-top">
                            <div>
                                <span className="order-section-label">
                                    ORDER REFERENCE
                                </span>

                                <strong className="order-reference">
                                    #{order._id}
                                </strong>
                            </div>

                            <span
                                className={`order-detail-status ${
                                    isDelivered
                                        ? "is-delivered"
                                        : isCancelled
                                            ? "is-cancelled"
                                            : "is-processing"
                                }`}
                            >
                                <span />
                                {order.orderStatus}
                            </span>
                        </div>

                        <div className="order-overview-grid">
                            <div className="order-overview-item">
                                <span>PAYMENT METHOD</span>
                                <strong>{order.paymentMethod}</strong>
                            </div>

                            <div className="order-overview-item">
                                <span>PAYMENT STATUS</span>
                                <strong
                                    className={
                                        order.paymentStatus === "Paid"
                                            ? "payment-paid"
                                            : "payment-unpaid"
                                    }
                                >
                                    {order.paymentStatus}
                                </strong>
                            </div>

                            <div className="order-overview-item">
                                <span>SUBTOTAL</span>
                                <strong>
                                    {formatPrice(order.totalAmount)}
                                </strong>
                            </div>

                            {order.discountAmount > 0 && (
                                <div className="order-overview-item">
                                    <span>DISCOUNT</span>
                                    <strong className="order-discount">
                                        -{formatPrice(order.discountAmount)}
                                    </strong>
                                </div>
                            )}

                            <div className="order-overview-item order-final-total">
                                <span>FINAL AMOUNT</span>
                                <strong>
                                    {formatPrice(order.finalAmount)}
                                </strong>
                            </div>
                        </div>
                    </section>

                    <section className="order-detail-section order-tracking-section">
                        <div className="order-section-heading">
                            <div>
                                <span className="order-details-eyebrow">
                                    DELIVERY UPDATES
                                </span>

                                <h2>
                                    Order <em>Tracking</em>
                                </h2>
                            </div>
                        </div>

                        <div className="order-tracking-content">
                            <OrderTracking order={order} />
                        </div>
                    </section>

                    <section className="order-detail-section">
                        <div className="order-section-heading">
                            <div>
                                <span className="order-details-eyebrow">
                                    DELIVERY INFORMATION
                                </span>

                                <h2>
                                    Shipping <em>Address</em>
                                </h2>
                            </div>

                            <span className="order-section-icon">01</span>
                        </div>

                        <div className="order-address-content">
                            <div className="order-address-name">
                                {order.shippingAddress?.fullName}
                            </div>

                            <div className="order-address-grid">
                                <div>
                                    <span>PHONE NUMBER</span>
                                    <strong>
                                        {order.shippingAddress?.phone || "—"}
                                    </strong>
                                </div>

                                <div>
                                    <span>EMAIL ADDRESS</span>
                                    <strong>
                                        {order.shippingAddress?.email || "—"}
                                    </strong>
                                </div>

                                <div className="order-address-full">
                                    <span>DELIVERY ADDRESS</span>
                                    <strong>
                                        {order.shippingAddress?.address || "—"}
                                    </strong>
                                </div>

                                <div>
                                    <span>CITY</span>
                                    <strong>
                                        {order.shippingAddress?.city || "—"}
                                    </strong>
                                </div>

                                <div>
                                    <span>STATE</span>
                                    <strong>
                                        {order.shippingAddress?.state || "—"}
                                    </strong>
                                </div>

                                <div>
                                    <span>PIN CODE</span>
                                    <strong>
                                        {order.shippingAddress?.pincode || "—"}
                                    </strong>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="order-detail-section order-products-section">
                        <div className="order-section-heading">
                            <div>
                                <span className="order-details-eyebrow">
                                    YOUR PURCHASE
                                </span>

                                <h2>
                                    Ordered <em>Products</em>
                                </h2>
                            </div>

                            <span className="order-product-count">
                                {order.items.length}{" "}
                                {order.items.length === 1 ? "ITEM" : "ITEMS"}
                            </span>
                        </div>

                        <div className="order-detail-products">
                            {order.items.map((item, index) => {
                                const returnRequest = getReturnRequest(index);

                                const productImage =
                                    item.product?.images?.[0]?.url ||
                                    item.product?.image ||
                                    null;

                                return (
                                    <div
                                        className="order-detail-product"
                                        key={item._id || index}
                                    >
                                        <div className="order-detail-product-image">
                                            {productImage ? (
                                                <img
                                                    src={productImage}
                                                    alt={
                                                        item.product?.name ||
                                                        "Product"
                                                    }
                                                />
                                            ) : (
                                                <span>SOUK</span>
                                            )}
                                        </div>

                                        <div className="order-detail-product-info">
                                            <span className="order-product-number">
                                                ITEM{" "}
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <h3>
                                                {item.product?.name ||
                                                    item.productName ||
                                                    "Product"}
                                            </h3>

                                            <div className="order-product-variants">
                                                <span>Qty: {item.quantity}</span>

                                                {item.size !== undefined &&
                                                    item.size !== null && (
                                                        <span>
                                                            Size: {item.size}
                                                        </span>
                                                    )}

                                                {item.color && (
                                                    <span>
                                                        Colour: {item.color}
                                                    </span>
                                                )}
                                            </div>

                                            {returnRequest && (
                                                <span
                                                    className={getReturnStatusClass(
                                                        returnRequest.status
                                                    )}
                                                >
                                                    Return: {returnRequest.status}
                                                </span>
                                            )}

                                            <div className="order-return-action">
                                                {returnRequest ? (
                                                    <span className="return-request-exists">
                                                        Return request submitted
                                                    </span>
                                                ) : returnEligible ? (
                                                    <button
                                                        type="button"
                                                        className="request-return-btn"
                                                        onClick={() =>
                                                            openReturnModal(
                                                                item,
                                                                index
                                                            )
                                                        }
                                                    >
                                                        Request Return
                                                    </button>
                                                ) : isDelivered ? (
                                                    <span className="return-window-closed">
                                                        Return window closed
                                                    </span>
                                                ) : null}
                                            </div>
                                        </div>

                                        <div className="order-detail-product-price">
                                            <span>PRICE</span>

                                            <strong>
                                                {formatPrice(
                                                    item.price * item.quantity
                                                )}
                                            </strong>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {["Pending", "Confirmed"].includes(order.orderStatus) && (
                        <div className="order-cancel-area">
                            <p>
                                Need to make a change? You can cancel this order
                                before it moves to packing.
                            </p>

                            <button
                                className="order-cancel-button"
                                onClick={handleCancel}
                            >
                                Cancel Order
                            </button>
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
                                {selectedItem.item.product?.name ||
                                    selectedItem.item.productName ||
                                    "Product"}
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
                                <p className="return-form-error">{error}</p>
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
