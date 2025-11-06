import express from "express";
import {
  addSubCategory,
  getSubCategories,
  updateSubCategory,
  deleteSubCategory,
  upload,
} from "../controllers/addSubCategoryController.js";

const router = express.Router();

// 📸 Multer field mapping for multiple images
const multipleUpload = upload.fields([
  { name: "image_1", maxCount: 1 },
  { name: "image_2", maxCount: 1 },
  { name: "image_3", maxCount: 1 },
  { name: "image_4", maxCount: 1 },
]);

// ✅ Routes
router.post("/", multipleUpload, addSubCategory);
router.get("/", getSubCategories);
router.put("/:id", multipleUpload, updateSubCategory);
router.delete("/:id", deleteSubCategory);

export default router;
