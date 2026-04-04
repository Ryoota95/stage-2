import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: "src/uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

export const upload = multer({storage,limits: {fileSize: 1024 * 1024 * 2,},
  fileFilter: (req, file, cb) => {
    const allowed = ["image/png", "image/jpeg", "image/jpg"];

    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("file harus gambar"));
    }

    cb(null, true);
  },
});