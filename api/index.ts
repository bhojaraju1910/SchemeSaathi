import type { IncomingMessage, ServerResponse } from 'http';
import { createApp } from '../server/src/app.ts';

const app = createApp();

export default function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.url) {
    try {
      const parsed = new URL(req.url, 'http://localhost');
      const route = parsed.searchParams.get('route');
      if (route !== null) {
        parsed.searchParams.delete('route');
        const cleanRoute = route.replace(/^\/+/, '');
        const qs = parsed.searchParams.toString();
        req.url = `/api/${cleanRoute}${qs ? `?${qs}` : ''}`;
      }
    } catch {
      // Keep original req.url if URL parsing fails
    }
  }
  return app(req as any, res as any);
}
