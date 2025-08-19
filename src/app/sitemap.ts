import { getProducts } from '@/services/products';
import { getCategories } from '@/services/categories';
import { getSubCategories } from '@/services/subcategories';
import { getBrands } from '@/services/brands';

export default async function sitemap() {
  const baseUrl = 'https://www.protein.tn';

  // Récupération des données
  const products = await getProducts();
  const categories = await getCategories();
  const subcategories = await getSubCategories();
  const brands = await getBrands();

  // Pages statiques
  const staticPages = [
    '',
    '/promotions',
    '/packs',
    '/brands',
    '/musculation-products',
    '/products',
    '/blogs/blog-grid',
    '/faq',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Pages de produits
  const productPages = products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: new Date(product.updatedAt),
    changeFrequency: 'daily',
    priority: 0.9,
  }));

  // Pages de catégories
  const categoryPages = categories.map((category) => ({
    url: `${baseUrl}/categories/${category.slug}`,
    lastModified: new Date(category.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  // Pages de sous-catégories
  const subcategoryPages = subcategories.map((subcategory) => ({
    url: `${baseUrl}/subcategories/${subcategory.slug}`,
    lastModified: new Date(subcategory.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  // Pages de marques
  const brandPages = brands.map((brand) => ({
    url: `${baseUrl}/brands/${brand.slug}`,
    lastModified: new Date(brand.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [
    ...staticPages,
    ...productPages,
    ...categoryPages,
    ...subcategoryPages,
    ...brandPages,
  ];
}
