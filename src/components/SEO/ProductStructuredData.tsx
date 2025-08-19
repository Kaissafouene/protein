import React from 'react';
import JsonLd from './JsonLd';

interface ProductStructuredDataProps {
  product: {
    name: string;
    description: string;
    image: string[];
    sku: string;
    price: number;
    priceCurrency: string;
    brand?: {
      name: string;
    };
    availability: 'InStock' | 'OutOfStock';
    category?: string;
    rating?: {
      ratingValue: number;
      reviewCount: number;
    };
  };
}

const ProductStructuredData: React.FC<ProductStructuredDataProps> = ({ product }) => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    sku: product.sku,
    brand: product.brand ? {
      '@type': 'Brand',
      name: product.brand.name,
    } : undefined,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: product.priceCurrency,
      availability: `https://schema.org/${product.availability}`,
      url: `https://www.protein.tn/products/${product.sku}`,
      seller: {
        '@type': 'Organization',
        name: 'Protein.tn',
      },
    },
    ...(product.rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: product.rating.ratingValue,
        reviewCount: product.rating.reviewCount,
      },
    }),
    category: product.category,
  };

  return <JsonLd data={structuredData} />;
};

export default ProductStructuredData;
