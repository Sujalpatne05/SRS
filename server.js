const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = Number(process.env.SRS_PORT || 3000);

const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json'
};

function getContentType(filePath) {
  // Extract extension, handling files with @ in the name
  let ext;
  if (filePath.includes('@')) {
    // For files like "file.css@dpl=...", get extension before @
    const beforeAt = filePath.split('@')[0];
    ext = path.extname(beforeAt);
  } else {
    ext = path.extname(filePath);
  }
  return mimeTypes[ext] || 'application/octet-stream';
}

function findFileWithPattern(dir, pattern) {
  try {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      if (file.includes(pattern) || file.startsWith(pattern)) {
        return path.join(dir, file);
      }
    }
  } catch (e) {
    return null;
  }
  return null;
}

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  let pathname = parsedUrl.pathname;

  console.log('Request:', pathname);

  // Handle Next.js image optimization URLs
  if (pathname.startsWith('/_next/image/')) {
    const imageUrl = parsedUrl.query.url;
    const width = parsedUrl.query.w || '640';
    const quality = parsedUrl.query.q || '75';
    
    if (imageUrl) {
      // Remove leading slash and decode
      let imagePath = decodeURIComponent(imageUrl).replace(/^\//, '');
      let filePath = path.join(__dirname, imagePath);
      
      console.log('Image requested:', imagePath);
      
      // Check if file exists in root
      if (fs.existsSync(filePath)) {
        const ext = path.extname(filePath);
        const contentType = mimeTypes[ext] || 'application/octet-stream';
        
        fs.readFile(filePath, (err, data) => {
          if (err) {
            res.writeHead(404);
            res.end('Not found');
          } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
          }
        });
        return;
      }
      
      // If not found, check in _next/image directory with the malformed filename
      const nextImageDir = path.join(__dirname, '_next', 'image');
      const urlEncoded = imageUrl.replace(/\//g, '%2F');
      const pattern = `index.html@url=${urlEncoded}&w=${width}`;
      
      console.log('Looking for pattern:', pattern);
      
      try {
        const files = fs.readdirSync(nextImageDir);
        for (const file of files) {
          if (file.startsWith(pattern)) {
            const foundPath = path.join(nextImageDir, file);
            console.log('✓ Found:', file.substring(0, 60));
            
            // Determine content type from the URL, not the filename
            const ext = path.extname(imagePath);
            const contentType = mimeTypes[ext] || 'image/jpeg';
            
            fs.readFile(foundPath, (err, data) => {
              if (err) {
                res.writeHead(404);
                res.end('Not found');
              } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(data);
              }
            });
            return;
          }
        }
      } catch (e) {
        console.log('Error reading _next/image:', e.message);
      }
      
      console.log('✗ File not found:', imagePath);
    }
    
    res.writeHead(404);
    res.end('Image not found: ' + imageUrl);
    return;
  }

  // Handle root
  if (pathname === '/') {
    pathname = '/index.html';
  }

  // Build file path
  let filePath = path.join(__dirname, pathname);

  // Handle files with @ symbol (Vercel deployment artifacts)
  if (pathname.includes('@')) {
    // The filename IS the actual file on disk - just use it as-is
    // Don't split at @, the whole thing including @ is the filename
    filePath = path.join(__dirname, pathname);
  }

  // Check if file exists
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found: ' + pathname);
      return;
    }

    // Get file extension and content type
    const contentType = getContentType(filePath);

    // Read and serve file
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('Server error');
      } else {
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
      }
    });
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
