import multer from "multer";
import fs from "fs";

//** multerUpload function to configure and return a multer upload instance
const multerUpload = () => {

    //* upload directory path
    const upload_dir = "uploads/";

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
    
    //* multer upload instance
    const upload = multer({ storage });
    return upload;
}

export default multerUpload;