import multer from "multer";
import path from "path";
import fs from "fs";

const uploadPath = process.env.UPLOAD_DIR || "uploads";
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(null, uniqueName + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedExt = [".xlsx", ".xls", ".csv"];
  const ext = path.extname(file.originalname).toLowerCase();

  if (!allowedExt.includes(ext)) {
    return cb(new Error("Only Excel/CSV files allowed"), false);
  }

  cb(null, true);
};

export const upload = multer({
  storage,
  limits: { fileSize: process.env.MAX_FILE_SIZE || 10 * 1024 * 1024 }, // 10 MB Defautl
  fileFilter,
});
