"use server";

import fs from "fs/promises";
import path from "path";
import { cookies } from "next/headers";
import { PRODUCTS, Product } from "@/data/products";
import { HERO_SLIDES as staticHeroSlides, HeroSlide } from "@/data/heroSlides";
import { STYLES as staticStyles, StyleInfo } from "@/data/styles";
import { PRODUCTS_BANNER as staticProductsBanner, ProductsBannerInfo } from "@/data/productsBanner";

const PRODUCTS_FILE_PATH = path.join(process.cwd(), "src/data/products.ts");
const HERO_SLIDES_FILE_PATH = path.join(process.cwd(), "src/data/heroSlides.ts");
const STYLES_FILE_PATH = path.join(process.cwd(), "src/data/styles.ts");
const PRODUCTS_BANNER_FILE_PATH = path.join(process.cwd(), "src/data/productsBanner.ts");

// Helper to format/slugify
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function formatTag(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Rewrites products file
async function writeProductsFile(productsList: Product[]) {
  const content = `export interface Product {
  id: string;
  title: string;
  description: string;
  images: string[];
  categories: string[];
  link: string;
  bestSeller: boolean;
  tags: string[];
}

export const PRODUCTS: Product[] = ${JSON.stringify(productsList, null, 2)};
`;

  await fs.writeFile(PRODUCTS_FILE_PATH, content, "utf-8");
}

// 🔐 Authentication helper
export async function checkAuthStatus(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get("admin_authorized")?.value === "true";
}

// 🔐 Login action
export async function loginAction(password: string): Promise<{ success: boolean; error?: string }> {
  // Get admin password from environment variable.
  // Default to 'admin123' only in local development mode for testing convenience.
  const envPassword = process.env.ADMIN_PASSWORD;
  const isDev = process.env.NODE_ENV === "development";
  const correctPassword = envPassword || (isDev ? "admin123" : null);

  if (!correctPassword) {
    return {
      success: false,
      error: "Admin panel password is not configured on the server. Contact the administrator.",
    };
  }

  if (password === correctPassword) {
    const cookieStore = await cookies();
    cookieStore.set("admin_authorized", "true", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 86400, // 1 day session
    });
    return { success: true };
  }

  return { success: false, error: "Incorrect password. Access denied." };
}

// 🔐 Logout action
export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete("admin_authorized");
}

// Helper to dynamically read the products file from disk, avoiding bundler caching
async function readProductsFile(): Promise<Product[]> {
  try {
    const fileContent = await fs.readFile(PRODUCTS_FILE_PATH, "utf-8");
    const jsonStart = fileContent.indexOf("export const PRODUCTS: Product[] = ");
    if (jsonStart === -1) {
      return PRODUCTS;
    }
    const startIdx = jsonStart + "export const PRODUCTS: Product[] = ".length;
    const endIdx = fileContent.lastIndexOf(";");
    const jsonText = fileContent.slice(startIdx, endIdx).trim();
    return JSON.parse(jsonText);
  } catch (err) {
    console.error("Failed to read products file from disk:", err);
    return PRODUCTS;
  }
}

// Fetch products (requires auth)
export async function getProducts(): Promise<Product[]> {
  const isAuth = await checkAuthStatus();
  if (!isAuth) {
    throw new Error("Unauthorized access.");
  }
  return await readProductsFile();
}

// Save product (requires auth)
export async function saveProduct(
  productData: {
    title: string;
    description: string;
    images: string[];
    categories: string[];
    link: string;
    bestSeller: boolean;
  },
  existingId?: string
): Promise<{ success: boolean; error?: string; product?: Product }> {
  try {
    const isAuth = await checkAuthStatus();
    if (!isAuth) {
      return { success: false, error: "Unauthorized access." };
    }

    const id = slugify(productData.title);
    const tags = productData.categories.map(formatTag);

    const newProduct: Product = {
      id,
      title: productData.title,
      description: productData.description,
      images: productData.images.filter(Boolean),
      categories: productData.categories.filter(Boolean),
      link: productData.link,
      bestSeller: productData.bestSeller,
      tags,
    };

    let currentProducts = await readProductsFile();

    if (existingId) {
      const idx = currentProducts.findIndex((p) => p.id === existingId);
      if (idx !== -1) {
        currentProducts[idx] = newProduct;
      } else {
        currentProducts.push(newProduct);
      }
    } else {
      if (currentProducts.some((p) => p.id === id)) {
        return { success: false, error: "A product with this title already exists." };
      }
      currentProducts.push(newProduct);
    }

    await writeProductsFile(currentProducts);
    return { success: true, product: newProduct };
  } catch (err: any) {
    console.error("Save product failed:", err);
    return { success: false, error: err.message || "Failed to save product" };
  }
}

// Delete product (requires auth)
export async function deleteProduct(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const isAuth = await checkAuthStatus();
    if (!isAuth) {
      return { success: false, error: "Unauthorized access." };
    }

    const allProducts = await readProductsFile();
    const currentProducts = allProducts.filter((p) => p.id !== id);
    if (currentProducts.length === allProducts.length) {
      return { success: false, error: "Product not found." };
    }

    await writeProductsFile(currentProducts);
    return { success: true };
  } catch (err: any) {
    console.error("Delete product failed:", err);
    return { success: false, error: err.message || "Failed to delete product" };
  }
}

