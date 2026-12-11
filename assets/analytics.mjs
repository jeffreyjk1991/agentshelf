// Optional Vercel page views only. Neon remains the source for AIBin traffic and actions.
const hosts = new Set(['https://www.aibin.me', 'https://aibin.me']);
const excluded = new Set(['/privacy', '/my-agents', '/shared-agent', '/make-agent', '/newsletter', '/offline']);
const publicPath = path => typeof path === 'string' && /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path) && !excluded.has(path);
const endpoint = (value, name) => typeof value === 'string' &&
  /^\/(?:[A-Za-z0-9_-]+\/)+[A-Za-z0-9_.-]+$/.test(value) && value.endsWith('/' + name);

// Static HTML has no bundler. Only emit the local loader in production builds.
export function analyticsTag(env, path, index = true) {
  if (env.VERCEL_ENV !== 'production' || !index || !publicPath(path)) return '';
  try {
    const config = env.VERCEL_OBSERVABILITY_CLIENT_CONFIG
      ? JSON.parse(env.VERCEL_OBSERVABILITY_CLIENT_CONFIG).analytics ?? {} : {};
    const src = config.scriptSrc ?? '/_vercel/insights/script.js';
    if (!endpoint(src, 'script.js')) return '';
    const view = config.viewEndpoint ?? src.replace(/\/script\.js$/, '/view');
    if (!endpoint(view, 'view')) return '';
    return `<script type="module" src="/assets/analytics.mjs" data-script-src="${src}" data-view-endpoint="${view}" data-page-path="${path}"></script>`;
  } catch { return ''; }
}

function canTrack(win, doc, path) {
  try {
    const nav = win.navigator, url = new URL(win.location.href);
    if (!hosts.has(url.origin) || !publicPath(path) || url.pathname !== path || url.search || url.hash || url.username || url.password) return false;
    if (nav.globalPrivacyControl || ['1', 'yes'].includes(nav.doNotTrack) || win.doNotTrack === '1' || win.localStorage.getItem('agentshelf:analytics-off') === '1') return false;
    if (nav.webdriver || /bot|crawler|spider|headless|curl|wget|python-requests/i.test(nav.userAgent || '')) return false;
    if (doc.referrer) {
      const ref = new URL(doc.referrer);
      if (!['https:', 'http:'].includes(ref.protocol) || ref.search || ref.hash || ref.username || ref.password) return false;
      // Only a clean public internal path or a cross-origin origin-only referrer.
      if (hosts.has(ref.origin) ? !publicPath(ref.pathname) : ref.pathname !== '/') return false;
    }
    return true;
  } catch { return false; } // Fail closed when privacy settings cannot be read.
}

export function startAnalytics(win, doc) {
  try {
    const tag = doc.querySelector('script[type="module"][src="/assets/analytics.mjs"]');
    if (!tag) return false;
    const {scriptSrc, viewEndpoint, pagePath} = tag.dataset;
    if (!endpoint(scriptSrc, 'script.js') || !endpoint(viewEndpoint, 'view') || !canTrack(win, doc, pagePath)) return false;
    // Never install a second collector if the SDK or a known loader already exists.
    if (win.va || win.vaq || win.vai || Array.from(doc.scripts).some(s => {
      if (!s.src) return false;
      const u = new URL(s.src, win.location.origin);
      return (u.origin === win.location.origin && [scriptSrc, '/_vercel/insights/script.js'].includes(u.pathname)) ||
        ['cdn.vercel-insights.com', 'va.vercel-scripts.com'].includes(u.hostname);
    })) return false;
    let sent = false;
    win.va = (...args) => (win.vaq ||= []).push(args);
    // Install the documented beforeSend hook before loading the official script.
    win.va('beforeSend', event => {
      try {
        if (sent || event?.type !== 'pageview' || !canTrack(win, doc, pagePath)) return null;
        const url = new URL(event.url, win.location.origin);
        if (url.origin !== win.location.origin || url.pathname !== pagePath || url.search || url.hash || url.username || url.password) return null;
        sent = true; // Static site: at most one accepted view per document.
        return {type: "pageview", url: url.origin + url.pathname};
      } catch { return null; }
    });
    const script = doc.createElement('script');
    script.src = scriptSrc;
    script.dataset.viewEndpoint = viewEndpoint;
    script.defer = true;
    script.referrerPolicy = 'no-referrer';
    doc.head.appendChild(script);
    return true;
  } catch { return false; } // Analytics must never prevent the marketplace from working.
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') startAnalytics(window, document);
