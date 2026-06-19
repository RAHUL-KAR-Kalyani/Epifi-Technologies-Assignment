import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import urlRoutes from "./routes/urlRoutes.js";
import { startMonitor } from "./cron/monitorCron.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 8000;

app.use("/api/urls", urlRoutes);
app.use("/", (req, res) => {
    res.send("API is running...");
});

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");

        startMonitor();

        app.listen(PORT, () => {
            console.log(`Server Running http://localhost:${PORT}`);
        });
    })
    .catch(console.error);