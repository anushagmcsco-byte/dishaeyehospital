const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'dist') {
        results = results.concat(walk(filePath));
      }
    } else {
      if (/\.(png|jpg|jpeg|webp|gif|svg)$/i.test(file)) {
        results.push(filePath);
      }
    }
  });
  return results;
}

console.log('Images found:', walk('.'));
