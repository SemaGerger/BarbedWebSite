"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Landing.module.css";

const SLIDES = [
  {
    image: "https://r.resimlink.com/eE0D-jQy5.jpg",
    alt: "Handmade Leather Necklace",
  },
  {
    image: "https://r.resimlink.com/SAtTKun.jpg",
    alt: "Handmade Leather Bag",
  },
  {
    image: "https://r.resimlink.com/wzcfDS37l_GZ.jpeg",
    alt: "Gothic Pendant and Cuff",
  },
];

export default function LandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className={styles.heroSlider}>
      <div className={styles.sliderTrack}>
        {SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`${styles.slide} ${
              idx === currentSlide ? styles.slideActive : ""
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="100vw"
              priority={idx === 0}
              className={styles.slideImage}
            />
          </div>
        ))}
      </div>

      <div className={styles.sliderOverlay}>
        <h1 className={styles.title}>Handmade. Rusted. Real.</h1>
        <p className={styles.subtitle}>
          Leather & steel crafted by hand. Every piece is unique.
        </p>

        <div className={styles.buttonContainer}>
          <Link href="/home" className="leatherBtn">
            View My WebSite
          </Link>
        </div>
      </div>
    </main>
  );
}
