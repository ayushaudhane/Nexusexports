const fs = require('fs');
const path = require('path');

const sourceDir = 'C:\\Users\\Anshu01\\.gemini\\antigravity-ide\\brain\\84b5dcd6-7dbe-433a-9fb1-e6bfc207c3d4\\.user_uploaded';
const targetDir = 'C:\\Users\\Anshu01\\OneDrive\\Desktop\\nexus web\\public\\images';

const filesToCopy = [
  { src: 'media_1787624156883.jpg', dest: 'sona_masoori_rice.jpg' },
  { src: 'media_1787624308359.jpg', dest: 'ir64_rice.jpg' },
  { src: 'media_1787624355732.png', dest: 'sharbati_rice.png' },
  { src: 'media_1787624434480.png', dest: 'pr14_rice.png' }
];

for (const file of filesToCopy) {
  const srcPath = path.join(sourceDir, file.src);
  const destPath = path.join(targetDir, file.dest);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied ${file.src} to ${file.dest}`);
  } else {
    console.error(`File not found: ${srcPath}`);
  }
}
