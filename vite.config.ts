import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

import type { ViteDevServer } from 'vite';
import type { IncomingMessage, ServerResponse } from 'http';

// Simple middleware to run API routes locally for dev
const apiProxy = () => {
  return {
    name: 'api-proxy',
    configureServer(server: ViteDevServer) {
      server.middlewares.use(async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
        if (req.url && req.url.startsWith('/api/')) {
          try {
            // Buffer the request body for POST requests since Vercel does this automatically
            if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
              let body = '';
              req.on('data', (chunk: any) => {
                body += chunk.toString();
              });
              await new Promise(resolve => req.on('end', resolve));
              if (body) {
                try {
                  (req as any).body = JSON.parse(body);
                } catch(e) {
                  (req as any).body = body;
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
              (res as any).status = (code: number) => { res.statusCode = code; return res; };
              (res as any).json = (data: any) => { 
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(data)); 
              };
              (res as any).send = (data: any) => { res.end(data); };
              
              return module.default(req, res);
            }
          } catch (e: any) {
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

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  Object.assign(process.env, env);

  return {
    plugins: [
      react(),
      tailwindcss(),
      tsconfigPaths(),
      apiProxy()
    ],
    server: {
      port: 3000,
    }
  };
});