// ----------------------------------------------------
// 🌄 Home Hero Slides Actions
// ----------------------------------------------------
async function readHeroSlidesFile(): Promise<HeroSlide[]> {
  try {
    const fileContent = await fs.readFile(HERO_SLIDES_FILE_PATH, "utf-8");
    const jsonStart = fileContent.indexOf("export const HERO_SLIDES: HeroSlide[] = ");
    if (jsonStart === -1) return staticHeroSlides;
    const startIdx = jsonStart + "export const HERO_SLIDES: HeroSlide[] = ".length;
    const endIdx = fileContent.lastIndexOf(";");
    const jsonText = fileContent.slice(startIdx, endIdx).trim();
    return JSON.parse(jsonText);
  } catch (err) {
    console.error("Failed to read hero slides file:", err);
    return staticHeroSlides;
  }
}

async function writeHeroSlidesFile(slides: HeroSlide[]) {
  const content = `export interface HeroSlide {
  image: string;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = ${JSON.stringify(slides, null, 2)};
`;
  await fs.writeFile(HERO_SLIDES_FILE_PATH, content, "utf-8");
}

export async function getHeroSlides(): Promise<HeroSlide[]> {
  const isAuth = await checkAuthStatus();
  if (!isAuth) throw new Error("Unauthorized.");
  return await readHeroSlidesFile();
}

export async function saveHeroSlides(slides: HeroSlide[]): Promise<{ success: boolean; error?: string }> {
  try {
    const isAuth = await checkAuthStatus();
    if (!isAuth) return { success: false, error: "Unauthorized." };
    await writeHeroSlidesFile(slides);
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// ----------------------------------------------------
// 🏷️ Styles Categories Actions
// ----------------------------------------------------
async function readStylesFile(): Promise<StyleInfo[]> {
  try {
    const fileContent = await fs.readFile(STYLES_FILE_PATH, "utf-8");
    const jsonStart = fileContent.indexOf("export const STYLES: StyleInfo[] = ");
    if (jsonStart === -1) return staticStyles;
    const startIdx = jsonStart + "export const STYLES: StyleInfo[] = ".length;
    const endIdx = fileContent.lastIndexOf(";");
    const jsonText = fileContent.slice(startIdx, endIdx).trim();
    return JSON.parse(jsonText);
  } catch (err) {
    console.error("Failed to read styles file:", err);
    return staticStyles;
  }
}

async function writeStylesFile(stylesList: StyleInfo[]) {
  const content = `export interface StyleInfo {
  id: string;
  title: string;
  heroText: string;
  image: string;
}

export const STYLES: StyleInfo[] = ${JSON.stringify(stylesList, null, 2)};
`;
  await fs.writeFile(STYLES_FILE_PATH, content, "utf-8");
}

export async function getStyles(): Promise<StyleInfo[]> {
  const isAuth = await checkAuthStatus();
  if (!isAuth) throw new Error("Unauthorized.");
  return await readStylesFile();
}

export async function saveStyles(stylesList: StyleInfo[]): Promise<{ success: boolean; error?: string }> {
  try {
    const isAuth = await checkAuthStatus();
    if (!isAuth) return { success: false, error: "Unauthorized." };
    await writeStylesFile(stylesList);
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// ----------------------------------------------------
// 🌄 Products Banner Actions
// ----------------------------------------------------
async function readProductsBannerFile(): Promise<ProductsBannerInfo> {
  try {
    const fileContent = await fs.readFile(PRODUCTS_BANNER_FILE_PATH, "utf-8");
    const jsonStart = fileContent.indexOf("export const PRODUCTS_BANNER: ProductsBannerInfo = ");
    if (jsonStart === -1) return staticProductsBanner;
    const startIdx = jsonStart + "export const PRODUCTS_BANNER: ProductsBannerInfo = ".length;
    const endIdx = fileContent.lastIndexOf(";");
    const jsonText = fileContent.slice(startIdx, endIdx).trim();
    return JSON.parse(jsonText);
  } catch (err) {
    console.error("Failed to read products banner file:", err);
    return staticProductsBanner;
  }
}

async function writeProductsBannerFile(banner: ProductsBannerInfo) {
  const content = `export interface ProductsBannerInfo {
  title: string;
  description: string;
  image: string;
}

export const PRODUCTS_BANNER: ProductsBannerInfo = ${JSON.stringify(banner, null, 2)};
`;
  await fs.writeFile(PRODUCTS_BANNER_FILE_PATH, content, "utf-8");
}

export async function getProductsBanner(): Promise<ProductsBannerInfo> {
  const isAuth = await checkAuthStatus();
  if (!isAuth) throw new Error("Unauthorized.");
  return await readProductsBannerFile();
}

export async function saveProductsBanner(banner: ProductsBannerInfo): Promise<{ success: boolean; error?: string }> {
  try {
    const isAuth = await checkAuthStatus();
    if (!isAuth) return { success: false, error: "Unauthorized." };
    await writeProductsBannerFile(banner);
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
