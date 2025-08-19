import { getProductListPage } from '@/services/products';
import { getCategories } from '@/services/categories';
import { getAllSubCategories } from '@/services/subcategories';
import { getAllBrands } from '@/services/brand';
import { getBlogs } from '@/services/blog.service';
import { fetchFaqs } from '@/services/faq';

const URL = "https://www.protein.tn";

const formatDate = (dateString?: string | Date) => {
  if (!dateString) return new Date().toISOString().split('T')[0];
  return new Date(dateString).toISOString().split('T')[0];
};

function generateSiteMap(products: any[], categories: any[], subcategories: any[], brands: any[], blogs: any[], faqs: any[]) {
  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     {/* ... autres URLs ... */}
     <url><loc>${URL}/</loc><priority>1.0</priority><changefreq>daily</changefreq><lastmod>${formatDate()}</lastmod></url>
     <url><loc>${URL}/products</loc><priority>0.9</priority><changefreq>weekly</changefreq><lastmod>${formatDate()}</lastmod></url>
     <url><loc>${URL}/promotions</loc><priority>0.9</priority><changefreq>daily</changefreq><lastmod>${formatDate()}</lastmod></url>
     <url><loc>${URL}/packs</loc><priority>0.9</priority><changefreq>weekly</changefreq><lastmod>${formatDate()}</lastmod></url>
     <url><loc>${URL}/brands</loc><priority>0.9</priority><changefreq>weekly</changefreq><lastmod>${formatDate()}</lastmod></url>
     <url><loc>${URL}/musculation-products</loc><priority>0.9</priority><changefreq>weekly</changefreq><lastmod>${formatDate()}</lastmod></url>
     <url><loc>${URL}/blogs/blog-grid</loc><priority>0.8</priority><changefreq>weekly</changefreq><lastmod>${formatDate()}</lastmod></url>
     <url><loc>${URL}/contact</loc><priority>0.7</priority><changefreq>yearly</changefreq><lastmod>${formatDate()}</lastmod></url>
     <url><loc>${URL}/faq</loc><priority>0.7</priority><changefreq>monthly</changefreq><lastmod>${formatDate()}</lastmod></url>
     <url><loc>${URL}/pages/conditions-generale-de-ventes-protein.tn</loc><priority>0.3</priority><changefreq>yearly</changefreq><lastmod>${formatDate()}</lastmod></url>
     <url><loc>${URL}/pages/qui-sommes-nous</loc><priority>0.6</priority><changefreq>yearly</changefreq><lastmod>${formatDate()}</lastmod></url>
     <url><loc>${URL}/pages/politique-des-cookies</loc><priority>0.3</priority><changefreq>yearly</changefreq><lastmod>${formatDate()}</lastmod></url>
     <url><loc>${URL}/pages/politique-de-remboursement</loc><priority>0.3</priority><changefreq>yearly</changefreq><lastmod>${formatDate()}</lastmod></url>
     
     {/* MODIFIÉ : Correction du chemin des URLs de produits */}
     ${products.map(p => `
       <url>
           <loc>${`${URL}/produits/${p.slug}`}</loc>
           <lastmod>${formatDate(p.updatedAt || p.created_at)}</lastmod>
           <priority>0.8</priority>
           <changefreq>monthly</changefreq>
       </url>
     `).join('')}

     {/* ... reste des URLs ... */}
     ${categories.map(c => `
       <url>
           <loc>${`${URL}/categories/${c.slug}`}</loc>
           <lastmod>${formatDate(c.updatedAt || c.created_at)}</lastmod>
           <priority>0.85</priority>
           <changefreq>weekly</changefreq>
       </url>
     `).join('')}
     ${subcategories.map(s => `
       <url>
           <loc>${`${URL}/subcategories/${s.slug}`}</loc>
           <lastmod>${formatDate(s.updatedAt || s.created_at)}</lastmod>
           <priority>0.8</priority>
           <changefreq>weekly</changefreq>
       </url>
     `).join('')}
     ${brands.map(b => `
       <url>
           <loc>${`${URL}/brands/${b.slug}`}</loc>
           <lastmod>${formatDate(b.updated_at || b.created_at)}</lastmod>
           <priority>0.7</priority>
           <changefreq>monthly</changefreq>
       </url>
     `).join('')}
     ${blogs.map(b => `
       <url>
           <loc>${`${URL}/blogs/${b.slug}`}</loc>
           <lastmod>${formatDate(b.updatedAt || b.created_at)}</lastmod>
           <priority>0.7</priority>
           <changefreq>yearly</changefreq>
       </url>
     `).join('')}
     ${faqs.map(f => `
       <url>
           <loc>${`${URL}/faq/${f.id}`}</loc>
           <lastmod>${formatDate(f.updated_at || f.created_at)}</lastmod>
           <priority>0.6</priority>
           <changefreq>yearly</changefreq>
       </url>
     `).join('')}
   </urlset>
 `;
}

export async function GET() {
  try {
    const [productsData, categories, subcategories, brands, blogs, faqs] = await Promise.all([
      getProductListPage("limit=10000"),
      getCategories(),
      getAllSubCategories(),
      getAllBrands(),
      getBlogs(),
      fetchFaqs()
    ]);

    const sitemap = generateSiteMap(
      productsData.products || [], 
      categories || [], 
      subcategories || [], 
      brands || [], 
      blogs || [], 
      faqs || []
    );

    return new Response(sitemap, {
      headers: {
        'Content-Type': 'application/xml',
      },
    });
  } catch (error) {
    console.error("Erreur lors de la génération du sitemap:", error);
    return new Response("Erreur lors de la génération du sitemap.", { status: 500 });
  }
}