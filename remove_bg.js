const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, 'public/images/logo.png');
const outputPath = path.join(__dirname, 'public/images/logo_no_bg.png');

sharp(inputPath)
  .removeAlpha()
  .toFile(outputPath)
  .then(() => {
    console.log('Background removed from logo.png and saved as logo_no_bg.png');
  })
  .catch(err => {
    console.error('Error processing image:', err);
  });
