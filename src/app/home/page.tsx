import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/data/products";
import { STYLES } from "@/data/styles";
import HomeHero from "@/components/HomeHero";
import styles from "./Home.module.css";

export const metadata = {
  title: "BARBED | Handmade. Rusted. Real.",
  description:
    "Explore unique handcrafted leather and steel jewelry, accessories, wallets and cuffs. Built for durability, character and timeless gothic style.",
};

export default function HomePage() {
  // Get best sellers
  const bestSellers = PRODUCTS.filter((product) => product.bestSeller);

  return (
    <main className={styles.homeMain}>
      {/* Section 1: Editorial Hero Slider (Sticky parallax background, z-index 1) */}
      <HomeHero />

      {/* Section 2: Styles Grid Section (Sticky, z-index 2) */}
      <section className={styles.styleDefinition}>
        <div className={styles.styleDefinitionInner}>
          <header className={styles.styleHeader}>
            <h2>Styles</h2>
            <p>Core materials and aesthetics we work with</p>
          </header>
          <div className={styles.styleGrid}>
            {STYLES.map((style) => (
              <Link
                key={style.id}
                href={`/style/${style.id}`}
                className={`${styles.styleCard} ${styles[`styleCard_${style.id}`]}`}
              >
                <Image
                  src={style.image}
                  alt={`${style.title} Style`}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 400px"
                  className={styles.styleImage}
                />
                <div className={styles.styleOverlay}>
                  <h3>{style.title}</h3>
                  <p>{style.heroText}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Best Sellers Section (Sticky, z-index 3) */}
      <section className={styles.homeHighlight}>
        <div className="container">
          <div className={styles.homeHighlightInner}>
            <h3>Best Sellers</h3>
            <div className={styles.homeHighlightTrack}>
              {bestSellers.map((product) => {
                const mainImage = product.images?.[0] || "/images/placeholder.jpg";
                return (
                  <Link
                    key={product.id}
                    href={`/product/${product.id}`}
                    className={styles.homeHighlightItem}
                  >
                    <Image
                      src={mainImage}
                      alt={product.title}
                      fill
                      sizes="260px"
                      className={styles.highlightImage}
                    />
                    <div className={styles.highlightOverlay}>
                      <h4>{product.title}</h4>
                      <span>View Details</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
