// Preloaded via --import in the end-to-end test: serves fixture pages instead of hitting the portals.
import { PAGES } from './pages.js';

// MOCK_BLOCKED=UK,AU: those TopCashback sites answer every request with the 403 page they have served
// automated requests since December 2026. Requests to them are counted in MOCK_BLOCKED_HITS_FILE.
const BLOCK_PAGE = '<!DOCTYPE html><html lang="en-GB"><head><title>Having trouble accessing TopCashback?</title></head><body><div class="utility-box"><h1 class="utility-box__header">Having trouble accessing TopCashback?</h1><p class="utility-box__text">We temporarily launched some additional security measures to protect our members and our services.</p></div></body></html>';
const BLOCKED_HOSTS = (process.env.MOCK_BLOCKED ?? '').split(',').filter(Boolean)
    .map((c) => ({ UK: 'www.topcashback.co.uk', AU: 'www.topcashback.com.au', US: 'www.topcashback.com' })[c.trim().toUpperCase()]);
let blockedHits = 0;

globalThis.__cashbackFetchPage = async (url) => {
    if (BLOCKED_HOSTS.includes(new URL(url).host)) {
        blockedHits++;
        if (process.env.MOCK_BLOCKED_HITS_FILE) (await import('node:fs')).writeFileSync(process.env.MOCK_BLOCKED_HITS_FILE, String(blockedHits));
        return { url, finalUrl: url, status: 403, html: BLOCK_PAGE };
    }
    const page = PAGES[url];
    if (!page) return { url, finalUrl: url, status: 404, html: '' };
    return { url, finalUrl: page.finalUrl ?? url, status: page.status ?? 200, html: page.html };
};
