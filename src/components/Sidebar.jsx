import React, { useState } from "react";
import "../pages/Dashboard.css";
import { Link } from "react-router-dom";
import { FaBars, FaBoxOpen, FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [productMenuOpen, setProductMenuOpen] = useState(false);

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-top">
        <h1 className="logo">{!collapsed && <span>My Dashboard</span>}</h1>
        <button
          className="menu-btn"
          onClick={() => setCollapsed(!collapsed)}
          title="Toggle Menu"
        >
          <FaBars />
        </button>
      </div>

      <nav>
        <Link to="/dashboard" className="nav-item active">
          🏠 {!collapsed && "Dashboard"}
        </Link>

        {/* ---- Products Menu ---- */}
        <div className="nav-item product-menu">
          <div
            className="nav-item-header"
            onClick={() => setProductMenuOpen(!productMenuOpen)}
          >
            <FaBoxOpen />
            {!collapsed && (
              <>
                <span className="menu-title">Products</span>
                {productMenuOpen ? <FaChevronUp /> : <FaChevronDown />}
              </>
            )}
          </div>

          {!collapsed && productMenuOpen && (
            <div className="submenu">
              <Link to="/add-product" className="submenu-item">
                ➕ Add Product
              </Link>
              {/* <Link to="/all-products" className="submenu-item">
                📦 All Products
              </Link> */}
              <Link to="/category" className="submenu-item">
                🗂️ AddProductCategory
              </Link>
              <Link to="/sub-category" className="submenu-item">
                🏷️ Sub-Category
              </Link>
              {/* <Link to="/DescriptionEditor" className="submenu-item">
                 DescriptionEditor
              </Link> */}
            </div>
          )}
        </div>

        <Link to="/logout" className="nav-item">
          🚪 {!collapsed && "Logout"}
        </Link>
      </nav>
    </div>
  );
}
