import axios from "axios";

import MonitoredUrl from "../models/MonitoredUrl.js";
import HealthCheck from "../models/HealthCheck.js";

export const checkAllUrls = async () => {
    const urls = await MonitoredUrl.find();

    for (const item of urls) {
        console.log("Checking URL:", item.url);
        const startTime = Date.now();

        try {
            const response = await axios.get(item.url, {
                timeout: 10000,
            });

            console.log("UP:", item.url);

            const responseTime = Date.now() - startTime;

            item.currentStatus = "UP";
            item.lastResponseTime = responseTime;
            item.lastChecked = new Date();

            await item.save();

            await HealthCheck.create({
                urlId: item._id,
                status: "UP",
                statusCode: response.status,
                responseTime,
            });
        } catch (error) {
            console.log("================================");
            console.log("URL:", item.url);
            console.log("ERROR:", error);
            console.log("MESSAGE:", error.message);
            console.log("================================");

            item.currentStatus = "DOWN";
            item.lastResponseTime = null;
            item.lastChecked = new Date();

            await item.save();

            await HealthCheck.create({
                urlId: item._id,
                status: "DOWN",
                statusCode: 0,
                responseTime: 0,
            });
        }
    }
};