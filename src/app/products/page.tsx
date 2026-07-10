"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { PRODUCTS, Product } from "@/data/products";
import { PRODUCTS_BANNER } from "@/data/productsBanner";
import styles from "./Product.module.css";

const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "necklace", label: "Necklaces" },
  { key: "wallet", label: "Wallets" },
  { key: "bracelet", label: "Bracelets" },
  { key: "steel", label: "Steel" },
  { key: "gothic", label: "Gothic" },
  { key: "bagsPurses", label: "Bags & Purses" },
  { key: "rings", label: "Rings" },
  { key: "belts", label: "Belts" },
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const router = useRouter();

  const filteredProducts = PRODUCTS.filter((product) => {
    if (selectedCategory === "all") return true;
    return product.categories.includes(selectedCategory);
  });

  const handleCardClick = (productId: string) => {
    router.push(`/product/${productId}`);
  };

  return (
    <main className={styles.productsMain}>
      {/* 🌄 Gorgeous Full-Bleed Products Header Banner */}
      <div className={styles.productsBanner} style={{ backgroundImage: `url(${PRODUCTS_BANNER.image})` }}>
        <div className={styles.bannerOverlay}></div>
        <div className={styles.bannerContent}>
          <h1>{PRODUCTS_BANNER.title}</h1>
          <p>{PRODUCTS_BANNER.description}</p>
        </div>
      </div>

      <div className="container" style={{ padding: "20px 0" }}>
        {/* Category Bar */}
        <nav className={styles.categoryBar}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              className={`${styles.catBtn} ${
                selectedCategory === cat.key ? styles.activeCatBtn : ""
              }`}
              onClick={() => setSelectedCategory(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </nav>

        {/* Product Grid */}
        <section className={styles.productGrid}>
          {filteredProducts.map((product) => {
            const mainImage = product.images?.[0] || "/images/placeholder.jpg";
            return (
              <article
                key={product.id}
                className={styles.productCard}
                onClick={() => handleCardClick(product.id)}
              >
                <div className={styles.imageWrap}>
                  <Image
                    src={mainImage}
                    alt={product.title}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 360px"
                    className={styles.productImage}
                  />
                </div>

                <div className={styles.cardBody}>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>

                  <div className={styles.meta}>
                    {product.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.etsyBtn}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img
                      src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAMAAABF0y+mAAAAdVBMVEXzZAP1ZAD1YgD1XgD3gz32fDL2dij2cSP4kFT1bSL////83M31XQD0VgD2eyz+6+L4kVv2agD2bAD80br80sP1WgD3i1f7zbr5qHz6sY76tZD7ybP+7uf7vp74lWP2dzT4nXD5r4b++PT5pnr2f0P2gkz1aBW6vmIYAAAAyElEQVR4AaXSRQKDQAxA0ZKgaabuuN7/hrhb7W8fjG/Wkxb7CKEf4gA3sqJqdaqi69BDMGjQlvt/gtjtiQ7HotOZLtfhgsSF6IbljOoEryVW3+3vY7zXCICPJ84jv56IpfXRrOYUlp0vdQYdTXU98ufR2lsBUYiz6LlR7C/9mc+JwnoNsb9aDB2UcGmfmJt3x6UTkq5787qErJPPPYSr2BK9RJli0QE7hOQcUFGQR3ky9NH2H2Hdw/dfSQ8lYMY2ZobV1/cvrpYBWw4RxEG5YpkAAAAASUVORK5CYII="
                      alt="Etsy Logo"
                    />
                    <span>View on Etsy</span>
                  </a>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
