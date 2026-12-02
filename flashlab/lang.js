// Dil seçimi: ?lang=tr|en > daha önce seçilen > telefon dili (Türkçe ise tr, değilse en).
(function () {
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('fl-lang'); } catch (e) {}
  var nav = (navigator.language || 'en').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en';
  var lang = q === 'tr' || q === 'en' ? q : saved === 'tr' || saved === 'en' ? saved : nav;

  function apply(l) {
    document.documentElement.lang = l;
    var btns = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i].getAttribute('data-set-lang') === l);
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
  }
  apply(lang);
  document.addEventListener('DOMContentLoaded', function () {
    apply(document.documentElement.lang);
    var btns = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var l = this.getAttribute('data-set-lang');
        try { localStorage.setItem('fl-lang', l); } catch (e) {}
        apply(l);
      });
    }
  });
})();
