import express from "express";
import multer from "multer";

const router = express.Router();

const filename = (req,file,cb) =>{
    cb(null,`${Date.now()}${file.originalname}`)
}

const storage = multer.diskStorage({
    destination : "uploads",
    filename : filename
})
const upload = multer({storage});

router.post();

export default router;

