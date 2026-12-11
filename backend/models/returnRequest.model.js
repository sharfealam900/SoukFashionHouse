
import mongoose from "mongoose";

const returnRequestSchema = new mongoose.Schema(
    {
        order: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order",
            required: true,
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },

        itemIndex: {
            type: Number,
            required: true,
            min: 0,
        },

        productName: {
            type: String,
            required: true,
            trim: true,
        },

        size: {
            type: Number,
            default: null,
        },

        color: {
            type: String,
            default: "",
        },

        quantity: {
            type: Number,
            required: true,
            min: 1,
        },

        price: {
            type: Number,
            required: true,
            min: 0,
        },

        reason: {
            type: String,
            required: true,
            enum: [
                "Different from images or description",
                "Damaged or defective product",
                "Wrong product received",
                "Wrong size or fitting issue",
                "Product quality not as expected",
                "Colour or design differs",
                "Product does not suit me",
                "Incomplete order received",
                "Other",
            ],
        },

        description: {
            type: String,
            default: "",
            maxlength: 1000,
        },

        images: [
            {
                url: {
                    type: String,
                    required: true,
                },
                public_id: {
                    type: String,
                    required: true,
                },
            },
        ],

        status: {
            type: String,
            enum: [
                "Pending",
                "Approved",
                "Rejected",
                "Received",
                "Refunded",
            ],
            default: "Pending",
        },

        adminNote: {
            type: String,
            default: "",
            maxlength: 1000,
        },

        refundAmount: {
            type: Number,
            default: 0,
            min: 0,
        },

        requestedAt: {
            type: Date,
            default: Date.now,
        },

        resolvedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

returnRequestSchema.index(
    { order: 1, itemIndex: 1 },
    { unique: true }
);

returnRequestSchema.index({
    user: 1,
    createdAt: -1,
});

returnRequestSchema.index({
    status: 1,
    createdAt: -1,
});

export default mongoose.model("ReturnRequest", returnRequestSchema);
