import React from "react";
import PromotionsClient from "./PromotionsClient";
import { Metadata } from "next";
import axios from "@/lib/axios";
import { Product } from "@/types/product";

// Métadonnées SEO optimisées pour la page des promotions
export const metadata: Metadata = {
  title: "Promotions Compléments Alimentaires Tunisie – Whey, Créatine, BCAA | Protein.tn",
  description: "Profitez de nos promotions exclusives sur whey, créatine, BCAA et autres compléments alimentaires en Tunisie. Offres limitées, prix imbattables et livraison rapide partout dans le pays.",
  keywords: ["promotions compléments alimentaires Tunisie", "whey pas cher Tunisie", "créatine en promotion Tunisie", "réductions protéines", "soldes musculation Tunisie", "offres nutrition sportive"],
  openGraph: {
    title: "Promotions Compléments Alimentaires Tunisie – Whey, Créatine, BCAA | Protein.tn",
    description: "Profitez de nos promotions exclusives sur whey, créatine, BCAA et autres compléments alimentaires en Tunisie. Offres limitées, prix imbattables et livraison rapide partout dans le pays.",
    url: "https://www.protein.tn/promotions",
    siteName: "Sobitas - Protein.tn",
    images: [
      {
        url: "https://www.protein.tn/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Promotions Protein.tn",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Promotions sur Whey & Compléments Alimentaires | Protein.tn",
    description: "Profitez de nos meilleures promotions sur la whey, créatine, et BCAA.",
    images: ["https://www.protein.tn/og-image.jpg"],
  },
  robots: "index, follow",
  alternates: {
    canonical: "/promotions",
  },
};

// Fonction pour récupérer les produits en promotion côté serveur
async function getPromotionalProducts(): Promise<Product[]> {
  try {
    const res = await axios.get("/products/store/promotions");
    // La réponse peut être dans res.data ou res.data.data
    const productsData = res.data?.data || res.data || [];
    return Array.isArray(productsData) ? productsData : [];
  } catch (error) {
    console.error("Failed to fetch promotional products:", error);
    return [];
  }
}

const PromotionsPage = async () => {
  const products = await getPromotionalProducts();
  return <PromotionsClient products={products} />;
};

export default PromotionsPage;