import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import siteVisit from './api/site-visit.js';

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    {
      name: 'local-site-visit-api',
      configureServer(server) {
        const env = loadEnv(mode, server.config.envDir, 'WHATSAPP_');
        for (const [name, value] of Object.entries(env)) process.env[name] ??= value;

        server.middlewares.use('/api/site-visit', async (req, res) => {
          const json = (status, value) => {
            res.statusCode = status;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(value));
          };

          if (req.method === 'POST') {
            try {
              let body = '';
              for await (const chunk of req.iterator({ destroyOnReturn: false })) {
                body += chunk;
                if (body.length > 4096) return json(413, { accepted: false });
              }
              req.body = JSON.parse(body);
            } catch {
              return json(400, { accepted: false });
            }
          }

          await siteVisit(req, {
            setHeader: (name, value) => res.setHeader(name, value),
            status: (code) => ({ json: (value) => json(code, value) }),
          });
        });
      },
    },
  ],
}));
