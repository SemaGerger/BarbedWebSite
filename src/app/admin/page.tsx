"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  saveProduct,
  deleteProduct,
  checkAuthStatus,
  loginAction,
  logoutAction,
  getProducts,
  getHeroSlides,
  saveHeroSlides,
  getStyles,
  saveStyles,
  getProductsBanner,
  saveProductsBanner,
} from "./actions";
import { Product } from "@/data/products";
import { HeroSlide } from "@/data/heroSlides";
import { StyleInfo } from "@/data/styles";
import { ProductsBannerInfo } from "@/data/productsBanner";
import styles from "./Admin.module.css";

export default function AdminPage() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [loginPassword, setLoginPassword] = useState("");

  // 🗂️ Active Dashboard Tab
  const [activeTab, setActiveTab] = useState<"products" | "slides" | "styles" | "banner">("products");

  // State Lists
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [slidesList, setSlidesList] = useState<HeroSlide[]>([]);
  const [stylesListLocal, setStylesListLocal] = useState<StyleInfo[]>([]);
  const [bannerInfo, setBannerInfo] = useState<ProductsBannerInfo>({ title: "", description: "", image: "" });

  // Forms
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  // Product Form Fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<string[]>([""]);
  const [categories, setCategories] = useState("");
  const [link, setLink] = useState("");
  const [bestSeller, setBestSeller] = useState(false);

  // Status Alerts
  const [alert, setAlert] = useState<{ type: "success" | "error" | "info"; message: string } | null>(null);

  // 1. Initial auth state and list loading
  useEffect(() => {
    async function initAuth() {
      try {
        const auth = await checkAuthStatus();
        setIsAuthorized(auth);
        if (auth) {
          await loadAllData();
        }
      } catch (err) {
        console.error("Auth initialization failed:", err);
      } finally {
        setCheckingAuth(false);
      }
    }
    initAuth();
  }, []);

  const loadAllData = async () => {
    try {
      const [list, slides, stylesList, banner] = await Promise.all([
        getProducts(),
        getHeroSlides(),
        getStyles(),
        getProductsBanner(),
      ]);
      setProductsList(list);
      setSlidesList(slides);
      setStylesListLocal(stylesList);
      setBannerInfo(banner);
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
      showAlert("error", "Failed to retrieve some dashboard data streams from disk.");
    }
  };

  const showAlert = (type: "success" | "error" | "info", message: string) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 5000);
  };

  // Handle Login Submit
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginPassword) return;

    setCheckingAuth(true);
    const res = await loginAction(loginPassword);
    setCheckingAuth(false);

    if (res.success) {
      setIsAuthorized(true);
      await loadAllData();
      setLoginPassword("");
      showAlert("success", "Authenticated successfully. Welcome!");
    } else {
      showAlert("error", res.error || "Authentication failed.");
    }
  };

  // Handle Logout
  const handleLogout = async () => {
    await logoutAction();
    setIsAuthorized(false);
    setIsFormOpen(false);
    setProductsList([]);
    setSlidesList([]);
    setStylesListLocal([]);
    setBannerInfo({ title: "", description: "", image: "" });
    showAlert("info", "Logged out successfully.");
  };

  // Product Handlers
  const handleOpenNewForm = () => {
    setEditingProductId(null);
    setTitle("");
    setDescription("");
    setImages([""]);
    setCategories("leather");
    setLink("");
    setBestSeller(false);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (product: Product) => {
    setEditingProductId(product.id);
    setTitle(product.title);
    setDescription(product.description);
    setImages(product.images.length > 0 ? product.images : [""]);
    setCategories(product.categories.join(", "));
    setLink(product.link);
    setBestSeller(product.bestSeller);
    setIsFormOpen(true);
  };

  const handleAddImageField = () => {
    setImages([...images, ""]);
  };

  const handleRemoveImageField = (idx: number) => {
    if (images.length === 1) {
      setImages([""]);
    } else {
      setImages(images.filter((_, i) => i !== idx));
    }
  };

  const handleImageChange = (idx: number, val: string) => {
    const updated = [...images];
    updated[idx] = val;
    setImages(updated);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !link.trim()) {
      showAlert("error", "Please fill in all required fields.");
      return;
    }

    const categoriesArray = categories
      .split(",")
      .map((c) => c.trim().toLowerCase())
      .filter(Boolean);

    const productPayload = {
      title: title.trim(),
      description: description.trim(),
      images: images.map((img) => img.trim()).filter(Boolean),
      categories: categoriesArray,
      link: link.trim(),
      bestSeller,
    };

    const res = await saveProduct(productPayload, editingProductId || undefined);

    if (res.success && res.product) {
      showAlert(
        "success",
        editingProductId
          ? `Product "${res.product.title}" updated successfully! Hot-reloading...`
          : `Product "${res.product.title}" created successfully! Hot-reloading...`
      );

      const updatedList = [...productsList];
      if (editingProductId) {
        const idx = updatedList.findIndex((p) => p.id === editingProductId);
        if (idx !== -1) updatedList[idx] = res.product;
      } else {
        updatedList.push(res.product);
      }
      setProductsList(updatedList);
      setIsFormOpen(false);
    } else {
      showAlert("error", res.error || "Failed to save product.");
    }
  };

  const handleDeleteProduct = async (productId: string, productName: string) => {
    if (!confirm(`Are you sure you want to delete "${productName}"?`)) {
      return;
    }

    const res = await deleteProduct(productId);
    if (res.success) {
      showAlert("success", `Product "${productName}" deleted successfully! Hot-reloading...`);
      setProductsList(productsList.filter((p) => p.id !== productId));
    } else {
      showAlert("error", res.error || "Failed to delete product.");
    }
  };

  // 🌄 Slider Handlers
  const handleSaveSlides = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await saveHeroSlides(slidesList);
    if (res.success) {
      showAlert("success", "Homepage slider configuration updated successfully!");
    } else {
      showAlert("error", res.error || "Failed to save slider configuration.");
    }
  };

  const handleAddSlide = () => {
    setSlidesList([...slidesList, { image: "", alt: "" }]);
  };

  const handleRemoveSlide = (idx: number) => {
    if (slidesList.length === 1) {
      showAlert("error", "At least one slider image is required.");
      return;
    }
    setSlidesList(slidesList.filter((_, i) => i !== idx));
  };

  const handleSlideChange = (idx: number, field: "image" | "alt", val: string) => {
    const updated = [...slidesList];
    updated[idx] = { ...updated[idx], [field]: val };
    setSlidesList(updated);
  };

  // 🏷️ Styles Categories Handlers
  const handleSaveStylesLocal = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await saveStyles(stylesListLocal);
    if (res.success) {
      showAlert("success", "Homepage styles categories updated successfully!");
    } else {
      showAlert("error", res.error || "Failed to save categories.");
    }
  };

  const handleStyleLocalChange = (idx: number, field: keyof StyleInfo, val: string) => {
    const updated = [...stylesListLocal];
    updated[idx] = { ...updated[idx], [field]: val } as StyleInfo;
    setStylesListLocal(updated);
  };

  // 🌄 Products Banner Handlers
  const handleSaveBannerLocal = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await saveProductsBanner(bannerInfo);
    if (res.success) {
      showAlert("success", "Products page banner configurations saved successfully!");
    } else {
      showAlert("error", res.error || "Failed to save banner configurations.");
    }
  };

  const handleBannerChange = (field: keyof ProductsBannerInfo, val: string) => {
    setBannerInfo({ ...bannerInfo, [field]: val });
  };

  // Loading authorization status
  if (checkingAuth && !isAuthorized) {
    return (
      <div className={styles.loginWrapper}>
        <div className={styles.loginCard} style={{ textAlign: "center" }}>
          <h2>Checking Access...</h2>
          <p style={{ color: "var(--fg-secondary)" }}>Verifying secure session credentials.</p>
        </div>
      </div>
    );
  }

  // 🔐 Render Login Form if not authorized
  if (!isAuthorized) {
    return (
      <main className={styles.adminContainer}>
        {alert && (
          <div className={`${styles.alert} ${styles.alertError}`} style={{ margin: "20px auto", maxWidth: "400px" }}>
            {alert.message}
          </div>
        )}

        <div className={styles.loginWrapper}>
          <div className={styles.loginCard}>
            <h2>Admin Login</h2>
            <p style={{ color: "var(--fg-secondary)", fontSize: "0.85rem", textAlign: "center", marginTop: "-10px" }}>
              Enter the master password to manage inventory.
            </p>
            <form onSubmit={handleLoginSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Password</label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className={styles.input}
                  placeholder="••••••••"
                  required
                />
              </div>
              <button type="submit" className={styles.loginBtn}>
                Authenticate
              </button>
            </form>
          </div>
        </div>
      </main>
    );
  }

  // 🔓 Render Dashboard Panel if authorized
  return (
    <main className={styles.adminContainer}>
      <header className={styles.adminHeader}>
        <div>
          <h1 style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            Barbed Craft Panel
            <span style={{ fontSize: "0.75rem", backgroundColor: "#e2e8f0", color: "#475569", padding: "4px 8px", borderRadius: "999px", fontFamily: "var(--font-sans)", fontWeight: "bold" }}>
              SECURED
            </span>
          </h1>
          <p style={{ color: "var(--fg-secondary)", fontSize: "0.9rem", marginTop: "4px" }}>
            Manage inventory and page components. Changes sync locally to your data files.
          </p>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {activeTab === "products" && !isFormOpen && (
            <button onClick={handleOpenNewForm} className={styles.addBtn}>
              + Add Product
            </button>
          )}
          <button
            onClick={handleLogout}
            className={styles.cancelBtn}
            style={{ borderColor: "#fc8181", color: "#e53e3e" }}
          >
            Logout
          </button>
        </div>
      </header>

      {/* Alert Notices */}
      {alert && (
        <div
          className={`${styles.alert} ${
            alert.type === "success"
              ? styles.alertSuccess
              : alert.type === "error"
              ? styles.alertError
              : styles.alertInfo
          }`}
        >
          {alert.message}
        </div>
      )}

      {/* 🗂️ Dashboard Tabs Navigation */}
      <nav className={styles.tabNav}>
        <button
          onClick={() => { setActiveTab("products"); setIsFormOpen(false); }}
          className={`${styles.tabBtn} ${activeTab === "products" ? styles.activeTabBtn : ""}`}
        >
          📦 Products Inventory
        </button>
        <button
          onClick={() => { setActiveTab("slides"); setIsFormOpen(false); }}
          className={`${styles.tabBtn} ${activeTab === "slides" ? styles.activeTabBtn : ""}`}
        >
          🌄 Home Slider
        </button>
        <button
          onClick={() => { setActiveTab("styles"); setIsFormOpen(false); }}
          className={`${styles.tabBtn} ${activeTab === "styles" ? styles.activeTabBtn : ""}`}
        >
          🏷️ Styles Collage
        </button>
        <button
          onClick={() => { setActiveTab("banner"); setIsFormOpen(false); }}
          className={`${styles.tabBtn} ${activeTab === "banner" ? styles.activeTabBtn : ""}`}
        >
          📰 Products Banner
        </button>
      </nav>

      {/* TAB 1: Products Inventory */}
      {activeTab === "products" && (
        <>
          {isFormOpen && (
            <section className={styles.formSection}>
              <h2>{editingProductId ? "Edit Product" : "New Product Details"}</h2>
              <form onSubmit={handleSaveProduct}>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Product Title *</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className={styles.input}
                      placeholder="e.g. Vintage Leather Bracelet"
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Etsy Purchase Link *</label>
                    <input
                      type="url"
                      value={link}
                      onChange={(e) => setLink(e.target.value)}
                      className={styles.input}
                      placeholder="https://www.etsy.com/listing/..."
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Categories * (comma separated)</label>
                    <input
                      type="text"
                      value={categories}
                      onChange={(e) => setCategories(e.target.value)}
                      className={styles.input}
                      placeholder="e.g. bracelet, leather, gothic"
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.checkboxGroup}>
                      <input
                        type="checkbox"
                        checked={bestSeller}
                        onChange={(e) => setBestSeller(e.target.checked)}
                        className={styles.checkbox}
                      />
                      <span className={styles.label}>Feature as Best Seller</span>
                    </label>
                  </div>

                  <div className={styles.formGroupFull}>
                    <label className={styles.label}>Product Description *</label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className={styles.textarea}
                      placeholder="Enter full descriptive paragraphs..."
                      required
                    />
                  </div>

                  <div className={styles.formGroupFull}>
                    <label className={styles.label}>Product Image URLs *</label>
                    {images.map((imgUrl, idx) => (
                      <div key={idx} style={{ display: "flex", gap: "10px", marginBottom: "8px" }}>
                        <input
                          type="url"
                          value={imgUrl}
                          onChange={(e) => handleImageChange(idx, e.target.value)}
                          className={styles.input}
                          style={{ flexGrow: 1 }}
                          placeholder="https://image-hosting.com/photo.jpg"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImageField(idx)}
                          className={styles.cancelBtn}
                          style={{ padding: "8px 16px" }}
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={handleAddImageField}
                      className={styles.addBtn}
                      style={{
                        alignSelf: "flex-start",
                        padding: "8px 16px",
                        marginTop: "4px",
                        backgroundColor: "transparent",
                        color: "var(--fg-primary)",
                      }}
                    >
                      + Add Another Image URL
                    </button>
                  </div>
                </div>

                <div className={styles.formActions}>
                  <button type="button" onClick={() => setIsFormOpen(false)} className={styles.cancelBtn}>
                    Cancel
                  </button>
                  <button type="submit" className={styles.saveBtn}>
                    Save Product
                  </button>
                </div>
              </form>
            </section>
          )}

          <section className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ width: "80px" }}>Image</th>
                  <th>Product Title</th>
                  <th>Categories</th>
                  <th>Status</th>
                  <th style={{ width: "160px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {productsList.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: "center", color: "var(--fg-secondary)" }}>
                      No products found. Add a product to get started.
                    </td>
                  </tr>
                ) : (
                  productsList.map((product) => {
                    const thumb = product.images?.[0] || "/images/placeholder.jpg";
                    return (
                      <tr key={product.id} className={styles.productRow}>
                        <td>
                          <div className={styles.productThumb}>
                            <Image src={thumb} alt={product.title} fill sizes="50px" style={{ objectFit: "cover" }} />
                          </div>
                        </td>
                        <td>
                          <div className={styles.rowTitle}>{product.title}</div>
                          <div style={{ fontSize: "0.8rem", color: "var(--fg-secondary)" }}>id: {product.id}</div>
                        </td>
                        <td>
                          <div className={styles.rowCats}>
                            {product.tags.map((tag) => (
                              <span key={tag} className={styles.catBadge}>
                                {tag}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td>
                          {product.bestSeller && <span className={styles.bestSellerBadge}>Best Seller</span>}
                        </td>
                        <td>
                          <div className={styles.rowActions}>
                            <button onClick={() => handleOpenEditForm(product)} className={styles.editLink}>
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product.id, product.title)}
                              className={styles.deleteLink}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </section>
        </>
      )}

      {/* TAB 2: Home Slider Configuration */}
      {activeTab === "slides" && (
        <section className={styles.dashboardSection}>
          <h2>Home Slider Configuration</h2>
          <p className={styles.sectionDesc}>Manage the fullscreen background sliding images rotating on the homepage hero section.</p>
          <form onSubmit={handleSaveSlides}>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {slidesList.map((slide, idx) => (
                <div key={idx} className={styles.slideEditorCard}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <span style={{ fontWeight: "bold", fontSize: "0.95rem" }}>Slide #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSlide(idx)}
                      className={styles.cancelBtn}
                      style={{ padding: "4px 12px", fontSize: "0.8rem", color: "#e53e3e", borderColor: "#fc8181" }}
                    >
                      Remove
                    </button>
                  </div>
                  <div className={styles.formGrid}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Cover Image URL</label>
                      <input
                        type="url"
                        value={slide.image}
                        onChange={(e) => handleSlideChange(idx, "image", e.target.value)}
                        className={styles.input}
                        placeholder="https://r.resimlink.com/..."
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Alt Description Text</label>
                      <input
                        type="text"
                        value={slide.alt}
                        onChange={(e) => handleSlideChange(idx, "alt", e.target.value)}
                        className={styles.input}
                        placeholder="e.g. Handmade Leather Bracelet"
                        required
                      />
                    </div>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddSlide}
                className={styles.addBtn}
                style={{
                  alignSelf: "flex-start",
                  padding: "8px 16px",
                  backgroundColor: "transparent",
                  color: "var(--fg-primary)",
                }}
              >
                + Add Another Slide
              </button>
            </div>
            <div className={styles.formActions} style={{ marginTop: "30px" }}>
              <button type="submit" className={styles.saveBtn}>
                Save Slider Configuration
              </button>
            </div>
          </form>
        </section>
      )}

      {/* TAB 3: Styles Collage Categories */}
      {activeTab === "styles" && (
        <section className={styles.dashboardSection}>
          <h2>Styles Grid Categories Configuration</h2>
          <p className={styles.sectionDesc}>Update titles, cover photos, and descriptions inside the collage cells on the homepage.</p>
          <form onSubmit={handleSaveStylesLocal}>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {stylesListLocal.map((styleItem, idx) => (
                <div key={styleItem.id} className={styles.slideEditorCard}>
                  <div style={{ marginBottom: "12px", borderBottom: "1px dashed var(--border-dashed)", paddingBottom: "8px" }}>
                    <span style={{ fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px", fontSize: "0.85rem", color: "var(--leather-brown-light)" }}>
                      {styleItem.id} Category Card
                    </span>
                  </div>
                  <div className={styles.formGrid}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Category Title</label>
                      <input
                        type="text"
                        value={styleItem.title}
                        onChange={(e) => handleStyleLocalChange(idx, "title", e.target.value)}
                        className={styles.input}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Cover Image URL</label>
                      <input
                        type="url"
                        value={styleItem.image}
                        onChange={(e) => handleStyleLocalChange(idx, "image", e.target.value)}
                        className={styles.input}
                        required
                      />
                    </div>
                    <div className={styles.formGroupFull}>
                      <label className={styles.label}>Short Hero Description</label>
                      <textarea
                        value={styleItem.heroText}
                        onChange={(e) => handleStyleLocalChange(idx, "heroText", e.target.value)}
                        className={styles.textarea}
                        style={{ minHeight: "80px" }}
                        required
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.formActions} style={{ marginTop: "30px" }}>
              <button type="submit" className={styles.saveBtn}>
                Save Categories Settings
              </button>
            </div>
          </form>
        </section>
      )}

      {/* TAB 4: Products Page Banner */}
      {activeTab === "banner" && (
        <section className={styles.dashboardSection}>
          <h2>Products Page Banner Settings</h2>
          <p className={styles.sectionDesc}>Configure the title, description, and cover background image of the Products Page header banner.</p>
          <form onSubmit={handleSaveBannerLocal}>
            <div className={styles.formGrid}>
              <div className={styles.formGroupFull}>
                <label className={styles.label}>Banner Title</label>
                <input
                  type="text"
                  value={bannerInfo.title}
                  onChange={(e) => handleBannerChange("title", e.target.value)}
                  className={styles.input}
                  placeholder="e.g. Vault of Artifacts"
                  required
                />
              </div>
              <div className={styles.formGroupFull}>
                <label className={styles.label}>Cover Background Image URL</label>
                <input
                  type="url"
                  value={bannerInfo.image}
                  onChange={(e) => handleBannerChange("image", e.target.value)}
                  className={styles.input}
                  placeholder="https://r.resimlink.com/..."
                  required
                />
              </div>
              <div className={styles.formGroupFull}>
                <label className={styles.label}>Banner Description Text</label>
                <textarea
                  value={bannerInfo.description}
                  onChange={(e) => handleBannerChange("description", e.target.value)}
                  className={styles.textarea}
                  style={{ minHeight: "100px" }}
                  placeholder="Enter banner description text..."
                  required
                />
              </div>
            </div>
            <div className={styles.formActions} style={{ marginTop: "30px" }}>
              <button type="submit" className={styles.saveBtn}>
                Save Banner Settings
              </button>
            </div>
          </form>
        </section>
      )}
    </main>
  );
}
