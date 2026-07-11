const fs = require('fs');
const path = require('path');

function searchAll(dir, depth = 0) {
  if (depth > 6) return [];
  let results = [];
  try {
    const list = fs.readdirSync(dir);
    list.forEach(file => {
      const filePath = path.join(dir, file);
      try {
        const stat = fs.statSync(filePath);
        if (stat && stat.isDirectory()) {
          if (!['node_modules', 'proc', 'sys', 'dev', 'lib', 'lib64', 'etc', 'usr', 'bin', 'sbin', 'boot', 'opt', 'sys', 'usr', 'run'].includes(file)) {
            results = results.concat(searchAll(filePath, depth + 1));
          }
        } else {
          if (/\.(png|jpg|jpeg|webp)$/i.test(file)) {
            results.push({ path: filePath, size: stat.size, mtime: stat.mtime });
          }
        }
      } catch (e) {}
    });
  } catch (e) {}
  return results;
}

console.log('Searching everywhere for uploaded image...');
console.log('Found images:', searchAll('/'));
