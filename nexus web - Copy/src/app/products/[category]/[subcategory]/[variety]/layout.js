import { productVarieties } from '@/data/exportData';

export async function generateMetadata({ params }) {
  const { category, subcategory, variety } = params;
  
  // Find the exact product variety
  const varietiesList = productVarieties[subcategory];
  const product = varietiesList ? varietiesList.find(v => v.id === variety) : null;

  if (!product) {
    return {
      title: 'Product Not Found | Nexus Exports',
      description: 'The requested product could not be found.',
    };
  }

  const cleanName = product.name;
  const cleanCategory = category.charAt(0).toUpperCase() + category.slice(1);
  const title = `Bulk ${cleanName} Exporter India | ${cleanCategory} Supplier`;
  const description = product.description || `Import premium ${cleanName} from Nexus Exports. Strict quality compliance, sortex cleaned, and guaranteed bulk container shipping from India.`;
  
  // Generate long-tail keywords
  const keywords = [
    `${cleanName} exporter India`,
    `bulk ${cleanName} supplier`,
    `import ${cleanName}`,
    `Indian ${cleanCategory} exporter`,
    `${cleanName} B2B supplier`,
    `wholesale ${cleanName}`,
    product.grade ? `${product.grade} ${cleanName}` : '',
    product.origin ? `${product.origin} ${cleanName}` : ''
  ].filter(Boolean).join(', ');

  const pageUrl = `https://www.nexusexports.in/products/${category}/${subcategory}/${variety}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: 'Nexus Exports',
      images: [
        {
          url: `https://www.nexusexports.in${product.image || '/images/nexus_logo.svg'}`,
          width: 800,
          height: 600,
          alt: cleanName,
        },
      ],
      locale: 'en_US',
      type: 'website',
    }
  };
}

export default function ProductVarietyLayout({ children }) {
  return <>{children}</>;
}
