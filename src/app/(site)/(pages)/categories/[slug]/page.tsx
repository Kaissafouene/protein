import { notFound } from 'next/navigation';
import { getCategoryBySlug } from '@/services/categories';
import { getAllSubCategories } from '@/services/subcategories';
import { getProductListPage } from '@/services/products';
import CategoriesClient from '@/components/CategoriesClient';
import React from 'react';
import { Metadata } from 'next';

// MODIFIÉ : Métadonnées dynamiques et optimisées pour le SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const category = await getCategoryBySlug(resolvedParams.slug);

  if (!category) {
    return { title: "Catégorie non trouvée" };
  }

  const categoryName = category.designation_fr || category.designation || "Catégorie";
  const title = `${categoryName} - Compléments Alimentaires en Tunisie | Protein.tn`;
  const description = `Découvrez notre gamme complète de ${categoryName.toLowerCase()} en Tunisie. Produits authentiques, prix compétitifs et livraison rapide sur tout le territoire.`;
  
  return {
    title,
    description,
    keywords: [
      `${categoryName.toLowerCase()} Tunisie`,
      `acheter ${categoryName.toLowerCase()}`,
      "compléments alimentaires Tunisie",
      "nutrition sportive",
      "protein.tn",
      "livraison Tunisie"
    ],
    openGraph: {
      title,
      description,
      url: `https://www.protein.tn/categories/${resolvedParams.slug}`,
      type: "website",
      images: [
        {
          url: category.image || "https://www.protein.tn/default-category.jpg",
          width: 800,
          height: 600,
          alt: categoryName,
        }
      ]
    },
    alternates: {
      canonical: `https://www.protein.tn/categories/${resolvedParams.slug}`,
    },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    }
  };
  const imageUrl = category.cover || '/og-default.jpg'; // Assurez-vous d'avoir une image par défaut

  return {
    title,
    description,
    alternates: {
      canonical: `/categories/${resolvedParams.slug}`,
    },
    openGraph: {
      title,
      description,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: `Catégorie ${categoryName}` }],
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [imageUrl],
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<any> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  try {
    if (!slug) {
      notFound();
      return null;
    }
    const category = await getCategoryBySlug(slug);

    if (!category) {
      notFound();
      return null;
    }

    const allSubcategories = await getAllSubCategories();
    const subcategories = allSubcategories.filter(
      (subcat) => String(subcat.categorie_id) === String(category.id)
    );

    let categories = [];
    try {
      const res = await (await import('@/lib/axios')).default.get('/categories?populate=subcategories');
      categories = res.data?.data || res.data || [];
    } catch {}

    let brands: any[] = [];
    try {
      const res = await (await import('@/lib/axios')).default.get(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/brands`);
      if (Array.isArray(res.data)) {
        brands = res.data;
      } else if (res.data && Array.isArray(res.data.data)) {
        brands = res.data.data;
      }
    } catch {}

    let keywordsData = [];
    try {
      const keywordsRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/keywords`, { cache: 'no-store' });
      keywordsData = await keywordsRes.json();
    } catch {}

    const { products: allProducts } = await getProductListPage("limit=1000");
    const subcategoryIds = subcategories.map(sub => String(sub.id));
    
    let products: any[] = [];
    const { isPopulatedProduct } = await import('@/types/category');
    let brandId = '';
    if (typeof resolvedParams === 'object' && resolvedParams.brand) {
      brandId = resolvedParams.brand;
    }
    if (Array.isArray(category.products) && category.products.length > 0 && isPopulatedProduct(category.products[0])) {
      products = (category.products as any[]).filter(isPopulatedProduct);
    } else if (brandId) {
      const axios = (await import('@/lib/axios')).default;
      let url = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/products?sous_categorie_id=${subcategoryIds.join(',')}&brand=${brandId}`;
      const res = await axios.get(url);
      products = res.data?.data?.products || [];
    } else {
      products = allProducts.filter(prod =>
        prod.sous_categorie_id && subcategoryIds.includes(String(prod.sous_categorie_id))
      );
    }
    products = products.map(prod => ({
      ...prod,
      designation_fr: prod.designation_fr || prod.designation || prod.title || prod.name,
      designation: prod.designation || prod.title || prod.name || prod.designation_fr,
      name: prod.name || prod.title || prod.designation || prod.designation_fr
    }));

    return (
      <CategoriesClient
        category={category}
        subcategories={subcategories}
        products={products}
        categories={categories}
        brands={brands}
        keywordsData={keywordsData}
      />
    );
  } catch (err) {
    console.error('Category page error:', err);
    notFound();
    return null;
  }
}