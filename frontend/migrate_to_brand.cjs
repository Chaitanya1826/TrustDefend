const fs = require('fs');
const path = require('path');

const directory = 'C:/Users/chait/.gemini/antigravity-ide/scratch/TrustDefend/frontend/src';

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

    // Replace all occurrences of slate and neutral with brand
    // This handles bg-slate-900, text-neutral-500, dark:border-slate-800, etc.
    content = content.replace(/(text|bg|border|ring|divide|from|to|via)-slate-(\d{2,3})(\/\d+)?/g, '$1-brand-$2$3');
    content = content.replace(/(text|bg|border|ring|divide|from|to|via)-neutral-(\d{2,3})(\/\d+)?/g, '$1-brand-$2$3');

    // Also replace in CSS
    if (filePath.endsWith('index.css')) {
      content = content.replace(/slate/g, 'brand');
      // Fix specific issue if neutral was added
      content = content.replace(/neutral/g, 'brand');
    }

    if (content !== original) {
      fs.writeFileSync(filePath, content);
      console.log(`Updated ${filePath}`);
    }
  }
});
