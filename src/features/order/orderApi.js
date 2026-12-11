
import api from "../../api/axios";

export const placeOrder = (orderData) =>
  api.post("/orders", orderData);

export const getMyOrders = () =>
  api.get("/orders/my-orders");

export const getOrderDetails = (orderId) =>
  api.get(`/orders/details/${orderId}`);

export const cancelOrder = (orderId) =>
  api.put(`/orders/cancel/${orderId}`);

export const submitReturnRequest = (formData) =>
  api.post("/orders/return-request", formData);

export const getMyReturnRequests = () =>
  api.get("/orders/my-return-requests");

export const getAllReturnRequests = () =>
  api.get("/orders/admin/return-requests");

export const updateReturnRequestStatus = (
  returnId,
  updateData
) =>
  api.put(`/orders/admin/return-requests/${returnId}`, updateData);

export const createRazorpayOrder = async ({
  shippingAddress,
  couponCode,
}) => {
  const { data } = await api.post(
    "/payment/create-order",
    {
      shippingAddress,
      couponCode,
    }
  );

  return data;
};

export const verifyRazorpayPayment = async ({
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
  shippingAddress,
  couponCode,
}) => {
  const { data } = await api.post(
    "/payment/verify",
    {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      shippingAddress,
      couponCode,
    }
  );

  return data;
};

export const getAllOrders = () =>
  api.get("/admin/orders");

export const updateOrderStatus = (
  orderId,
  orderStatus
) =>
  api.put(`/admin/orders/${orderId}`, {
    orderStatus,
  });

export const exportOrdersExcel = () =>
  api.get("/orders/admin/export/excel", {
    responseType: "blob",
  });
