import multer, { FileFilterCallback } from "multer";
import fs from "fs";
import { Request } from "express";
import path from "path";
import CustomError from "../utils/customError.util.js";

//** multerUpload function to configure and return a multer upload instance
const multerUpload = () => {

    //* upload directory path
    const upload_dir = "uploads/";

    //* maximum file size limit for uploads
    const max_file_size = 5 * 1024 * 1024; // 5MB

    const allowed_exts = [
        ".png",
        ".jpg",
        ".jpeg",
        ".gif",
        ".webp",
        ".svg",
        ".pdf"
    ]

    const allowed_mime_types = [
        "image/png",
        "image/jpg",
        "image/jpeg",
        "image/gif",
        "image/webp",
        "image/svg+xml",
        "application/pdf"
    ];

    //* check if the upload directory exists, if not create it
    if(!fs.existsSync(upload_dir)){
        fs.mkdirSync(upload_dir, { recursive: true });
    }

    //* disk storage configuration for multer
    const storage = multer.diskStorage({
      destination: function (_req, _file, cb) {
        cb(null, upload_dir);
      },
      filename: function (_req, file, cb) {
        const file_name = Date.now() + "-" + file.originalname;
        cb(null, file_name);
      },
    });
    

    //* file filter function to validate uploaded files
    const fileFilter = (_:Request, file: Express.Multer.File, cb: FileFilterCallback) => {

        //* filter files exts
        const file_ext = path.extname(file.originalname);

        //* check if the file extension is allowed
        if(!allowed_exts.includes(file_ext)){
            cb(new CustomError(`Invalid file type.only ${allowed_exts.join(", ")} are allowed`, 400));
            return;
        }

        //* filter files mime types
        if(!allowed_mime_types.includes(file.mimetype)){
            cb(new CustomError(`Invalid file type.only ${allowed_mime_types.join(", ")} are allowed`, 400));
            return;
        }

        cb(null, true);
    }
    //* multer upload instance
    const upload = multer({ storage, fileFilter, limits: { fileSize: max_file_size } });
    return upload;
}

export default multerUpload;