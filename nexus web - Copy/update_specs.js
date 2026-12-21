const fs = require('fs');

let content = fs.readFileSync('src/data/exportData.js', 'utf8');

// Replacements for rice-basmati categories
content = content.replace(
  'specs: ["Multiple Processing Options", "Elongation up to 22 MM", "World Renowned Grade"]',
  'specs: ["Processing: Multiple Options", "Elongation: Up to 22 MM", "Grade: World Renowned"]'
);
content = content.replace(
  'specs: ["High Yield", "Elongation up to 19 MM", "Middle East Favorite"]',
  'specs: ["Yield: High", "Elongation: Up to 19 MM", "Market: Middle East Favorite"]'
);
content = content.replace(
  'specs: ["Extra Long Grain", "Elongation up to 20 MM", "Commercial Processing"]',
  'specs: ["Grain Type: Extra Long", "Elongation: Up to 20 MM", "Usage: Commercial Processing"]'
);
content = content.replace(
  'specs: ["Rich Aroma", "Elongation up to 19 MM", "Excellent Taste"]',
  'specs: ["Aroma: Rich", "Elongation: Up to 19 MM", "Taste: Excellent"]'
);
content = content.replace(
  'specs: ["Traditional Aroma", "Elongation up to 17 MM", "Perfect for Biryani"]',
  'specs: ["Aroma: Traditional", "Elongation: Up to 17 MM", "Usage: Perfect for Biryani"]'
);

// Replacements for non-basmati categories
content = content.replace(
  'specs: ["High Demand", "Economical", "Bulk Export Quality"]',
  'specs: ["Demand: High", "Type: Economical", "Quality: Bulk Export"]'
);
content = content.replace(
  'specs: ["Medium Grain", "Aromatic", "Lightweight"]',
  'specs: ["Grain: Medium", "Aroma: Present", "Weight: Lightweight"]'
);
content = content.replace(
  'specs: ["High Demand", "Elongation up to 15.50 MM", "Great Taste"]',
  'specs: ["Demand: High", "Elongation: Up to 15.50 MM", "Taste: Great"]'
);
content = content.replace(
  'specs: ["Cost Effective", "Elongation up to 14.50 MM", "Bulk Export Quality"]',
  'specs: ["Type: Cost Effective", "Elongation: Up to 14.50 MM", "Quality: Bulk Export"]'
);

fs.writeFileSync('src/data/exportData.js', content);
console.log('Specs updated.');
