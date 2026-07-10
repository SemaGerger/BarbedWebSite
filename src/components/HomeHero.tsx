"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "@/app/home/Home.module.css";
import { HERO_SLIDES } from "@/data/heroSlides";

export default function HomeHero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.editorialHero}>
      {/* Background Slider */}
      <div className={styles.heroSliderTrack}>
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`${styles.heroSlide} ${
              idx === currentSlide ? styles.heroSlideActive : ""
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="100vw"
              priority={idx === 0}
              className={styles.heroImage}
            />
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className={styles.heroOverlay}>
        <div className={styles.heroContent}>
          <h1>Handmade. Rusted. Real.</h1>
          <p>
            I design and craft leather and steel goods focused on durability,
            character and honest materials. Every piece carries marks of the hand
            that made it.
          </p>
          <Link href="/products" className="leatherBtn">
            View Products
          </Link>
        </div>
      </div>

      {/* Handcrafted Badge Stamp (Bottom Right) */}
      <div className={styles.handmadeBadge} title="100% Handcrafted Goods">
        <Image
          src="/handmade_stamp_badge.jpg"
          alt="100% Handcrafted Stamp Badge"
          fill
          sizes="110px"
          className={styles.badgeImage}
        />
        
        {/* Animated Sewing Stitch Overlay */}
        <svg className={styles.stitchSvg} viewBox="0 0 100 100">
          <defs>
            <mask id="stitchMask">
              <circle
                className={styles.maskCircle}
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                strokeDasharray="290"
                strokeDashoffset="290"
              />
            </mask>
          </defs>
          <circle
            className={styles.stitchCircle}
            cx="50"
            cy="50"
            r="46"
            mask="url(#stitchMask)"
          />
        </svg>
      </div>
    </section>
  );
}
