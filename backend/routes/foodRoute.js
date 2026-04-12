import express from "express";
import { addFood ,listFood, removeFood } from "../controllers/foodController.js";

import multer from "multer"

const foodRouter = express.Router();

const storage = multer.diskStorage({
    destination:"uploads/",
    filename : (req,file,cb)=>{
        return cb(null,`${Date.now()}${file.originalname}`)
    }
})

const upload = multer({storage})

foodRouter.post("/add", (req, res, next) => {
  upload.single("image")(req, res, function (err) {
    if (err) {
      console.log("MULTER ERROR:", err);
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
    next();
  });
}, addFood);
foodRouter.get("/list",listFood)
foodRouter.post("/remove",removeFood)


export default foodRouter ; 