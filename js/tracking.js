const CAMPAIGN_KEYS = [
  'ltm_source', 'ltm_category', 'ltm_typ', 'utm_source', 'utm_medium', 'utm_campaign',
  'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'msclkid', 'fbclid'
];
const STORAGE_KEY = 'cp_campaign_params_v1';
const CONSENT_KEY = 'cp_consent_v1';
const GTM_ID = ''; // À renseigner après validation et fourniture du conteneur GTM.

function readStoredCampaigns() {
  try { return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
}

export function captureCampaignParams() {
  const stored = readStoredCampaigns();
  const current = new URLSearchParams(location.search);
  for (const key of CAMPAIGN_KEYS) {
    const value = current.get(key);
    if (value) stored[key] = value;
  }
  try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored)); } catch { /* storage may be disabled */ }
  return stored;
}

export function preserveCampaignParams(href) {
  if (!href) return href;
  let url;
  try { url = new URL(href, location.origin); } catch { return href; }
  const isKnownLpHost = url.hostname === 'comparateurpro.fr' || url.hostname.endsWith('.comparateurpro.fr');
  if (url.origin !== location.origin && !isKnownLpHost) return href;
  const external = url.origin !== location.origin;
  const stored = captureCampaignParams();
  for (const [key, value] of Object.entries(stored)) {
    if (!url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return external ? url.toString() : url.pathname + url.search + url.hash;
}

export function trackEvent(event, extra = {}) {
  const allowed = new Set([
    'page_view', 'cta_click', 'form_open', 'form_start', 'form_step_validated',
    'form_error', 'form_submit_success', 'lead_qualified', 'lead_accepted', 'lead_billed'
  ]);
  if (!allowed.has(event)) return;
  const consent = (() => { try { return JSON.parse(localStorage.getItem(CONSENT_KEY) || '{}'); } catch { return {}; } })();
  // Never add form values or other personal data to analytics.
  if (consent.analytics !== true) return;
  const safe = {};
  for (const [key, value] of Object.entries(extra)) {
    if (['page_type', 'page_path', 'page_priority', 'form_name', 'step_number', 'cta_name', 'campaign_source'].includes(key)) {
      safe[key] = String(value).slice(0, 100);
    }
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...safe });
}

export function enableTagManagerAfterConsent() {
  if (!GTM_ID || document.querySelector('[data-gtm-loader]')) return;
  const consent = (() => { try { return JSON.parse(localStorage.getItem(CONSENT_KEY) || '{}'); } catch { return {}; } })();
  if (consent.analytics !== true) return;
  const script = document.createElement('script');
  script.dataset.gtmLoader = 'true';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
  document.head.append(script);
}

export function campaignSnapshot() {
  const values = captureCampaignParams();
  return Object.fromEntries(Object.entries(values).filter(([k]) => CAMPAIGN_KEYS.includes(k)));
}
