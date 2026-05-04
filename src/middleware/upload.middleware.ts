import path from "path";
import multer from "multer";

const storage = multer.diskStorage({
  destination: (req:any, file:any, cb:any) => {
    cb(null, "uploads/");
  },
  filename: (req:any, file:any, cb) => {
    const ext = path.extname(file.originalname); // .jpg, .png
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + ext);
  },
});

export const upload = multer({ storage });