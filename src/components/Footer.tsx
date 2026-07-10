"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  const pathname = usePathname();

  // Hide the footer on the root landing page
  if (pathname === "/") {
    return null;
  }

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for joining the forge list! Crafting updates will be dispatched shortly.");
  };

  return (
    <footer className={styles.mainFooter}>
      {/* Huge watermarked backdrop signature */}
      <div className={styles.bgWatermark}>BARBED</div>

      <div className={styles.footerContainer}>
        <div className={styles.footerGrid}>
          {/* Brand Info */}
          <div className={styles.footerBrandCol}>
            <h3>BARBED</h3>
            <p className={styles.brandDescription}>
              Handcrafted leather and steel artifacts designed with raw gothic grit. Every single piece is forged and stitched by hand in my local workshop.
            </p>
            <div className={styles.workshopStatus}>
              <span className={styles.workshopPulse}></span>
              <span>⚒️ Studio Status: Forging Custom Orders</span>
            </div>
          </div>

          {/* Forge Links */}
          <div className={styles.footerCol}>
            <h4>Forge</h4>
            <ul className={styles.footerLinks}>
              <li>
                <Link href="/style/gothic">Gothic Pieces</Link>
              </li>
              <li>
                <Link href="/style/steel">Steel Works</Link>
              </li>
              <li>
                <Link href="/style/leather">Leather Cuffs</Link>
              </li>
              <li>
                <Link href="/style/wallet">Wallets & Bags</Link>
              </li>
            </ul>
          </div>

          {/* Studio Links */}
          <div className={styles.footerCol}>
            <h4>Studio</h4>
            <ul className={styles.footerLinks}>
              <li>
                <Link href="/products">All Artifacts</Link>
              </li>
              <li>
                <Link href="/about">Biography</Link>
              </li>
              <li>
                <Link href="/admin">Forge Portal</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Sign up */}
          <div className={styles.footerCol}>
            <div className={styles.newsletterCol}>
              <h4>Join the Forge List</h4>
              <p className={styles.newsletterDescription}>
                Receive early notifications on new drops, custom order openings, and raw material restocks.
              </p>
              <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
                <input
                  type="email"
                  required
                  placeholder="Enter your email..."
                  className={styles.newsletterInput}
                />
                <button type="submit" className={styles.newsletterBtn}>
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © 2016 - {new Date().getFullYear()} BARBED. Handcrafted with Grit. All rights reserved.
          </p>

          {/* Back to Top Leather Stamp */}
          <button
            onClick={handleScrollToTop}
            className={styles.backToTopStamp}
            aria-label="Scroll back to top of the page"
          >
            {/* Spinning dikiş overlay */}
            <svg className={styles.stampStitches} viewBox="0 0 54 54">
              <circle cx="27" cy="27" r="23" />
            </svg>
            
            {/* Up arrow icon */}
            <svg
              className={styles.arrowIcon}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
