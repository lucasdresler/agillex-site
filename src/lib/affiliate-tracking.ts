export interface AffiliateReferral {
  code: string;
  clickedAt: string;
  clickProof: string;
}

const CODE_REGEX = /^AL-(?:[A-F0-9]{8}|[0-9]{5})$/;
const CLICK_AT_REGEX = /T.*(?:Z|[+-]\d{2}:\d{2})$/;
const PROOF_REGEX = /^[a-f0-9]{64}$/i;
const TRACK_ENDPOINT = 'https://alllogiconline.com.br/api/track.php';
const MAX_AGE_SECONDS = 5184000; // 60 dias

function isValidCode(value: string): boolean {
  return CODE_REGEX.test(value);
}

function isValidClickAt(value: string): boolean {
  return CLICK_AT_REGEX.test(value) && Number.isFinite(Date.parse(value));
}

function isValidProof(value: string): boolean {
  return PROOF_REGEX.test(value);
}

function getCookieDomain(): string {
  if (typeof window === 'undefined') return '';
  const host = window.location.hostname;
  if (host === 'agillex.com.br' || host.endsWith('.agillex.com.br')) {
    return '.agillex.com.br';
  }
  return '';
}

function readCookie(name: string): string {
  if (typeof document === 'undefined') return '';
  const prefix = `${name}=`;
  const item = document.cookie.split('; ').find((part) => part.startsWith(prefix));
  if (!item) return '';
  try {
    return decodeURIComponent(item.slice(prefix.length));
  } catch {
    return '';
  }
}

function writeCookie(name: string, value: string, maxAge = MAX_AGE_SECONDS): void {
  if (typeof document === 'undefined') return;
  const domain = getCookieDomain();
  const domainPart = domain ? `; Domain=${domain}` : '';
  const securePart = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/${domainPart}${securePart}; SameSite=Lax`;
}

function clearCookie(name: string): void {
  writeCookie(name, '', 0);
}

export function getStoredAffiliateReferral(): AffiliateReferral | null {
  const code = readCookie('alllogic_partner_ref_client').trim().toUpperCase();
  if (!isValidCode(code)) return null;
  const rawClickAt = readCookie('alllogic_partner_ref_client_clicked_at').trim();
  const rawProof = readCookie('alllogic_partner_ref_client_click_proof').trim().toLowerCase();
  const hasSignedProof = isValidClickAt(rawClickAt) && isValidProof(rawProof);
  return {
    code,
    clickedAt: hasSignedProof ? rawClickAt : '',
    clickProof: hasSignedProof ? rawProof : '',
  };
}

function isHubCheckoutHost(hostname: string): boolean {
  return hostname === 'hub.agillex.com.br' || hostname === 'hub.alllogiconline.com.br';
}

function decorateAnchor(anchor: HTMLAnchorElement, referral: AffiliateReferral): void {
  if (!anchor?.href) return;
  try {
    const url = new URL(anchor.href, window.location.href);
    if (!isHubCheckoutHost(url.hostname)) return;
    url.searchParams.set('ref', referral.code);
    if (referral.clickedAt && referral.clickProof) {
      url.searchParams.set('ref_at', referral.clickedAt);
      url.searchParams.set('ref_proof', referral.clickProof);
    } else {
      url.searchParams.delete('ref_at');
      url.searchParams.delete('ref_proof');
    }
    anchor.href = url.toString();
  } catch {
    // Ignora URLs inválidas
  }
}

export function initAffiliateTracking(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};

  const params = new URLSearchParams(window.location.search);
  const queryCode = (params.get('ref') || '').trim().toUpperCase();
  const queryClickAt = (params.get('ref_at') || '').trim();
  const queryProof = (params.get('ref_proof') || '').trim().toLowerCase();

  let referral: AffiliateReferral | null = null;
  let needsRemoteTrack = false;

  if (isValidCode(queryCode)) {
    writeCookie('alllogic_partner_ref_client', queryCode);
    if (isValidClickAt(queryClickAt) && isValidProof(queryProof)) {
      writeCookie('alllogic_partner_ref_client_clicked_at', queryClickAt);
      writeCookie('alllogic_partner_ref_client_click_proof', queryProof);
      referral = { code: queryCode, clickedAt: queryClickAt, clickProof: queryProof };
    } else {
      clearCookie('alllogic_partner_ref_client_clicked_at');
      clearCookie('alllogic_partner_ref_client_click_proof');
      referral = { code: queryCode, clickedAt: '', clickProof: '' };
      needsRemoteTrack = true;
    }
  } else {
    referral = getStoredAffiliateReferral();
  }

  if (!referral) return () => {};

  const currentReferral: AffiliateReferral = referral;
  const decorateAll = () => {
    document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((anchor) => {
      decorateAnchor(anchor, currentReferral);
    });
  };

  let trackingPending = false;
  let trackingPromise: Promise<void> = Promise.resolve();

  decorateAll();

  const onClick = (event: MouseEvent) => {
    const target = event.target;
    const anchor = target instanceof Element ? target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!anchor) return;
    let isTarget = false;
    try {
      const url = new URL(anchor.href, window.location.href);
      isTarget = isHubCheckoutHost(url.hostname);
    } catch {
      return;
    }
    if (isTarget && trackingPending) {
      event.preventDefault();
      trackingPromise.finally(() => {
        decorateAnchor(anchor, currentReferral);
        window.location.assign(anchor.href);
      });
      return;
    }
    decorateAnchor(anchor, currentReferral);
  };

  document.addEventListener('click', onClick, true);

  if (needsRemoteTrack) {
    trackingPending = true;
    trackingPromise = fetch(TRACK_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: currentReferral.code, path: window.location.pathname }),
      keepalive: true,
    })
      .then((res) => res.json())
      .then((data: { ok?: boolean; clickedAt?: unknown; clickProof?: unknown }) => {
        if (
          data?.ok &&
          typeof data.clickedAt === 'string' &&
          typeof data.clickProof === 'string' &&
          isValidClickAt(data.clickedAt) &&
          isValidProof(data.clickProof)
        ) {
          currentReferral.clickedAt = data.clickedAt;
          currentReferral.clickProof = data.clickProof.toLowerCase();
          writeCookie('alllogic_partner_ref_client_clicked_at', currentReferral.clickedAt);
          writeCookie('alllogic_partner_ref_client_click_proof', currentReferral.clickProof);
          decorateAll();
        }
      })
      .catch(() => {})
      .finally(() => {
        trackingPending = false;
        decorateAll();
      });
  }

  return () => {
    document.removeEventListener('click', onClick, true);
  };
}
