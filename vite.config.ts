import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Simple middleware to run API routes locally for dev
const apiProxy = () => {
  return {
    name: 'api-proxy',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url && req.url.startsWith('/api/')) {
          try {
            // Buffer the request body for POST requests since Vercel does this automatically
            if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
              let body = '';
              req.on('data', chunk => {
                body += chunk.toString();
              });
              await new Promise(resolve => req.on('end', resolve));
              if (body) {
                try {
                  req.body = JSON.parse(body);
                } catch(e) {
                  req.body = body;
                }
              }
            }

            const urlPath = req.url.split('?')[0]; // strip query string
            const funcName = urlPath.replace('/api/', '');
            let filePath = path.resolve(__dirname, 'api', `${funcName}.js`);
            
            // support .ts as well
            if (!fs.existsSync(filePath)) {
               filePath = path.resolve(__dirname, 'api', `${funcName}.ts`);
            }

            if (fs.existsSync(filePath)) {
              // Dynamic import with query param to bypass cache
              const module = await import(`file://${filePath}?t=${Date.now()}`);
              
              // Add simple res helpers
              res.status = (code) => { res.statusCode = code; return res; };
              res.json = (data) => { 
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(data)); 
              };
              res.send = (data) => { res.end(data); };
              
              return module.default(req, res);
            }
          } catch (e) {
            console.error('API Proxy Error:', e);
            if (!res.headersSent) {
               res.statusCode = 500;
               res.setHeader('Content-Type', 'application/json');
               return res.end(JSON.stringify({ error: e.message }));
            }
            return;
          }
        }
        next();
      });
    }
  };
};

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    tsconfigPaths(),
    apiProxy()
  ],
  server: {
    port: 3000,
  }
});
