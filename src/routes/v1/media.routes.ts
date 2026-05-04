import { Router } from "express";
import multer from "multer";
import { authenticate } from "../../middleware/auth.middleware";
import { uploadMediaController, getMediaController } from "../../controllers/media.controller";

const router = Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", authenticate, upload.single("file"), uploadMediaController);
router.get("/", authenticate, getMediaController);

export default router;