import MonitoredUrl from "../models/MonitoredUrl.js";

export const createUrl = async (req, res) => {
    try {
        const { url} = req.body;

        const newUrl = await MonitoredUrl.create({
            url
        });

        res.status(201).json(newUrl);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const getUrls = async (req, res) => {
    try {
        const urls = await MonitoredUrl.find();

        res.json(urls);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};