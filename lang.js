(function () {
  var paramLang = null;
  try {
    var qs = new URLSearchParams(window.location.search).get('lang');
    if (qs === 'nl' || qs === 'en') paramLang = qs;
  } catch (e) {}

  var saved = null;
  try { saved = localStorage.getItem('kinderkiosk_lang'); } catch (e) {}
  var browser = (navigator.language || 'en').toLowerCase().startsWith('nl') ? 'nl' : 'en';
  var initial = paramLang || ((saved === 'nl' || saved === 'en') ? saved : browser);

  function apply(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang;
    try { localStorage.setItem('kinderkiosk_lang', lang); } catch (e) {}

    var titleAttr = document.documentElement.getAttribute('data-title-' + lang);
    if (titleAttr) document.title = titleAttr;

    var descAttr = document.documentElement.getAttribute('data-desc-' + lang);
    if (descAttr) {
      var meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', descAttr);
    }

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      var active = btn.getAttribute('data-set-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  apply(initial);
  window.addEventListener('DOMContentLoaded', function () {
    apply(document.documentElement.getAttribute('data-lang') || initial);
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        apply(btn.getAttribute('data-set-lang'));
      });
    });
  });
})();
