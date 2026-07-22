const fs = require('fs');
const path = require('path');

const directory = 'C:/Users/chait/.gemini/antigravity-ide/scratch/TrustDefend/frontend/src';

const colorMapping = {
  '900': '950', // Backgrounds become darker
  '800': '900', // Cards become neutral-900
  '700': '800',
  '600': '700',
  '500': '500',
  '400': '400',
  '300': '300',
  '200': '200',
  '100': '100',
  '50': '50'
};

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir(directory, function(filePath) {
  if (filePath.endsWith('.jsx') || filePath.endsWith('.css') || filePath.endsWith('.js')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // We only want to replace dark mode slate colors
    // Regex matches dark: followed by prefix (bg, text, border, etc.) followed by -slate- followed by number
    content = content.replace(/dark:([a-z]+-)?slate-(\d{2,3})(\/\d+)?/g, (match, prefix, number, opacity) => {
      const newPrefix = prefix || '';
      const newOpacity = opacity || '';
      // If we have a mapped value, use it, otherwise keep the same number
      const newNumber = colorMapping[number] || number;
      return `dark:${newPrefix}neutral-${newNumber}${newOpacity}`;
    });

    if (content !== original) {
      fs.writeFileSync(filePath, content);
      console.log(`Updated ${filePath}`);
    }
  }
});
