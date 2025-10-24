const http = require('http');

// Accept BASE_URL env var (e.g., http://localhost:4000)
const BASE_URL = process.env.BASE_URL || 'http://localhost:4000';
const CHECKS = ['/api/customers', '/health'];

function doRequest(path) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      hostname: url.hostname,
      port: url.port || 80,
      path: url.pathname + url.search,
      method: 'GET',
      timeout: 10000,
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    });

    req.on('error', (err) => reject(err));
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('timeout'));
    });
    req.end();
  });
}

(async function run() {
  console.log('BASE_URL =', BASE_URL);
  for (const p of CHECKS) {
    try {
      const r = await doRequest(p);
      console.log(`CHECK ${p} -> Status: ${r.status}`);
      console.log('Body:', r.body);
      if (r.status !== 200) process.exit(2);
    } catch (e) {
      console.error(`CHECK ${p} FAILED:`, e.message || e);
      process.exit(3);
    }
  }
  process.exit(0);
})();
