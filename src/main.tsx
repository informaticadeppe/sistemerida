import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { loadRuntimeConfig } from './lib/config.ts';

// Load runtime configuration before rendering the app
async function initializeApp() {
  // Prerendered blog pages are served as pure static HTML for SEO.
  // Intentionally skip React mounting so the crawler-facing markup stays
  // lightweight and self-contained — no client-side hydration needed.
  if (
    document
      .querySelector('meta[name="prerender-static-page"]')
      ?.getAttribute('content') === 'blog'
  ) {
    return;
  }

  // Render immediately so the first paint never waits on the network. The
  // runtime config is optional for this landing page and resolves in the
  // background, so a slow or hanging /api/config cannot blank the page.
  createRoot(document.getElementById('root')!).render(<App />);

  await loadRuntimeConfig();
}

// Initialize the app
initializeApp();
