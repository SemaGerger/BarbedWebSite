"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();

  // Hide the navbar on the landing page ('/') as per the original layout.
  if (pathname === "/") {
    return null;
  }

  const isActive = (path: string) => {
    if (path === "/home" && pathname === "/home") return true;
    if (path === "/products" && (pathname === "/products" || pathname.startsWith("/product/"))) return true;
    if (path === "/about" && pathname === "/about") return true;
    return false;
  };

  return (
    <header className={styles.mainHeader}>
      <nav className={styles.navBar}>
        <Link href="/home" className={styles.navBrand}>
          <Image
            src="https://r.resimlink.com/xZXaHme.png"
            alt="Barbed Craft Logo"
            width={28}
            height={28}
            priority
          />
          <span>BARBED CRAFT</span>
        </Link>

        <ul className={styles.navLinks}>
          <li>
            <Link
              href="/home"
              className={isActive("/home") ? styles.activeLink : ""}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/products"
              className={isActive("/products") ? styles.activeLink : ""}
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className={isActive("/about") ? styles.activeLink : ""}
            >
              About
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
