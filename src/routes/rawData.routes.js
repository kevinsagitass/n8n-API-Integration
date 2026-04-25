import express from "express";
import * as ctrl from "../controllers/rawData.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import multer from "multer";
import { upload } from "../config/multer.js";

const router = express.Router();

router.post("/", authenticate, upload.single("file"), ctrl.upload);
router.get("/", authenticate, ctrl.list);
router.get("/:id", authenticate, ctrl.detail);
router.delete("/:id", authenticate, ctrl.remove);
router.get("/:id/download", authenticate, ctrl.download);
router.patch("/:id/output-path", authenticate, ctrl.updateOutput);

export default router;
