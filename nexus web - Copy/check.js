const fs = require("fs");
const path = require("path");
const content = fs.readFileSync("src/data/exportData.js", "utf8");
const regex = /image:\s*"([^"]+)"/g;
let match;
const missing = [];
while ((match = regex.exec(content)) !== null) {
  const imgPath = match[1];
  const fullPath = path.join("public", imgPath);
  if (!fs.existsSync(fullPath) && !missing.includes(imgPath)) {
    missing.push(imgPath);
  }
}
const regex2 = /"(\/images\/[^"]+)"/g;
while ((match = regex2.exec(content)) !== null) {
  const imgPath = match[1];
  const fullPath = path.join("public", imgPath);
  if (!fs.existsSync(fullPath) && !missing.includes(imgPath)) {
    missing.push(imgPath);
  }
}
console.log("Missing:");
missing.forEach(m => console.log(m));
