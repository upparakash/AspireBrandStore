import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AddSubCategory.css";

const AddSubCategory = () => {
const BASE_URL = import.meta.env.VITE_API_URL;  // ✅ Using ENV

  const [formData, setFormData] = useState({
    productCategory: "",
    subCategaryname: "",
    price: "",
    material: "",
    sku: "",
    brand: "",
    description: "",
    gender: "",
    image_1: null,
    image_2: null,
    image_3: null,
    image_4: null,
  });

  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // ✅ Fetch all categories
  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/productCategories`);
      setCategories(res.data);
    } catch (error) {
      console.error("❌ Error fetching categories:", error);
    }
  };

  // ✅ Fetch all subcategories
  const fetchSubCategories = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/subcategories`);
      setSubCategories(res.data);
    } catch (error) {
      console.error("❌ Error fetching subcategories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchSubCategories();
  }, []);

  // ✅ Handle Input
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // ✅ Submit Add / Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value) form.append(key, value);
    });

    try {
      if (editingId) {
        await axios.put(`${BASE_URL}/api/subcategories/${editingId}`, form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("✅ Subcategory updated successfully");
      } else {
        await axios.post(`${BASE_URL}/api/subcategories`, form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("✅ Subcategory added successfully");
      }

      setFormData({
        productCategory: "",
        subCategaryname: "",
        price: "",
        material: "",
        sku: "",
        brand: "",
        description: "",
        gender: "",
        image_1: null,
        image_2: null,
        image_3: null,
        image_4: null,
      });
      setEditingId(null);
      fetchSubCategories();
    } catch (error) {
      console.error("❌ Error submitting subcategory:", error);
      alert(error.response?.data?.message || "Something went wrong!");
    }
  };

  // ✅ Edit
  const handleEdit = (subcategory) => {
    setEditingId(subcategory.id);
    setFormData({
      productCategory: subcategory.productCategory,
      subCategaryname: subcategory.subCategaryname,
      price: subcategory.price,
      material: subcategory.material,
      sku: subcategory.sku,
      brand: subcategory.brand,
      description: subcategory.description,
      gender: subcategory.gender,
      image_1: null,
      image_2: null,
      image_3: null,
      image_4: null,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ✅ Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this subcategory?")) return;
    try {
      await axios.delete(`${BASE_URL}/api/subcategories/${id}`);
      alert("🗑️ Subcategory deleted successfully");
      fetchSubCategories();
    } catch (error) {
      console.error("❌ Error deleting subcategory:", error);
    }
  };

  return (
    <div className="subcategory-container">
      <h2 className="subcategory-title">
        {editingId ? "Update Sub Category" : "Add Sub Category"}
      </h2>

      <form className="subcategory-form" onSubmit={handleSubmit}>
        <div className="subcategory-row">
          <div className="subcategory-field">
            <label>Product Category</label>
            <select
              name="productCategory"
              value={formData.productCategory}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.categoryname || cat.productCategory}>
                  {cat.categoryname || cat.productCategory}
                </option>
              ))}
            </select>
          </div>

          <div className="subcategory-field">
            <label>Sub Category Name</label>
            <input
              type="text"
              name="subCategaryname"
              value={formData.subCategaryname}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="subcategory-gap"></div>

        <div className="subcategory-row">
          <div className="subcategory-field">
            <label>Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
            />
          </div>
          <div className="subcategory-field">
            <label>Material</label>
            <input
              type="text"
              name="material"
              value={formData.material}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="subcategory-gap"></div>

        <div className="subcategory-row">
          <div className="subcategory-field">
            <label>SKU</label>
            <input
              type="text"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              required
            />
          </div>
          <div className="subcategory-field">
            <label>Brand</label>
            <input
              type="text"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="subcategory-gap"></div>

        <div className="subcategory-row">
          <div className="subcategory-field">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>
          <div className="subcategory-field">
            <label>Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Unisex">Unisex</option>
              <option value="Kids">Kids</option>
            </select>
          </div>
        </div>

        <div className="subcategory-gap"></div>

        <div className="subcategory-row">
          <div className="subcategory-field">
            <label>Image 1</label>
            <input type="file" name="image_1" onChange={handleChange} />
          </div>
          <div className="subcategory-field">
            <label>Image 2</label>
            <input type="file" name="image_2" onChange={handleChange} />
          </div>
        </div>

        <div className="subcategory-row">
          <div className="subcategory-field">
            <label>Image 3</label>
            <input type="file" name="image_3" onChange={handleChange} />
          </div>
          <div className="subcategory-field">
            <label>Image 4</label>
            <input type="file" name="image_4" onChange={handleChange} />
          </div>
        </div>

        <button type="submit" className="subcategory-btn">
          {editingId ? "Update" : "Submit"}
        </button>
      </form>

      {/* 🟢 Display All Subcategories */}
      <div className="subcategory-list">
        <h3>Existing Subcategories</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Category</th>
              <th>Name</th>
              <th>Price</th>
              <th>SKU</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {subCategories.map((sub) => (
              <tr key={sub.id}>
                <td>{sub.id}</td>
                <td>{sub.productCategory}</td>
                <td>{sub.subCategaryname}</td>
                <td>{sub.price}</td>
                <td>{sub.sku}</td>
                <td>
                  <button onClick={() => handleEdit(sub)}>Edit</button>
                  <button onClick={() => handleDelete(sub.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AddSubCategory;
