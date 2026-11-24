import express from "express";
import multer from "multer";
import { addFood, listFood } from "../controllers/foodController.js";

const router = express.Router();

const filename = (req,file,cb) =>{
    cb(null,`${Date.now()}${file.originalname}`)
}

const storage = multer.diskStorage({
    destination : "uploads",
    filename : filename
})
const upload = multer({storage});

router.post("/add",upload.single("image"),addFood);
router.get("/list",listFood)

export default router;

