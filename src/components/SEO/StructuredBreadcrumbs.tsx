import React from 'react';
import JsonLd from './JsonLd';

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

const StructuredBreadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  const breadcrumbList = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `https://www.protein.tn${item.url}`,
    })),
  };

  return <JsonLd data={breadcrumbList} />;
};

export default StructuredBreadcrumbs;
