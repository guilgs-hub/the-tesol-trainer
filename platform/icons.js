/* A small set of line icons, drawn rather than fetched, so they inherit the
   colour around them and stay sharp at any size. Each one is 24 by 24 and
   uses currentColor, so a rail icon and a badge icon can be the same shape
   at different sizes. */

(function () {
  'use strict';
  var TT = window.TT = window.TT || {};

  var P = {
    /* ------------------------------------------------- navigation */
    home:      '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-6h5v6"/>',
    courses:   '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/>' +
               '<path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
    resources: '<path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h4l2 2.5h7A1.5 1.5 0 0 1 20 10v7.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/>',
    badges:    '<circle cx="12" cy="9.5" r="5.5"/><path d="M12 7.2l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z"/>' +
               '<path d="M8.4 14.4 7 21l5-2.2L17 21l-1.4-6.6"/>',
    notes:     '<path d="M6 3.5h9L19 7.5V20a.5.5 0 0 1-.5.5h-12A.5.5 0 0 1 6 20z"/>' +
               '<path d="M14.5 3.5V8H19"/><path d="M9 12h6M9 15.5h6"/>',
    students:  '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/>' +
               '<circle cx="17" cy="9.5" r="2.3"/><path d="M15 14.6c3 .1 5.5 1.9 5.5 4.4"/>',
    admin:     '<path d="M5 7h14M5 12h14M5 17h14"/><circle cx="9" cy="7" r="2"/>' +
               '<circle cx="15" cy="12" r="2"/><circle cx="8" cy="17" r="2"/>',
    profile:   '<circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 20c0-3.6 3.2-6 7.2-6s7.2 2.4 7.2 6"/>',
    live:      '<circle cx="12" cy="12" r="3"/><path d="M7.4 7.4a6.5 6.5 0 0 0 0 9.2M16.6 16.6a6.5 6.5 0 0 0 0-9.2"/>' +
               '<path d="M4.6 4.6a10.5 10.5 0 0 0 0 14.8M19.4 19.4a10.5 10.5 0 0 0 0-14.8"/>',
    search:    '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l4.5 4.5"/>',

    /* ------------------------------------------------ badge families */
    book:      '<path d="M3.5 5.5c3-1 5.8-1 8.5.8 2.7-1.8 5.5-1.8 8.5-.8v12c-3-1-5.8-1-8.5.8-2.7-1.8-5.5-1.8-8.5-.8z"/>' +
               '<path d="M12 6.3v12"/>',
    magnifier: '<path d="M4.5 4.5h8L16 8v3"/><path d="M4.5 4.5v15h5"/>' +
               '<circle cx="15.5" cy="15.5" r="4"/><path d="M18.4 18.4 21 21"/>',
    stopwatch: '<circle cx="12" cy="13.5" r="7"/><path d="M12 9.8v3.7l2.4 1.6"/>' +
               '<path d="M9.6 3.5h4.8"/><path d="M12 3.5v3"/><path d="M18.6 7.2l1.6-1.6"/>',
    trophy:    '<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 5.5H5a2.5 2.5 0 0 0 2.5 2.5"/>' +
               '<path d="M16.5 5.5H19a2.5 2.5 0 0 1-2.5 2.5"/><path d="M12 13.5V17"/><path d="M8.5 20h7"/>' +
               '<path d="M9.8 17h4.4l.7 3H9.1z"/>',
    people:    '<circle cx="8" cy="8" r="2.8"/><circle cx="16" cy="8" r="2.8"/>' +
               '<path d="M2.8 19c0-3 2.3-5 5.2-5s5.2 2 5.2 5"/><path d="M14.4 14.2c3 0 6.8 1.5 6.8 4.8"/>',

    /* ------------------------------------------------------- other */
    chevron:   '<path d="M14.5 6.5 9 12l5.5 5.5"/>',
    chat:      '<path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.6-4A8 8 0 1 1 20 11.5z"/>',
    money:     '<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/>' +
               '<circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v5M18 9.5v5"/>',
    bell:      '<path d="M18 9a6 6 0 1 0-12 0c0 5-2 6.5-2 6.5h16S18 14 18 9z"/>' +
               '<path d="M13.7 19.5a2 2 0 0 1-3.4 0"/>',
    inbox:     '<path d="M3 13h4l1.5 2.5h7L17 13h4"/>' +
               '<path d="M5.5 4.5h13l2.5 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-16A1.5 1.5 0 0 1 2 18v-5z"/>',
    download:  '<path d="M12 3v12"/><path d="M7.5 10.5 12 15l4.5-4.5"/>' +
               '<path d="M4 17v2.5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V17"/>',
    share:     '<path d="M12 3v12"/><path d="M8 6.5 12 2.5l4 4"/>' +
               '<path d="M5 12v7.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V12"/>'
  };

  /* Marks that are filled rather than drawn in line: the WhatsApp one is
     the service's own, so it is the glyph people look for, not a drawing of
     a telephone. The handset is a hole in the bubble, which is why both
     parts sit in one path with the even-odd rule: it needs no background
     colour and works on any button. */
  var SOLID = {
    whatsapp:
      'M12 2.3a9.7 9.7 0 0 0-8.3 14.8L2.4 21.6l4.7-1.2A9.7 9.7 0 1 0 12 2.3z' +
      'M9.3 7.4c-.2-.4-.3-.4-.5-.4h-.5c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3' +
      'c.1.2 2 3.1 4.9 4.2 2.4.9 2.9.8 3.4.7.5 0 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3' +
      '-.1-.1-.3-.2-.5-.3l-1.9-.9c-.3-.1-.5-.2-.7.1l-.7.9c-.1.2-.3.2-.5.1' +
      '-.3-.1-1.2-.4-2.2-1.3-.8-.7-1.4-1.6-1.5-1.9-.1-.2 0-.4.1-.5l.4-.5' +
      'c.1-.2.2-.3.3-.5.1-.2 0-.3 0-.5l-.9-2z'
  };

  /* name -> svg markup. size is in pixels; stroke width scales with it. */
  TT.icon = function (name, size) {
    var s = size || 20;

    if (SOLID[name]) {
      return '<svg xmlns="http://www.w3.org/2000/svg" class="ic ic-' + name + '" ' +
        'width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="currentColor" ' +
        'aria-hidden="true" focusable="false"><path fill-rule="evenodd" ' +
        'clip-rule="evenodd" d="' + SOLID[name] + '"/></svg>';
    }

    var d = P[name];
    if (!d) return '';
    /* the namespace matters: without it the same markup will not load as an
       image, which is how the shareable badge picture draws its icon */
    return '<svg xmlns="http://www.w3.org/2000/svg" class="ic ic-' + name + '" ' +
      'width="' + s + '" height="' + s + '" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true" focusable="false">' + d + '</svg>';
  };

  TT.iconNames = Object.keys(P).concat(Object.keys(SOLID));

  /* Fill every <span class="ico" data-i="name"> on the page. */
  TT.paintIcons = function (root) {
    (root || document).querySelectorAll('[data-i]').forEach(function (el) {
      var want = el.dataset.i;
      if (!P[want] && !SOLID[want]) return;
      el.innerHTML = TT.icon(want, el.dataset.size ? +el.dataset.size : 20);
    });
  };
})();
