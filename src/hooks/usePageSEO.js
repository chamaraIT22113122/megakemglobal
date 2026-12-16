import { useEffect } from 'react';

const SITE_ORIGIN = 'https://megakemglobal.com';

function toAbsoluteUrl(pathOrUrl) {
  if (!pathOrUrl) return `${SITE_ORIGIN}/assets/images/Megakem-White-1024x1024_25bfb000db.png`;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const clean = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_ORIGIN}${clean}`;
}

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

function upsertCanonical(href) {
  if (!href) return;
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Full SEO, OpenGraph, Twitter Card, Canonical URL & JSON-LD structured data hook
 * powering Google Rich Snippets & Search Engine recommendations for all 77+ products & 8 services.
 */
export function usePageSEO({ title, description, keywords, image, type = 'website', canonicalPath, jsonLd }) {
  useEffect(() => {
    const prevTitle = document.title;
    const absImage = toAbsoluteUrl(image);
    const canonicalUrl = canonicalPath
      ? `${SITE_ORIGIN}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`
      : `${SITE_ORIGIN}${window.location.pathname}`;

    if (title) {
      document.title = title;
      upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
      upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    }
    if (description) {
      const cleanDesc = String(description).replace(/\s+/g, ' ').trim().slice(0, 165);
      upsertMeta('meta[name="description"]', 'name', 'description', cleanDesc);
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', cleanDesc);
      upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', cleanDesc);
    }
    if (keywords) {
      upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywords);
    }

    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'MEGAKEM Global');
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', absImage);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absImage);
    upsertCanonical(canonicalUrl);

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
  }, [title, description, keywords, image, type, canonicalPath, jsonLd]);
}
