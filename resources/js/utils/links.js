// Link rules for the home page: only in-page "#anchors" and external http(s)
// links are allowed. Links to other pages of this site are dropped entirely.

export function localHref(h) {
    if (!h) return '';
    if (/^https?:/.test(h)) return h;
    const m = String(h).match(/^\/portfolio#(.*)$/);
    if (m) return '#' + m[1];
    if (h.charAt(0) === '#') return h;
    return '';
}

export function otherPage(l) {
    const raw = l && l.href ? String(l.href) : '';
    return !!raw && !localHref(raw);
}

export function isExternal(h) {
    return typeof h === 'string' && h.indexOf('http') === 0;
}

export const pad2 = (n) => String(n).padStart(2, '0');

export const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
