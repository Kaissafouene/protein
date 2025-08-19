import { Metadata } from "next";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { PreviewSliderProvider } from "@/app/context/PreviewSliderContext";
import ProductDetails from "@/components/ProductDetails";

export async function generateMetadata({ params }): Promise<Metadata> {
  const product = await getProduct(params.slug); // You'll need to implement this function

  return {
    title: `${product.name} - Complément Alimentaire | Protein.tn`,
    description: `Achetez ${product.name} en Tunisie. ${product.description?.substring(0, 150)}... Produit authentique, livraison rapide et paiement à la livraison.`,
    keywords: [product.name, `${product.name} Tunisie`, "complément alimentaire Tunisie", "protein.tn", "achat protéine Tunisie"],
    openGraph: {
      title: `${product.name} - Complément Alimentaire | Protein.tn`,
      description: `Achetez ${product.name} en Tunisie. ${product.description?.substring(0, 150)}... Produit authentique, livraison rapide.`,
      url: `https://www.protein.tn/product-details/${params.slug}`,
      type: "product",
      images: [
        {
          url: product.image || "https://www.protein.tn/default-product.jpg",
          width: 800,
          height: 600,
          alt: product.name,
        }
      ]
    },
    alternates: {
      canonical: `https://www.protein.tn/product-details/${params.slug}`,
    },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    }
  };
}

"use client";

export default function ProductDetailsPage() {
  return (
    <Provider store={store}>
      <PreviewSliderProvider>
        <ProductDetails />
      </PreviewSliderProvider>
    </Provider>
  );
}