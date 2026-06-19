import express from "express";
import {
    createUrl,
    getUrls,
} from "../controllers/urlController.js";

const router = express.Router();

router.post("/", createUrl);
router.get("/", getUrls);

export default router;