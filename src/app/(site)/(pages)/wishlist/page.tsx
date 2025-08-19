import React from "react";
import { Wishlist } from "@/components/Wishlist";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ma Liste de Souhaits | Protein.tn",
  description: "Gérez votre liste de produits favoris sur Protein.tn. Sauvegardez vos compléments alimentaires préférés pour vos prochains achats.",
  keywords: ["liste favoris protein.tn", "wishlist compléments alimentaires", "produits sauvegardés", "favoris musculation Tunisie"],
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Ma Liste de Souhaits | Protein.tn",
    description: "Gérez votre liste de produits favoris sur Protein.tn. Sauvegardez vos compléments alimentaires préférés pour vos prochains achats.",
    url: "https://www.protein.tn/wishlist",
    siteName: "Protein.tn",
    images: [
      {
        url: "https://yourdomain.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sobitas - Liste de souhaits",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Liste de souhaits | Sobitas",
    description: "Gérez vos produits favoris dans votre liste de souhaits Sobitas.",
    images: ["https://yourdomain.com/og-image.jpg"],
  },
  robots: "index, follow",
  // canonical: "https://yourdomain.com/wishlist", // Uncomment if you want to set canonical
};

const WishlistPage = () => {
  return (
    <main>
      <Wishlist />
    </main>
  );
};

export default WishlistPage;
