
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const escapeHtml = (value = "") => {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
};

const formatPrice = (amount) => {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
};

const sendReturnNotification = async (returnRequest, order, user) => {
  const adminEmail = process.env.ORDER_NOTIFICATION_EMAIL || process.env.EMAIL_USER;

  if (!adminEmail) {
    throw new Error("Admin notification email is not configured");
  }

  const customerName = user?.name || order.shippingAddress?.fullName || "Customer";
  const customerEmail = user?.email || order.shippingAddress?.email || "Not available";
  const customerPhone = user?.phone || order.shippingAddress?.phone || "Not available";

  const imagesHtml = returnRequest.images?.length
    ? returnRequest.images
        .map(
          (image, index) =>
            `<p><a href="${escapeHtml(image.url)}" target="_blank">View Return Photo ${index + 1}</a></p>`
        )
        .join("")
    : "<p>No photos uploaded.</p>";

  const shippingAddress = order.shippingAddress
    ? [
        order.shippingAddress.address,
        order.shippingAddress.city,
        order.shippingAddress.state,
        order.shippingAddress.pincode,
      ]
        .filter(Boolean)
        .join(", ")
    : "Not available";

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:650px;margin:auto;color:#222;">
      <h2 style="color:#9a6b27;">New Return Request - Souk Fashion House</h2>

      <p>A customer has submitted a product return request.</p>

      <h3>Customer Details</h3>
      <p><strong>Name:</strong> ${escapeHtml(customerName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(customerEmail)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(customerPhone)}</p>
      <p><strong>Address:</strong> ${escapeHtml(shippingAddress)}</p>

      <hr />

      <h3>Order Details</h3>
      <p><strong>Order ID:</strong> ${escapeHtml(order._id)}</p>
      <p><strong>Order Status:</strong> ${escapeHtml(order.orderStatus)}</p>
      <p><strong>Payment Method:</strong> ${escapeHtml(order.paymentMethod)}</p>
      <p><strong>Payment Status:</strong> ${escapeHtml(order.paymentStatus)}</p>
      <p><strong>Order Amount:</strong> ${formatPrice(order.finalAmount ?? order.totalAmount)}</p>

      <hr />

      <h3>Returned Product</h3>
      <p><strong>Product:</strong> ${escapeHtml(returnRequest.productName)}</p>
      <p><strong>Size:</strong> ${escapeHtml(returnRequest.size ?? "Not applicable")}</p>
      <p><strong>Colour:</strong> ${escapeHtml(returnRequest.color || "Not specified")}</p>
      <p><strong>Quantity:</strong> ${escapeHtml(returnRequest.quantity)}</p>
      <p><strong>Unit Price:</strong> ${formatPrice(returnRequest.price)}</p>
      <p><strong>Return Value:</strong> ${formatPrice(returnRequest.price * returnRequest.quantity)}</p>

      <hr />

      <h3>Return Reason</h3>
      <p><strong>Reason:</strong> ${escapeHtml(returnRequest.reason)}</p>
      <p><strong>Description:</strong> ${escapeHtml(returnRequest.description || "No additional description")}</p>

      <h3>Return Photos</h3>
      ${imagesHtml}

      <hr />

      <p><strong>Request Status:</strong> Pending</p>
      <p><strong>Requested At:</strong> ${escapeHtml(new Date(returnRequest.createdAt || Date.now()).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }))}</p>

      <p>Please review this return request in the admin system.</p>
      <p>Souk Fashion House</p>
    </div>
  `;

  await transporter.sendMail({
    from: `"Souk Fashion House" <${process.env.EMAIL_USER}>`,
    to: adminEmail,
    subject: `New Return Request - Order ${order._id}`,
    html,
  });
};

export default sendReturnNotification;
