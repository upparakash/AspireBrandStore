import db from "../db.js";
import multer from "multer";
import path from "path";

// 📸 Set up multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    console.log("🗂️ Saving files to uploads/");
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    console.log("📸 Uploaded file name:", file.fieldname + "-" + uniqueSuffix);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});

export const upload = multer({ storage });

// ✅ ADD Sub Category (POST)
export const addSubCategory = (req, res) => {
  // console.log("📥 Received POST /api/subcategory");

  const {
    productCategory,
    subCategaryname,
    price,
    material,
    sku,
    brand,
    description,
    gender,
  } = req.body;

  const image_1 = req.files?.image_1 ? req.files.image_1[0].filename : null;
  const image_2 = req.files?.image_2 ? req.files.image_2[0].filename : null;
  const image_3 = req.files?.image_3 ? req.files.image_3[0].filename : null;
  const image_4 = req.files?.image_4 ? req.files.image_4[0].filename : null;

  if (!productCategory || !subCategaryname || !price || !sku) {
    return res.status(400).json({
      message: "Product Category, Sub Category Name, Price, and SKU are required",
    });
  }

  // ✅ Check for duplicate subCategaryname or SKU
  const checkSql = `
    SELECT * FROM subcategories 
    WHERE LOWER(subCategaryname) = LOWER(?) OR LOWER(sku) = LOWER(?)
  `;
  db.query(checkSql, [subCategaryname, sku], (checkErr, results) => {
    if (checkErr) {
      console.error("❌ DB Check Error:", checkErr);
      return res.status(500).json({ message: "Database error", error: checkErr });
    }

    if (results.length > 0) {
      const duplicate = results[0];
      if (duplicate.subCategaryname.toLowerCase() === subCategaryname.toLowerCase()) {
        return res.status(400).json({ message: "Sub Category name already exists" });
      }
      if (duplicate.sku.toLowerCase() === sku.toLowerCase()) {
        return res.status(400).json({ message: "SKU already exists" });
      }
    }

    const sql = `
      INSERT INTO subcategories 
      (productCategory, subCategaryname, price, image_1, image_2, image_3, image_4, material, sku, brand, description, gender)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        productCategory,
        subCategaryname,
        price,
        image_1,
        image_2,
        image_3,
        image_4,
        material,
        sku,
        brand,
        description,
        gender,
      ],
      (err, result) => {
        if (err) {
          console.error("❌ DB Insert Error:", err);
          return res.status(500).json({ message: "Database error", error: err });
        }
        console.log("✅ Sub Category added successfully:", result.insertId);
        res.status(201).json({
          message: "Sub Category added successfully",
          subCategoryId: result.insertId,
        });
      }
    );
  });
};

// ✅ GET All Sub Categories
export const getSubCategories = (req, res) => {
  // console.log("📥 Received GET /api/subcategory");
  const sql = "SELECT * FROM subcategories";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ DB Fetch Error:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    console.log("✅ Fetched subcategories:", results.length);
    res.status(200).json(results);
  });
};

// ✅ UPDATE Sub Category (PUT)
export const updateSubCategory = (req, res) => {
  // console.log("📥 Received PUT /api/subcategory/:id");
  const { id } = req.params;
  const {
    productCategory,
    subCategaryname,
    price,
    material,
    sku,
    brand,
    description,
    gender,
  } = req.body;

  const image_1 = req.files?.image_1 ? req.files.image_1[0].filename : null;
  const image_2 = req.files?.image_2 ? req.files.image_2[0].filename : null;
  const image_3 = req.files?.image_3 ? req.files.image_3[0].filename : null;
  const image_4 = req.files?.image_4 ? req.files.image_4[0].filename : null;

  // ✅ Check for duplicate subCategaryname or SKU (excluding current ID)
  const checkSql = `
    SELECT * FROM subcategories 
    WHERE (LOWER(subCategaryname) = LOWER(?) OR LOWER(sku) = LOWER(?))
    AND id != ?
  `;
  db.query(checkSql, [subCategaryname, sku, id], (dupErr, dupResults) => {
    if (dupErr) {
      console.error("❌ DB Check Error:", dupErr);
      return res.status(500).json({ message: "Database error", error: dupErr });
    }

    if (dupResults.length > 0) {
      const duplicate = dupResults[0];
      if (duplicate.subCategaryname.toLowerCase() === subCategaryname.toLowerCase()) {
        return res.status(400).json({ message: "Sub Category name already exists" });
      }
      if (duplicate.sku.toLowerCase() === sku.toLowerCase()) {
        return res.status(400).json({ message: "SKU already exists" });
      }
    }

    const updateFields = [];
    const params = [];

    if (productCategory) {
      updateFields.push("productCategory = ?");
      params.push(productCategory);
    }
    if (subCategaryname) {
      updateFields.push("subCategaryname = ?");
      params.push(subCategaryname);
    }
    if (price) {
      updateFields.push("price = ?");
      params.push(price);
    }
    if (material) {
      updateFields.push("material = ?");
      params.push(material);
    }
    if (sku) {
      updateFields.push("sku = ?");
      params.push(sku);
    }
    if (brand) {
      updateFields.push("brand = ?");
      params.push(brand);
    }
    if (description) {
      updateFields.push("description = ?");
      params.push(description);
    }
    if (gender) {
      updateFields.push("gender = ?");
      params.push(gender);
    }

    if (image_1) {
      updateFields.push("image_1 = ?");
      params.push(image_1);
    }
    if (image_2) {
      updateFields.push("image_2 = ?");
      params.push(image_2);
    }
    if (image_3) {
      updateFields.push("image_3 = ?");
      params.push(image_3);
    }
    if (image_4) {
      updateFields.push("image_4 = ?");
      params.push(image_4);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ message: "No fields provided for update" });
    }

    const sql = `UPDATE subcategories SET ${updateFields.join(", ")} WHERE id = ?`;
    params.push(id);

    db.query(sql, params, (err, result) => {
      if (err) {
        console.error("❌ DB Update Error:", err);
        return res.status(500).json({ message: "Database error", error: err });
      }
      // console.log("✅ Sub Category updated successfully:", id);
      res.status(200).json({ message: "Sub Category updated successfully" });
    });
  });
};

// ✅ DELETE Sub Category
export const deleteSubCategory = (req, res) => {
  // console.log("📥 Received DELETE /api/subcategory/:id");
  const { id } = req.params;

  const sql = "DELETE FROM subcategories WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("❌ DB Delete Error:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Sub Category not found" });
    }

    // console.log("🗑️ Sub Category deleted successfully:", id);
    res.status(200).json({ message: "Sub Category deleted successfully" });
  });
};
