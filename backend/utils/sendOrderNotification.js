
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

const sendOrderNotification = async (order) => {
  const recipient = process.env.ORDER_NOTIFICATION_EMAIL;

  if (!recipient) {
    throw new Error("ORDER_NOTIFICATION_EMAIL is not configured");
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

  const itemsHtml = order.items.map((item) => {
    const product = item.product;
    const productName = escapeHtml(product?.name || "Product unavailable");
    const sku = escapeHtml(product?.sku || "N/A");
    const size = item.size ? escapeHtml(item.size) : "N/A";
    const color = escapeHtml(item.color || "N/A");
    const quantity = Number(item.quantity || 0);
    const lineTotal = Number(item.price || 0) * quantity;
    const image = product?.images?.[0]?.url;

    return `
      <tr>
        <td style="padding:14px;border-bottom:1px solid #eee;">
          ${
            image
              ? `<img src="${escapeHtml(image)}" width="65" style="display:block;border-radius:6px;" />`
              : ""
          }
        </td>
        <td style="padding:14px;border-bottom:1px solid #eee;">
          <strong>${productName}</strong>
          <br/>SKU: ${sku}
          <br/>Size: ${size}
          <br/>Color: ${color}
        </td>
        <td style="padding:14px;border-bottom:1px solid #eee;text-align:center;">
          ${quantity}
        </td>
        <td style="padding:14px;border-bottom:1px solid #eee;text-align:right;">
          ${formatPrice(lineTotal)}
        </td>
      </tr>
    `;
  }).join("");

  const shipping = order.shippingAddress || {};

  const address = [
    shipping.address,
    shipping.city,
    shipping.state,
    shipping.postalCode,
    shipping.country,
  ].filter(Boolean).map(escapeHtml).join(", ");

  const orderDate = new Date(order.createdAt).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  const subject = `New Order #${order._id} - SOUK Fashion House`;

  const html = `
    <div style="max-width:700px;margin:auto;font-family:Arial,sans-serif;color:#222;border:1px solid #eee;">
      <div style="background:#111;padding:25px;text-align:center;">
        <h1 style="color:#d4af70;margin:0;">SOUK Fashion House</h1>
        <p style="color:#fff;margin-bottom:0;">New Order Received</p>
      </div>

      <div style="padding:25px;">
        <h2 style="color:#16803c;">A new order has been placed!</h2>

        <p><strong>Order ID:</strong> ${escapeHtml(order._id)}</p>
        <p><strong>Order Date:</strong> ${escapeHtml(orderDate)}</p>
        <p><strong>Order Status:</strong> ${escapeHtml(order.orderStatus)}</p>

        <hr style="border:0;border-top:1px solid #eee;margin:25px 0;" />

        <h3>Customer Details</h3>
        <p><strong>Name:</strong> ${escapeHtml(shipping.fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(shipping.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(shipping.phone)}</p>
        <p><strong>Shipping Address:</strong> ${address || "Not provided"}</p>

        <hr style="border:0;border-top:1px solid #eee;margin:25px 0;" />

        <h3>Ordered Products</h3>

        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>
            <tr style="background:#f5f5f5;">
              <th style="padding:12px;">Image</th>
              <th style="padding:12px;text-align:left;">Product</th>
              <th style="padding:12px;">Qty</th>
              <th style="padding:12px;text-align:right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>

        <div style="margin-top:25px;text-align:right;">
          <p>Subtotal: <strong>${formatPrice(order.totalAmount)}</strong></p>
          <p>Discount: <strong>${formatPrice(order.discountAmount)}</strong></p>
          <h2 style="color:#a17b43;">
            Total: ${formatPrice(order.finalAmount)}
          </h2>
        </div>

        <hr style="border:0;border-top:1px solid #eee;margin:25px 0;" />

        <h3>Payment Details</h3>
        <p><strong>Payment Method:</strong> ${escapeHtml(order.paymentMethod)}</p>
        <p><strong>Payment Status:</strong> ${escapeHtml(order.paymentStatus)}</p>
        <p><strong>Coupon:</strong> ${escapeHtml(order.couponCode || "Not used")}</p>
        ${
          order.razorpayPaymentId
            ? `<p><strong>Razorpay Payment ID:</strong> ${escapeHtml(order.razorpayPaymentId)}</p>`
            : ""
        }

        <hr style="border:0;border-top:1px solid #eee;margin:25px 0;" />

        <p style="color:#777;font-size:12px;text-align:center;">
          This is an automatic order notification from SOUK Fashion House.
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

export default sendOrderNotification;
