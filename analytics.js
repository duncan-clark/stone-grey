const mainSiteToken = '937ebc46f1ec478981d5672eabf62c30';
const githubHost = 'duncan-clark.github.io';
const siteTokens = new Map([
  ['stonegreyanalytics.com', mainSiteToken],
  ['www.stonegreyanalytics.com', mainSiteToken],
  [githubHost, '4075c1cd05e744af87b4980974f0d3a6'],
]);

const { hostname, pathname } = window.location;
const token = siteTokens.get(hostname);
const isStoneGreyPage = hostname !== githubHost || pathname.startsWith('/stone-grey/');

if (token && isStoneGreyPage) {
  const beacon = document.createElement('script');
  beacon.type = 'module';
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.dataset.cfBeacon = JSON.stringify({ token });
  document.body.append(beacon);
}
