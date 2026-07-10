import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { STYLES } from "@/data/styles";
import { PRODUCTS } from "@/data/products";
import styles from "./StyleDetail.module.css";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return STYLES.map((style) => ({
    id: style.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const style = STYLES.find((s) => s.id === id);

  if (!style) {
    return {
      title: "Style Not Found | BARBED",
    };
  }

  return {
    title: `${style.title} Style Pieces | BARBED LEATHER STYLE`,
    description: style.heroText,
    openGraph: {
      title: `${style.title} Style Pieces | BARBED LEATHER STYLE`,
      description: style.heroText,
      images: [
        {
          url: style.image,
          width: 800,
          height: 800,
          alt: style.title,
        },
      ],
    },
  };
}

export default async function StyleDetailPage({ params }: Props) {
  const { id } = await params;
  const style = STYLES.find((s) => s.id === id);

  if (!style) {
    notFound();
  }

  // Filter products by category matches
  const matchingProducts = PRODUCTS.filter((product) =>
    product.categories.includes(style.id)
  );

  return (
    <main>
      {/* Style Hero */}
      <section className={styles.styleHero}>
        <div className={styles.styleHeroInner}>
          <div className={styles.styleHeroText}>
            <h1>{style.title}</h1>
            <p>{style.heroText}</p>
          </div>

          <div className={styles.styleHeroImage}>
            <Image
              src={style.image}
              alt={`${style.title} style banner`}
              fill
              sizes="(max-width: 900px) 100vw, 500px"
              priority
            />
          </div>
        </div>
      </section>

      {/* Style Products list */}
      <section className={styles.styleProducts}>
        <h2>{style.title} Pieces</h2>
        <div className={styles.styleProductGrid}>
          {matchingProducts.map((product) => {
            const mainImage = product.images?.[0] || "/images/placeholder.jpg";
            return (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className={styles.styleProductCard}
              >
                <div className={styles.productImageWrap}>
                  <Image
                    src={mainImage}
                    alt={product.title}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 960px) 33vw, 260px"
                  />
                </div>
                <span>{product.title}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
