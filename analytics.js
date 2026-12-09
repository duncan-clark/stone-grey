const measurementId = 'G-Y9YEWY2H2D';
const preferenceKey = 'stone-grey-analytics';
const cookiePrefix = 'stonegrey';
const disableKey = `ga-disable-${measurementId}`;
const settings = document.getElementById('analytics-settings');
const consentForm = document.getElementById('analytics-consent');

function enableAnalytics() {
  window[disableKey] = false;
  if (document.getElementById('stone-grey-google-tag')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: 'none',
    cookie_prefix: cookiePrefix,
    cookie_flags: 'SameSite=Lax;Secure',
    page_location: window.location.origin + window.location.pathname,
    page_referrer: document.referrer ? new URL(document.referrer).origin : '',
  });

  const tag = document.createElement('script');
  tag.id = 'stone-grey-google-tag';
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(tag);
}

function disableAnalytics() {
  window[disableKey] = true;
  const sessionCookie = `${cookiePrefix}_ga_${measurementId.slice(2)}`;
  for (const name of [`${cookiePrefix}_ga`, sessionCookie]) {
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax; Secure`;
  }
}

let preference;
try {
  preference = localStorage.getItem(preferenceKey);
} catch {
  // In browsers that block storage, a choice applies to the current page.
}

consentForm.hidden = false;
settings.open = preference !== 'allow' && preference !== 'decline';
if (preference === 'allow') enableAnalytics();

consentForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const choice = event.submitter.value;
  try {
    localStorage.setItem(preferenceKey, choice);
  } catch {
    // The choice still applies to this page.
  }

  if (choice === 'allow') enableAnalytics();
  else disableAnalytics();

  settings.open = false;
  settings.querySelector('summary').focus();
});
