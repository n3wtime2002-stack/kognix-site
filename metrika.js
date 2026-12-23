(function (m, e, t, r, i, k, a) {
  m[i] =
    m[i] ||
    function () {
      (m[i].a = m[i].a || []).push(arguments);
    };
  m[i].l = 1 * new Date();
  for (var j = 0; j < document.scripts.length; j++) {
    if (document.scripts[j].src === r) return;
  }
  k = e.createElement(t);
  a = e.getElementsByTagName(t)[0];
  k.async = 1;
  k.src = r;
  a.parentNode.insertBefore(k, a);
})(
  window,
  document,
  'script',
  'https://mc.yandex.ru/metrika/tag.js?id=115423358',
  'ym'
);

window.ym(115423358, 'init', {
  ssr: true,
  webvisor: true,
  clickmap: true,
  ecommerce: 'dataLayer',
  referrer: document.referrer,
  url: location.href,
  accurateTrackBounce: true,
  trackLinks: true,
});

// Track key Kognix funnel events: web app launches & APK downloads
document.addEventListener('click', function (ev) {
  var link = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
  if (!link) return;
  var href = link.getAttribute('href') || '';
  if (href.indexOf('.apk') !== -1 || href.indexOf('rustore.ru') !== -1) {
    window.ym(115423358, 'reachGoal', 'download_apk');
  } else if (href.indexOf('/app') !== -1 || href === './app/' || href === '../app/') {
    window.ym(115423358, 'reachGoal', 'open_web_app');
  }
});

if (location.pathname.indexOf('/app') === 0) {
  window.ym(115423358, 'reachGoal', 'play_web_app');
}
