import mongoose from "mongoose";

const healthCheckSchema = new mongoose.Schema(
    {
        urlId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "MonitoredUrl",
        },

        status: String,

        statusCode: Number,

        responseTime: Number,

        checkedAt: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true }
);

export default mongoose.model("HealthCheck", healthCheckSchema);