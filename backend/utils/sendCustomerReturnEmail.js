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

const emailContent = {
    requested: {
        subject: "Return Request Received",
        heading: "Your return request has been received",
        message: "We have received your return request. Our team will review it and update you about the next steps.",
        color: "#a17b43",
    },
    Approved: {
        subject: "Return Request Approved",
        heading: "Your return request has been approved",
        message: "Your return request has been approved. Please follow any return instructions provided by our team.",
        color: "#16803c",
    },
    Rejected: {
        subject: "Return Request Update",
        heading: "Your return request was rejected",
        message: "After reviewing your request, we are unable to approve this return.",
        color: "#b42318",
    },
    Received: {
        subject: "Returned Product Received",
        heading: "We have received your returned product",
        message: "Your returned product has been received by our team. We will proceed with the next steps.",
        color: "#a17b43",
    },
    Refunded: {
        subject: "Refund Processed",
        heading: "Your refund has been marked as completed",
        message: "Your refund has been processed by SOUK Fashion House. Please allow the applicable banking or payment-provider processing time for the amount to appear in your account.",
        color: "#16803c",
    },
};

const sendCustomerReturnEmail = async (
    returnRequest,
    order,
    event
) => {
    const content = emailContent[event];

    if (!content) {
        throw new Error("Invalid return email event");
    }

    const shipping = order?.shippingAddress || {};
    const recipient = shipping.email || order?.user?.email;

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

    const productName = escapeHtml(
        returnRequest.productName || "Product"
    );

    const orderId = escapeHtml(order?._id || returnRequest.order);
    const returnId = escapeHtml(returnRequest._id);
    const customerName = escapeHtml(
        shipping.fullName || order?.user?.name || "Customer"
    );

    const totalAmount =
        Number(returnRequest.price || 0) *
        Number(returnRequest.quantity || 0);

    const refundDetails = event === "Refunded"
        ? `
            <p>
                <strong>Refund Amount:</strong>
                ${formatPrice(returnRequest.refundAmount)}
            </p>
        `
        : "";

    const adminNote = returnRequest.adminNote
        ? `
            <div style="background:#f8f6f2;padding:16px;margin-top:20px;">
                <strong>Message from our team:</strong>
                <p>${escapeHtml(returnRequest.adminNote)}</p>
            </div>
        `
        : "";

    const html = `
        <div style="max-width:650px;margin:20px auto;font-family:Arial,sans-serif;color:#333;border:1px solid #eee;">
            <div style="background:#111;padding:28px;text-align:center;">
                <h1 style="color:#d4af70;margin:0;letter-spacing:2px;">
                    SOUK Fashion House
                </h1>
                <p style="color:#fff;margin-bottom:0;">
                    Return Update
                </p>
            </div>

            <div style="padding:28px;">
                <h2 style="color:${content.color};">
                    ${content.heading}
                </h2>

                <p>Hello ${customerName},</p>

                <p>${content.message}</p>

                <div style="background:#f8f6f2;padding:18px;margin:22px 0;">
                    <p><strong>Order ID:</strong> ${orderId}</p>
                    <p><strong>Return ID:</strong> ${returnId}</p>
                    <p><strong>Product:</strong> ${productName}</p>
                    <p><strong>Quantity:</strong> ${Number(returnRequest.quantity || 0)}</p>
                    <p><strong>Return Status:</strong> ${escapeHtml(event === "requested" ? "Requested" : event)}</p>
                    <p><strong>Return Value:</strong> ${formatPrice(totalAmount)}</p>
                    ${refundDetails}
                </div>

                ${adminNote}

                <p style="margin-top:30px;">
                    Thank you for shopping with SOUK Fashion House.
                    If you have questions, please contact our customer support.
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
        subject: `${content.subject} #${returnRequest._id} | SOUK Fashion House`,
        html,
    });
};

export default sendCustomerReturnEmail;