
import nodemailer from "nodemailer";

const escapeHtml = (value = "") =>
    String(value).replace(/[&<>"']/g, (character) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        };

        return entities[character];
    });

const formatPrice = (amount) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
    }).format(Number(amount || 0));

const sendCustomerOrderEmail = async (order, event) => {
    const shipping = order.shippingAddress || {};
    const recipient = shipping.email;

    if (!recipient) {
        throw new Error("Customer email address is missing");
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        throw new Error("Gmail SMTP credentials are not configured");
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    const isCancelled = event === "cancelled";

    const subject = isCancelled
        ? `Order Cancelled #${order._id} | SOUK Fashion House`
        : `Order Confirmed #${order._id} | SOUK Fashion House`;

    const productsHtml = (order.items || [])
        .map((item) => {
            const productName = escapeHtml(
                item.product?.name || item.productName || "Product"
            );

            const quantity = Number(item.quantity || 0);
            const total = Number(item.price || 0) * quantity;

            return `
                <tr>
                    <td style="padding:12px;border-bottom:1px solid #eee;">
                        ${productName}
                    </td>
                    <td style="padding:12px;text-align:center;border-bottom:1px solid #eee;">
                        ${quantity}
                    </td>
                    <td style="padding:12px;text-align:right;border-bottom:1px solid #eee;">
                        ${formatPrice(total)}
                    </td>
                </tr>
            `;
        })
        .join("");

    const address = [
        shipping.address,
        shipping.city,
        shipping.state,
        shipping.pincode || shipping.postalCode,
        shipping.country,
    ]
        .filter(Boolean)
        .map(escapeHtml)
        .join(", ");

    const orderDate = new Date(order.createdAt).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
    });

    const heading = isCancelled
        ? "Your order has been cancelled"
        : "Thank you for shopping with us!";

    const message = isCancelled
        ? "Your order has been successfully cancelled. We are sorry to see it go."
        : "We have received your order and are preparing it for processing.";

    const html = `
        <div style="max-width:650px;margin:20px auto;font-family:Arial,sans-serif;color:#333;border:1px solid #eee;">
            <div style="background:#111;padding:28px;text-align:center;">
                <h1 style="color:#d4af70;margin:0;letter-spacing:2px;">
                    SOUK Fashion House
                </h1>
                <p style="color:#fff;margin-bottom:0;">
                    ${isCancelled ? "Order Cancellation" : "Order Confirmation"}
                </p>
            </div>

            <div style="padding:28px;">
                <h2 style="color:${isCancelled ? "#b42318" : "#a17b43"};">
                    ${heading}
                </h2>

                <p>Hello ${escapeHtml(shipping.fullName || "Customer")},</p>

                <p>${message}</p>

                <div style="background:#f8f6f2;padding:18px;margin:22px 0;">
                    <p><strong>Order ID:</strong> ${escapeHtml(order._id)}</p>
                    <p><strong>Order Date:</strong> ${escapeHtml(orderDate)}</p>
                    <p><strong>Order Status:</strong> ${escapeHtml(order.orderStatus)}</p>
                    <p><strong>Payment Method:</strong> ${escapeHtml(order.paymentMethod)}</p>
                    <p><strong>Payment Status:</strong> ${escapeHtml(order.paymentStatus)}</p>
                </div>

                <h3>Order Summary</h3>

                <table style="width:100%;border-collapse:collapse;font-size:14px;">
                    <thead>
                        <tr style="background:#f5f5f5;">
                            <th style="padding:12px;text-align:left;">Product</th>
                            <th style="padding:12px;">Qty</th>
                            <th style="padding:12px;text-align:right;">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${productsHtml}
                    </tbody>
                </table>

                <div style="text-align:right;margin-top:20px;">
                    <p>Subtotal: <strong>${formatPrice(order.totalAmount)}</strong></p>
                    <p>Discount: <strong>${formatPrice(order.discountAmount)}</strong></p>
                    <h2 style="color:#a17b43;">
                        Total: ${formatPrice(order.finalAmount)}
                    </h2>
                </div>

                <hr style="border:0;border-top:1px solid #eee;margin:25px 0;" />

                <h3>Delivery Address</h3>
                <p><strong>${escapeHtml(shipping.fullName || "")}</strong></p>
                <p>${address || "Address not available"}</p>
                <p>Phone: ${escapeHtml(shipping.phone || "—")}</p>

                <p style="margin-top:30px;">
                    ${isCancelled
                        ? "If you have already made a payment, please contact our customer support regarding your refund."
                        : "We appreciate your trust in SOUK Fashion House. We will keep you updated about your order."}
                </p>

                <hr style="border:0;border-top:1px solid #eee;margin:25px 0;" />

                <p style="color:#777;font-size:12px;text-align:center;">
                    This is an automatic email from SOUK Fashion House.
                </p>
            </div>
        </div>
    `;

    return transporter.sendMail({
        from: `"SOUK Fashion House" <${process.env.EMAIL_USER}>`,
        to: recipient,
        subject,
        html,
    });
};

export default sendCustomerOrderEmail;
