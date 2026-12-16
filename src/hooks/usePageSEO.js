import { useEffect } from 'react';

function upsertMeta(selector, attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Dynamic per-route SEO & JSON-LD structured data hook (Google Rich Snippets for all 77+ Megakem products).
 */
export function usePageSEO({ title, description, image, jsonLd }) {
  useEffect(() => {
    const prevTitle = document.title;
    if (title) {
      document.title = title;
      upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
      upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    }
    if (description) {
      upsertMeta('meta[name="description"]', 'name', 'description', description);
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
      upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    }
    if (image) {
      upsertMeta('meta[property="og:image"]', 'property', 'og:image', image);
    }

    const scriptId = 'megakem-dynamic-jsonld';
    let scriptEl = document.getElementById(scriptId);
    if (jsonLd) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.type = 'application/ld+json';
        scriptEl.id = scriptId;
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(jsonLd);
    } else if (scriptEl) {
      scriptEl.remove();
    }

    return () => {
      document.title = prevTitle;
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [title, description, image, jsonLd]);
}
