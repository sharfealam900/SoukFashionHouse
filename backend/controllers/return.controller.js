import mongoose from "mongoose";
import Order from "../models/order.model.js";
import ReturnRequest from "../models/returnRequest.model.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";
import cloudinary from "../config/cloudinary.js";
import sendReturnNotification from "../utils/sendReturnNotification.js";
import sendCustomerReturnEmail from "../utils/sendCustomerReturnEmail.js";

const RETURN_WINDOW_DAYS = 7;
const MAX_RETURN_IMAGES = 3;

const allowedReasons = [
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

export const createReturnRequest = async (req, res) => {
    const uploadedImages = [];

    try {
        const {
            orderId,
            itemIndex,
            reason,
            description = "",
            conditionConfirmed,
        } = req.body;

        if (!mongoose.Types.ObjectId.isValid(orderId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order ID",
            });
        }

        const parsedIndex = Number(itemIndex);

        if (!Number.isInteger(parsedIndex) || parsedIndex < 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid order item",
            });
        }

        if (!allowedReasons.includes(reason)) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid return reason",
            });
        }

        if (conditionConfirmed !== "true") {
            return res.status(400).json({
                success: false,
                message: "Please confirm the product condition",
            });
        }

        if (
            typeof description !== "string" ||
            description.length > 1000
        ) {
            return res.status(400).json({
                success: false,
                message: "Description cannot exceed 1000 characters",
            });
        }

        const files = req.files || [];

        if (files.length > MAX_RETURN_IMAGES) {
            return res.status(400).json({
                success: false,
                message: "You can upload a maximum of 3 images",
            });
        }

        if (
            files.some(
                (file) => !file.mimetype?.startsWith("image/")
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Only image files are allowed",
            });
        }

        const order = await Order.findOne({
            _id: orderId,
            user: req.user._id,
        })
            .populate("items.product")
            .populate("user", "name email phone");

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        if (order.orderStatus !== "Delivered") {
            return res.status(400).json({
                success: false,
                message: "Returns are available only for delivered orders",
            });
        }

        const deliveredEntry = order.trackingHistory
            ?.filter((entry) => entry.status === "Delivered")
            .sort(
                (a, b) =>
                    new Date(b.updatedAt) - new Date(a.updatedAt)
            )[0];

        if (!deliveredEntry?.updatedAt) {
            return res.status(400).json({
                success: false,
                message: "Delivery date could not be verified",
            });
        }

        const deliveredAt = new Date(deliveredEntry.updatedAt);
        const currentDate = new Date();

        const daysSinceDelivery =
            (currentDate.getTime() - deliveredAt.getTime()) /
            (1000 * 60 * 60 * 24);

        if (
            Number.isNaN(deliveredAt.getTime()) ||
            daysSinceDelivery < 0 ||
            daysSinceDelivery > RETURN_WINDOW_DAYS
        ) {
            return res.status(400).json({
                success: false,
                message: "The 7-day return window has expired",
            });
        }

        const item = order.items[parsedIndex];

        if (!item || !item.product) {
            return res.status(404).json({
                success: false,
                message: "Product not found in this order",
            });
        }

        const existingRequest = await ReturnRequest.findOne({
            order: order._id,
            itemIndex: parsedIndex,
        });

        if (existingRequest) {
            return res.status(409).json({
                success: false,
                message: "A return request already exists for this product",
            });
        }

        for (const file of files) {
            const result = await uploadToCloudinary(
                file.buffer,
                "souk/returns"
            );

            uploadedImages.push({
                url: result.secure_url,
                public_id: result.public_id,
            });
        }

        const productName =
            item.product.name ||
            item.product.title ||
            "Product";

        const returnRequest = await ReturnRequest.create({
            order: order._id,
            user: req.user._id,
            product: item.product._id,
            itemIndex: parsedIndex,
            productName,
            size: item.size ?? null,
            color: item.color || "",
            quantity: item.quantity,
            price: item.price,
            reason,
            description: description.trim(),
            images: uploadedImages,
        });

        try {
            await sendReturnNotification(
                returnRequest,
                order,
                order.user
            );
        } catch (emailError) {
            console.error(
                "Return notification email failed:",
                emailError.message
            );
        }

        try {
            await sendCustomerReturnEmail(
                returnRequest,
                order,
                "requested"
            );

            console.log("CUSTOMER RETURN REQUEST EMAIL SENT");
        } catch (emailError) {
            console.error(
                "CUSTOMER RETURN REQUEST EMAIL FAILED:",
                emailError.message
            );
        }

        return res.status(201).json({
            success: true,
            message: "Return request submitted successfully",
            returnRequest,
        });
    } catch (error) {
        await Promise.all(
            uploadedImages.map((image) =>
                cloudinary.uploader
                    .destroy(image.public_id)
                    .catch(() => null)
            )
        );

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A return request already exists for this product",
            });
        }

        console.error("Create return request error:", error);

        return res.status(500).json({
            success: false,
            message:
                error.message || "Failed to submit return request",
        });
    }
};

export const getMyReturnRequests = async (req, res) => {
    try {
        const requests = await ReturnRequest.find({
            user: req.user._id,
        })
            .populate("order", "orderStatus createdAt")
            .populate("product", "name title images")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: requests.length,
            requests,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getAllReturnRequests = async (req, res) => {
    try {
        const requests = await ReturnRequest.find()
            .populate("user", "name email phone")
            .populate("order")
            .populate("product", "name title images")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: requests.length,
            requests,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const updateReturnRequestStatus = async (req, res) => {
    try {
        const {
            status,
            adminNote = "",
            refundAmount,
        } = req.body;

        const allowedStatuses = [
            "Approved",
            "Rejected",
            "Received",
            "Refunded",
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid return status",
            });
        }

        if (
            typeof adminNote !== "string" ||
            adminNote.length > 1000
        ) {
            return res.status(400).json({
                success: false,
                message: "Admin note cannot exceed 1000 characters",
            });
        }

        const returnRequest = await ReturnRequest.findById(
            req.params.returnId
        );

        if (!returnRequest) {
            return res.status(404).json({
                success: false,
                message: "Return request not found",
            });
        }

        if (
            returnRequest.status === "Rejected" ||
            returnRequest.status === "Refunded"
        ) {
            return res.status(400).json({
                success: false,
                message: "This return request has already been closed",
            });
        }

        if (status === "Refunded") {
            const amount = Number(refundAmount);

            if (
                refundAmount === undefined ||
                !Number.isFinite(amount) ||
                amount < 0 ||
                amount > returnRequest.price * returnRequest.quantity
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Enter a valid refund amount",
                });
            }

            returnRequest.refundAmount = amount;
        }

        returnRequest.status = status;
        returnRequest.adminNote = adminNote.trim();

        if (status === "Rejected" || status === "Refunded") {
            returnRequest.resolvedAt = new Date();
        }

        await returnRequest.save();

                try {
            const updatedRequest = await ReturnRequest.findById(
                returnRequest._id
            );

            const order = await Order.findById(
                returnRequest.order
            ).populate("user", "name email");

            if (order) {
                await sendCustomerReturnEmail(
                    updatedRequest,
                    order,
                    status
                );

                console.log(
                    `CUSTOMER RETURN ${status.toUpperCase()} EMAIL SENT`
                );
            }
        } catch (emailError) {
            console.error(
                "CUSTOMER RETURN STATUS EMAIL FAILED:",
                emailError.message
            );
        }

        return res.status(200).json({
            success: true,
            message: "Return request updated successfully",
            returnRequest,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
