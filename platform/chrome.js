/* Puts the platform's band on top of a course page, so the courses do not
   look like separate websites. The course keeps its own styling below it. */
(function () {
  'use strict';
  if (window.__ttChrome) return;
  window.__ttChrome = true;

  function depth() {
    /* how far below the site root this page sits */
    var parts = location.pathname.split('/').filter(Boolean);
    parts.pop();
    return parts.length;
  }
  var up = new Array(depth() + 1).join('../') || './';

  function build() {
    if (document.querySelector('.tt-band')) return;
    var band = document.createElement('div');
    band.className = 'tt-band';
    band.innerHTML =
      '<a class="tt-home" href="' + up + 'index.html">' +
        '<img src="' + up + 'logo.png" alt="The TESOL Trainer">' +
      '</a>' +
      '<span class="tt-sp"></span>' +
      '<a class="tt-back" href="' + up + 'index.html">All courses</a>';
    document.body.insertBefore(band, document.body.firstChild);
    document.documentElement.classList.add('tt-chromed');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
