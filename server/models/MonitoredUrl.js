import mongoose from "mongoose";

const monitoredUrlSchema = new mongoose.Schema(
    {
        url: {
            type: String,
            required: true,
            unique: true,
        },

        currentStatus: {
            type: String,
            enum: ["UP", "DOWN"],
            default: "DOWN",
        },

        lastResponseTime: {
            type: Number,
            default: null,
        },

        lastChecked: {
            type: Date,
            default: null,
        },
    },
    { timestamps: true }
);

export default mongoose.model("MonitoredUrl", monitoredUrlSchema);