
import express from "express";

import {
  placeOrder,
  getUserOrders,
  getSingleOrder,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
  getOrderReport,
  exportOrdersExcel,
} from "../controllers/order.controller.js";

import {
  createReturnRequest,
  getMyReturnRequests,
  getAllReturnRequests,
  updateReturnRequestStatus,
} from "../controllers/return.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";
import returnUpload from "../middleware/returnUpload.middleware.js";

const router = express.Router();

router.post("/", protect, placeOrder);
router.get("/my-orders", protect, getUserOrders);
router.get("/details/:orderId", protect, getSingleOrder);
router.put("/cancel/:orderId", protect, cancelOrder);

router.post(
  "/return-request",
  protect,
  returnUpload.array("images", 3),
  createReturnRequest
);

router.get("/my-return-requests", protect, getMyReturnRequests);

router.get(
  "/admin/return-requests",
  protect,
  isAdmin,
  getAllReturnRequests
);

router.put(
  "/admin/return-requests/:returnId",
  protect,
  isAdmin,
  updateReturnRequestStatus
);

router.get("/", protect, isAdmin, getAllOrders);
router.put("/status/:orderId", protect, isAdmin, updateOrderStatus);
router.get("/admin/report", protect, isAdmin, getOrderReport);
router.get("/admin/export/excel", protect, isAdmin, exportOrdersExcel);

export default router;
