import { notFound } from "next/navigation";
import Image from "next/image";
import { fetchMusculationProductBySlug } from "@/services/Musculationproducts";
import { MusculationProduct } from "@/types/MusculationProducts";
import { getReviewsByProduct } from "@/services/reviews";
import StarRating from "@/components/Common/StarRating";
import ReviewList from "@/components/Reviews/ReviewList";
import { Review } from "@/types/reviews";
import { Metadata } from 'next';

const FALLBACK_IMAGE = "/placeholder.svg";

// Fonction pour générer les métadonnées dynamiques
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = await fetchMusculationProductBySlug(params.slug);

  if (!product) {
    return {
      title: "Produit non trouvé",
    };
  }

  const title = `${product.designation_fr} | Matériel Musculation | Protein.tn`;
  const description = (product.meta_description_fr || product.description_fr || `Achetez ${product.designation_fr} au meilleur prix en Tunisie.`).substring(0, 160);
  const imageUrl = product.cover ? (product.cover.startsWith('/') ? product.cover : `/${product.cover}`) : FALLBACK_IMAGE;

  return {
    title,
    description,
    alternates: {
      canonical: `/musculation-products/${product.slug}`,
    },
    openGraph: {
      title,
      description,
      images: [{ url: imageUrl, width: 800, height: 600, alt: product.designation_fr }],
    },
  };
}

export default async function SubcategoryPage({ params }: { params: { slug: string } }) {
  const slug = params.slug;

  if (!slug) {
    notFound();
  }

  let product: MusculationProduct | null = null;
  let reviews: Review[] = [];
  let averageRating = 0;

  try {
    product = await fetchMusculationProductBySlug(slug);
    if (product && product._id) {
      reviews = await getReviewsByProduct(product._id);
      if (reviews.length > 0) {
        averageRating =
          reviews.reduce((acc, r) => acc + parseInt(r.stars, 10), 0) / reviews.length;
      }
    }
  } catch (e) {
    product = null;
  }

  if (!product) {
    notFound();
  }

  const getImageSrc = () => {
    if (product && product.cover && product.cover.trim() !== "") {
      return product.cover.startsWith("/") ? product.cover : "/" + product.cover;
    }
    return FALLBACK_IMAGE;
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-shrink-0 w-full md:w-1/2">
          <Image
            src={getImageSrc()}
            alt={product?.designation_fr || "Produit"}
            width={500}
            height={500}
            className="object-contain w-full h-auto rounded-lg bg-gray-50"
            priority
          />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-4">{product?.designation_fr}</h1>
          <div className="flex items-center mb-2">
            <StarRating rating={averageRating} />
            <span className="ml-2 text-sm text-gray-500">
              {reviews.length > 0
                ? `(${reviews.length} avis)`
                : "(Aucun avis)"}
            </span>
          </div>
          <div className="mb-2 text-lg text-gray-700">
            <span className="font-semibold">Prix: </span>
            {product && Number(product.prix).toLocaleString("fr-TN", {
              style: "currency",
              currency: "TND",
            })}
            {product?.promo && (
              <span className="ml-2 text-red-500 line-through">
                {Number(product.promo).toLocaleString("fr-TN", {
                  style: "currency",
                  currency: "TND",
                })}
              </span>
            )}
          </div>
          <div className="mb-2">
            <span className="font-semibold">Marque: </span>
            {product?.brand_id || "N/A"}
          </div>
          <div className="mb-2">
            <span className="font-semibold">Stock: </span>
            {product?.qte && Number(product.qte) > 0
              ? "En stock"
              : "Rupture de stock"}
          </div>
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-2">Description</h2>
            <div
              className="text-gray-600"
              dangerouslySetInnerHTML={{
                __html: product?.description_fr || "Aucune description disponible.",
              }}
            />
          </div>
        </div>
      </div>
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Avis des clients</h2>
        <ReviewList reviews={reviews} />
      </div>
    </div>
  );
}