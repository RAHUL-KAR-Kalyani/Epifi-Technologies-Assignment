import cron from "node-cron";

import { checkAllUrls } from "../services/monitorService.js";

export const startMonitor = () => {
    cron.schedule("* * * * *", async () => {
        console.log("Running health check...");

        console.log("Cron running:", new Date());

        await checkAllUrls();
    });
};