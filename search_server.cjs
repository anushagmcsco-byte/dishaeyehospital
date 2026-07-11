const fs = require('fs');
const path = require('path');

function searchDir(dir, depth = 0) {
  if (depth > 4) return []; // limit depth to avoid infinite loop or slowness
  let results = [];
  try {
    const list = fs.readdirSync(dir);
    list.forEach(file => {
      const filePath = path.join(dir, file);
      try {
        const stat = fs.statSync(filePath);
        if (stat && stat.isDirectory()) {
          if (!['node_modules', 'proc', 'sys', 'dev', 'lib', 'lib64', 'etc', 'usr', 'bin', 'sbin', 'boot', 'opt'].includes(file)) {
            results = results.concat(searchDir(filePath, depth + 1));
          }
        } else {
          // If created/modified in the last 15 minutes and is an image
          const ageMinutes = (Date.now() - stat.mtimeMs) / (1000 * 60);
          if (ageMinutes < 15 && /\.(png|jpg|jpeg|webp|gif)$/i.test(file)) {
            results.push({ path: filePath, ageMinutes });
          }
        }
      } catch (e) {}
    });
  } catch (e) {}
  return results;
}

console.log('Searching /tmp ...');
console.log('Images in /tmp:', searchDir('/tmp'));
console.log('Searching /app ...');
console.log('Images in /app:', searchDir('/app'));
console.log('Searching current dir ...');
console.log('Images in current dir:', searchDir('.'));
