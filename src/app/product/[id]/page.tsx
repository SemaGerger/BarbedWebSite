import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import styles from "./ProductDetail.module.css";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return {
      title: "Product Not Found | BARBED",
    };
  }

  return {
    title: `${product.title} | BARBED LEATHER STYLE`,
    description: product.description.substring(0, 155) + "...",
    openGraph: {
      title: `${product.title} | BARBED LEATHER STYLE`,
      description: product.description.substring(0, 155) + "...",
      images: [
        {
          url: product.images?.[0] || "",
          width: 800,
          height: 800,
          alt: product.title,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const descriptionParagraphs = product.description.split("\n\n");

  return (
    <main className={styles.productContainer}>
      <Link href="/products" className={styles.backLink}>
        ← Back to all products
      </Link>

      {/* Image Gallery */}
      <section className={styles.gallery}>
        {product.images.map((img, idx) => (
          <div key={idx} className={styles.galleryItem}>
            <Image
              src={img}
              alt={`${product.title} view ${idx + 1}`}
              fill
              sizes={
                idx === 0
                  ? "(max-width: 900px) 100vw, 700px"
                  : "(max-width: 900px) 25vw, 160px"
              }
              priority={idx === 0}
            />
          </div>
        ))}
      </section>

      {/* Product Details */}
      <section className={styles.details}>
        <h1 className={styles.title}>{product.title}</h1>

        <div className={styles.metaTags}>
          {product.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>

        {/* Quality badges */}
        <div className={styles.badges}>
          <div className={styles.badge}>100% Quality</div>
          <div className={styles.badge}>100% Leather</div>
          <div className={styles.badge}>100% HandMade</div>
          <div className={styles.badge}>100% Style</div>
        </div>

        {/* Description paragraphs */}
        <div className={styles.description}>
          {descriptionParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* CTA Area */}
        <div className={styles.actionArea}>
          <a
            href={product.link}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.etsyButton}
          >
            Buy on Etsy Store
          </a>
          <p className={styles.shopInfo}>
            Purchase securely on Etsy. Handcrafted and shipped directly.
          </p>
        </div>
      </section>
    </main>
  );
}
