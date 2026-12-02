// CSS Imports for Vite bundling
import './assets/css/icons.css';
import './assets/css/style.css';
import './assets/css/glassmorphism.css';
import './assets/css/project-icons.css';
import './assets/css/luxury-effects.css';
import './assets/css/skeleton-loader.css';
import './assets/css/smartbot.css';
import './assets/css/light-mode.css';

// Skeleton controller — manages media/Turnstile skeletons
import './assets/js/skeleton-loader.js';

// Core Site Interactions (critical — loaded immediately)
import './assets/js/script.js';

// Premium Micro-interactions (cursor, ripple, counters — needed on first paint)
import './assets/js/micro-interactions.js';

// Defer non-critical JS to after first paint to improve FCP/LCP/TBT
window.addEventListener('load', () => {
  const schedule = window.requestIdleCallback || ((fn) => setTimeout(fn, 150));

  // Project lightbox — only activates on card click
  schedule(() => import('./assets/js/project-lightbox.js'));

  // AI Chatbot (AURA) — defer so it doesn't compete with hero LCP or initial TBT
  setTimeout(() => import('./assets/js/smartbot.js'), 600);
});

// 3D Background: only on desktop (pointer:fine) to protect mobile PageSpeed score.
// Three.js is ~500KB of JS that blocks the main thread on phones.
// Mobile users get the dark canvas background (looks fine, no visible loss).
const isDesktop = window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;

if (isDesktop) {
  window.addEventListener('load', () => {
    // Small delay to ensure main thread is free after first paint
    setTimeout(() => {
      import('./assets/js/three-enhanced.js').then(mod => {
        mod.initThreeScene();
      }).catch(() => {
        // Graceful fallback if Three.js fails to load
        console.warn('3D scene unavailable');
      });
    }, 200);
  });
}


