import Signin from "@/components/Auth/Signin";
import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connexion à votre compte | Protein.tn",
  description: "Connectez-vous à votre compte Protein.tn pour suivre vos commandes, gérer vos informations et profiter de nos offres exclusives.",
  keywords: ["connexion protein.tn", "login compte client", "suivi commandes Tunisie", "espace client protéines"],
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Connexion à votre compte | Protein.tn",
    description: "Connectez-vous à votre compte Protein.tn pour suivre vos commandes, gérer vos informations et profiter de nos offres exclusives.",
    url: "https://www.protein.tn/signin",
    siteName: "Protein.tn",
    images: [
      {
        url: "https://yourdomain.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sobitas - Connexion",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Connexion | Sobitas",
    description: "Connectez-vous à votre compte Sobitas pour accéder à vos commandes et informations personnelles.",
    images: ["https://yourdomain.com/og-image.jpg"],
  },
  robots: "index, follow",
  // canonical: "https://yourdomain.com/signin", // Uncomment if you want to set canonical
};

const SigninPage = () => {
  return (
    <main>
      <Signin />
    </main>
  );
};

export default SigninPage;
