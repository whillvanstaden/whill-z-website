/* Configure only data/impact-config.json. No URL means no donation button. */
function validCampaignUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && ['backabuddy.co.za', 'www.backabuddy.co.za'].includes(url.hostname)
      && !url.username && !url.password && !url.port
      && /^\/(?:campaign\/[^/]+|champion\/project\/[^/]+)\/?$/.test(url.pathname);
  } catch { return false; }
}
if (typeof module !== 'undefined') module.exports = { validCampaignUrl };
if (typeof document !== 'undefined') {
  fetch('../data/impact-config.json', { cache: 'no-store' }).then(response => {
    if (!response.ok) throw new Error('Configuration unavailable');
    return response.json();
  }).then(config => {
    const link = document.getElementById('mission-support-link');
    if (link && validCampaignUrl(config.backaBuddyCampaignUrl)) {
      link.href = config.backaBuddyCampaignUrl;
      link.hidden = false;
    }
  }).catch(() => { /* Fail closed: never expose an unset or invalid destination. */ });
}
