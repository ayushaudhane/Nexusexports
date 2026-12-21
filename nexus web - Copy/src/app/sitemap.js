import { blogPosts } from '@/data/blogData';
import { exportCategories, productVarieties } from '@/data/exportData';

export default function sitemap() {
  const baseUrl = 'https://www.nexusexports.in';

  const routes = [
    '',
    '/about',
    '/products',
    '/markets',
    '/process',
    '/quality',
    '/certifications',
    '/blog',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamically build all deep product routes
  const productRoutes = [];
  exportCategories.forEach(category => {
    // Top-level category page
    productRoutes.push({
      url: `${baseUrl}/products/${category.id}`,
      lastModified: new Date().toISOString().split('T')[0],
      changeFrequency: 'monthly',
      priority: 0.9,
    });

    // Check if category has varieties inside `productVarieties`
    Object.keys(productVarieties).forEach(subcategoryKey => {
      const varieties = productVarieties[subcategoryKey];
      varieties.forEach(variety => {
        // We know the route structure is /products/[category]/[subcategory]/[variety]
        // Example: /products/rice/basmati/1121
        // We need to match the category properly. Based on data structure, we'll map them explicitly.
        let catUrl = category.id;
        
        // This is a naive inclusion, let's map accurately based on the variety's implied category
        // Actually, in `exportData.js`, subcategory keys are like 'rice-basmati', 'spice-whole', etc.
        if (subcategoryKey.includes(catUrl) || 
           (catUrl === 'spices' && subcategoryKey.includes('spice')) ||
           (catUrl === 'pulses' && subcategoryKey.includes('pulse'))) 
        {
           productRoutes.push({
             url: `${baseUrl}/products/${catUrl}/${subcategoryKey}/${variety.id}`,
             lastModified: new Date().toISOString().split('T')[0],
             changeFrequency: 'monthly',
             priority: 0.8,
           });
        }
      });
    });
  });

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishDate).toISOString().split('T')[0] || new Date().toISOString().split('T')[0],
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...routes, ...productRoutes, ...blogRoutes];
}
