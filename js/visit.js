/* ==========================================================================
   Anonymous visit count only (Determindle has no ads), driven by the shared site config:
   https://ryanbrosius.com/webgames/site-config.js (repo Ryan-Brosius/webgames).
   - Visit count: one anonymous +1 per browser per day. No personal data.
   ========================================================================== */
(() => {
    'use strict';
    const C = window.SITE_CONFIG || {};

    // ---- anonymous daily visit ----
    try {
        const b = C.statsBackend;
        const day = new Date().toDateString();
        if (b && b.base && localStorage.getItem('kit-visit:determindle') !== day) {
            localStorage.setItem('kit-visit:determindle', day);
            const dev = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
            const url = b.type === 'worker'
                ? `${b.base.replace(/\/$/, '')}/hit/determindle-visits`
                : `${b.base.replace(/\/$/, '')}/hit/${encodeURIComponent(b.namespace + (dev ? '-dev' : ''))}/determindle-visits`;
            fetch(url, { method: b.type === 'worker' ? 'POST' : 'GET', cache: 'no-store' }).catch(() => {});
        }
    } catch { /* storage off */ }
})();
