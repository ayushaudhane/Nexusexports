const fs = require('fs');

let fileContent = fs.readFileSync('src/data/exportData.js', 'utf8');

// Replace the subTitle containing the purity string
fileContent = fileContent.replace(/subTitle: "Export Quality • Purity ≥ 98% • Moisture ≤ 12%",/g, 'subTitle: "Premium Export Grade",');

// Remove unwanted key features (like Product: ..., Shelf Life: ...) from all pulses
fileContent = fileContent.replace(/"Product: Split Pigeon Peas \/ Toor Dal \(Export Quality\)",/g, '');
fileContent = fileContent.replace(/"Product: Split Bengal Gram \/ Chana Dal \(Export Quality\)",/g, '');
fileContent = fileContent.replace(/"Product: Split Green Gram \/ Moong Dal \(Export Quality\)",/g, '');
fileContent = fileContent.replace(/"Product: Red Lentils \/ Masoor Dal \(Export Quality\)",/g, '');
fileContent = fileContent.replace(/"Product: Kabuli Chickpeas \/ Kabuli Chana \(Export Quality\)",/g, '');
fileContent = fileContent.replace(/"Product: Desi Chickpeas \/ Desi Chana \(Export Quality\)",/g, '');

fileContent = fileContent.replace(/"Shelf Life: 12 months under suitable storage conditions",?/g, '');
fileContent = fileContent.replace(/"Shelf Life: 12 months under suitable storage conditions"/g, '');

// Clean up commas in arrays
fileContent = fileContent.replace(/,\s*,/g, ',');
fileContent = fileContent.replace(/\[\s*,/g, '[');

// Make the specs numerical values after words, and minimalistic
// E.g., "Moisture: ≤ 12%" -> "Moisture: 12% Max"
fileContent = fileContent.replace(/"Moisture: ≤ 12%"/g, '"Moisture: 12% Max"');
fileContent = fileContent.replace(/"Foreign Matter: ≤ 0.5%"/g, '"Foreign Matter: 0.5% Max"');
fileContent = fileContent.replace(/"Other Edible Grains: ≤ 0.5%"/g, '"Other Edible Grains: 0.5% Max"');
fileContent = fileContent.replace(/"Damaged Grains: ≤ 2%"/g, '"Damaged Grains: 2% Max"');
fileContent = fileContent.replace(/"Broken Grains: ≤ 2%"/g, '"Broken Grains: 2% Max"');
fileContent = fileContent.replace(/"Broken \/ Split Grains: ≤ 2%"/g, '"Broken / Split Grains: 2% Max"');
fileContent = fileContent.replace(/"Weevilled Grains: ≤ 1%"/g, '"Weevilled Grains: 1% Max"');
fileContent = fileContent.replace(/"Damaged\/Broken: ≤ 2%"/g, '"Damaged/Broken: 2% Max"');

// Remove "Product: ...", "Quality: Export Quality" and "Shelf Life: ..." from specs as well
fileContent = fileContent.replace(/"Product: [^"]+",\n/g, '');
fileContent = fileContent.replace(/"Quality: Export Quality",\n/g, '');
fileContent = fileContent.replace(/"Shelf Life: [^"]+",?/g, '');

// Save it back
fs.writeFileSync('src/data/exportData.js', fileContent);
console.log("Updated exportData.js successfully!");
