// src/lib/seo.ts
import { Metadata } from 'next';

const BASE_URL = 'https://www.protein.tn';

// Métadonnées de base pour tout le site
const baseMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'PROTEINE TUNISIE – SOBITAS | Vente de Compléments Alimentaires et Matériel de Musculation',
    template: '%s | SOBITAS - Protein.tn',
  },
  description: 'Spécialiste en compléments alimentaires et matériel de musculation en Tunisie. Whey, Créatine, BCAA, et plus. Livraison rapide sur toute la Tunisie.',
  keywords: ['protéine tunisie', 'whey tunisie', 'créatine tunisie', 'complément alimentaire tunisie', 'sobitas', 'matériel de musculation tunisie'],
  openGraph: {
    title: 'PROTEINE TUNISIE – SOBITAS',
    description: 'Le leader des compléments alimentaires et du matériel de sport en Tunisie.',
    url: BASE_URL,
    siteName: 'Sobitas - Protein.tn',
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`, // Assurez-vous que cette image existe dans /public
        width: 1200,
        height: 630,
        alt: 'Sobitas - Protein.tn',
      },
    ],
    locale: 'fr_TN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PROTEINE TUNISIE – SOBITAS',
    description: 'Le leader des compléments alimentaires et du matériel de sport en Tunisie.',
    images: [`${BASE_URL}/og-image.jpg`],
  },
  robots: 'index, follow',
};

// Métadonnées spécifiques pour chaque page
export const seo = {
  home: {
    ...baseMetadata,
  },
  packs: {
    title: 'Packs Musculation & Fitness',
    description: 'Découvrez nos packs exclusifs pour la prise de masse, la sèche et la performance. Profitez des meilleures offres sur les compléments alimentaires.',
    ...baseMetadata.openGraph,
    ...baseMetadata.twitter,
  },
  brands: {
    title: 'Toutes nos Marques de Compléments Alimentaires',
    description: 'Parcourez notre sélection des meilleures marques de nutrition sportive : Optimum Nutrition, Muscletech, et bien plus encore.',
    ...baseMetadata.openGraph,
    ...baseMetadata.twitter,
  },
  musculation: {
    title: 'Matériel de Musculation et Fitness en Tunisie',
    description: 'Équipez-vous pour vos entraînements avec notre gamme de matériel de musculation, fitness et cardio. Livraison sur toute la Tunisie.',
    ...baseMetadata.openGraph,
    ...baseMetadata.twitter,
  },
  blog: {
    title: 'Blog Nutrition et Musculation',
    description: 'Conseils, guides et actualités sur la nutrition sportive, l\'entraînement et le bien-être par les experts de Sobitas.',
    ...baseMetadata.openGraph,
    ...baseMetadata.twitter,
  },
  contact: {
    title: 'Contactez-nous',
    description: 'Contactez l\'équipe Sobitas pour toute question. Nous sommes disponibles par téléphone, email ou directement en magasin à Sousse.',
    ...baseMetadata.openGraph,
    ...baseMetadata.twitter,
  },
  faq: {
    title: 'Questions Fréquemment Posées (FAQ)',
    description: 'Trouvez les réponses à vos questions sur nos produits, vos commandes, la livraison et nos services.',
    ...baseMetadata.openGraph,
    ...baseMetadata.twitter,
  },
  conditionsVente: {
    title: 'Conditions Générales de Vente',
    description: 'Consultez les conditions générales de vente applicables sur le site protein.tn.',
    robots: 'noindex, follow',
  },
  quiSommesNous: {
    title: 'Qui Sommes-Nous ?',
    description: 'Découvrez l\'histoire de Sobitas, leader de la nutrition sportive en Tunisie depuis 2010.',
  },
  politiqueCookies: {
    title: 'Politique des Cookies',
    description: 'Informations sur l\'utilisation des cookies sur notre site protein.tn.',
    robots: 'noindex, follow',
  },
  politiqueRemboursement: {
    title: 'Politique de Remboursement',
    description: 'Consultez notre politique de remboursement pour les achats effectués sur protein.tn.',
    robots: 'noindex, follow',
  },
};