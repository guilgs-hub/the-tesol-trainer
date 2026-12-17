/* The art on a badge.

   Every badge is drawn here, from four things: a shape, a metal, a number
   of pips and the family icon in the middle. The shape says which family
   it belongs to, the metal and the pips say how far up the ladder it is,
   and the icon says what it was for. Nothing is a picture file, so a badge
   can be drawn at any size, recoloured, and edited in the admin area
   without anybody having to open a drawing program. */

(function () {
  'use strict';
  var TT = window.TT = window.TT || {};
  var seq = 0;

  /* ---------------------------------------------------------- the metals */
  var METALS = {
    bronze: { hi: '#d59a66', lo: '#8c5630', rim: '#6d3f20', ink: '#3a2110' },
    silver: { hi: '#e4e8ec', lo: '#9aa2aa', rim: '#767f88', ink: '#2c3238' },
    gold:   { hi: '#f2cf7c', lo: '#bd8c26', rim: '#946b15', ink: '#3a2a06' },
    jade:   { hi: '#7cc0b6', lo: '#2f6760', rim: '#214a45', ink: '#0d2320' },
    rose:   { hi: '#e8a98d', lo: '#b9674a', rim: '#954c32', ink: '#3c1b0f' },
    onyx:   { hi: '#6f7b86', lo: '#2b333b', rim: '#1a2027', ink: '#e9eef2' }
  };
  var ORDER = ['bronze', 'silver', 'gold', 'jade', 'rose', 'onyx'];

  /* the enamel inside the frame, one per family tone */
  var ENAMEL = {
    teal:  ['#3b6f68', '#234944'],
    gold:  ['#c89341', '#96681d'],
    terra: ['#cf6a48', '#9c4423'],
    peach: ['#dc9b7c', '#ad6b4c'],
    deep:  ['#2a524d', '#15302c'],
    plum:  ['#7a5570', '#4e3448'],
    sky:   ['#5a8fa8', '#366276']
  };

  /* --------------------------------------------------------- the shapes */
  /* Each returns a path on a 100 x 100 field, centred on 50,46. */

  function rosette(r) {
    var pts = [], n = 12, i;
    for (i = 0; i < n * 2; i++) {
      var ang = (Math.PI * i) / n - Math.PI / 2;
      var rad = i % 2 ? r : r * 0.86;
      pts.push((50 + Math.cos(ang) * rad).toFixed(2) + ',' + (46 + Math.sin(ang) * rad).toFixed(2));
    }
    return 'M' + pts.join('L') + 'Z';
  }

  function polygon(r, n, turn) {
    var pts = [], i;
    for (i = 0; i < n; i++) {
      var ang = (Math.PI * 2 * i) / n - Math.PI / 2 + (turn || 0);
      pts.push((50 + Math.cos(ang) * r).toFixed(2) + ',' + (46 + Math.sin(ang) * r).toFixed(2));
    }
    return 'M' + pts.join('L') + 'Z';
  }

  function shield(r) {
    var w = r * 0.92, t = 46 - r, b = 46 + r * 1.02;
    return 'M' + (50 - w) + ',' + (t + r * 0.1) +
      'Q' + (50 - w) + ',' + t + ' ' + (50 - w + 3) + ',' + t +
      'L' + (50 + w - 3) + ',' + t +
      'Q' + (50 + w) + ',' + t + ' ' + (50 + w) + ',' + (t + r * 0.1) +
      'L' + (50 + w) + ',' + (46 + r * 0.26) +
      'Q' + (50 + w) + ',' + (b - r * 0.2) + ' 50,' + b +
      'Q' + (50 - w) + ',' + (b - r * 0.2) + ' ' + (50 - w) + ',' + (46 + r * 0.26) + 'Z';
  }

  function starDisc(r) {
    var pts = [], n = 8, i;
    for (i = 0; i < n * 2; i++) {
      var ang = (Math.PI * i) / n - Math.PI / 2;
      var rad = i % 2 ? r : r * 0.74;
      pts.push((50 + Math.cos(ang) * rad).toFixed(2) + ',' + (46 + Math.sin(ang) * rad).toFixed(2));
    }
    return 'M' + pts.join('L') + 'Z';
  }

  var SHAPES = {
    rosette: function (r) { return rosette(r); },
    shield:  function (r) { return shield(r); },
    star:    function (r) { return starDisc(r); },
    hex:     function (r) { return polygon(r, 6, 0); },
    disc:    function (r) { return polygon(r, 48, 0); },
    laurel:  function (r) { return polygon(r, 48, 0); }
  };

  TT.badgeShapes = ['rosette', 'shield', 'star', 'hex', 'disc', 'laurel'];
  TT.badgeMetals = ORDER;
  TT.badgeEnamels = Object.keys(ENAMEL);

  /* which shape belongs to which family, unless a badge says otherwise */
  var FAMILY_SHAPE = {
    lessons: 'rosette', downloads: 'shield', mocks: 'star',
    workshops: 'hex', courses: 'laurel'
  };

  /* the metal for step i of a ladder n long: always starts at bronze and
     reaches the top metal on the last step, whatever the ladder's length */
  function metalFor(i, n) {
    if (n <= 1) return 'gold';
    var top = Math.min(ORDER.length, Math.max(3, n)) - 1;
    return ORDER[Math.round((i / (n - 1)) * top)];
  }
  TT.badgeMetalFor = metalFor;

  /* ----------------------------------------------------------- drawing */
  /* opts: shape, metal, enamel, icon, pips, locked, ribbon            */
  TT.badgeArt = function (opts, size) {
    opts = opts || {};
    var s = size || 96;
    var id = 'ba' + (++seq);
    var m = METALS[opts.metal] || METALS.bronze;
    var en = ENAMEL[opts.enamel] || ENAMEL.teal;
    var shape = SHAPES[opts.shape] ? opts.shape : 'rosette';
    var pips = Math.max(0, Math.min(6, opts.pips || 0));
    var out = [];

    out.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" ' +
      'width="' + s + '" height="' + s + '" class="bart' + (opts.locked ? ' locked' : '') +
      '" role="img" aria-hidden="true">');

    out.push('<defs>' +
      '<linearGradient id="' + id + 'm" x1="0" y1="0" x2="0.4" y2="1">' +
        '<stop offset="0" stop-color="' + m.hi + '"/>' +
        '<stop offset="1" stop-color="' + m.lo + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'e" x1="0" y1="0" x2="0.3" y2="1">' +
        '<stop offset="0" stop-color="' + en[0] + '"/>' +
        '<stop offset="1" stop-color="' + en[1] + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="0.7" y2="1">' +
        '<stop offset="0" stop-color="#fff" stop-opacity=".34"/>' +
        '<stop offset="0.5" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '</defs>');

    /* the ribbon tails go behind everything */
    if (opts.ribbon) {
      out.push('<path d="M38,70 L30,96 L44,88 L50,96 L50,70Z" fill="' + m.lo + '"/>' +
               '<path d="M62,70 L70,96 L56,88 L50,96 L50,70Z" fill="' + m.rim + '"/>');
    }

    /* the frame, then the enamel field inside it */
    out.push('<path d="' + SHAPES[shape](40) + '" fill="' + m.rim + '"/>');
    out.push('<path d="' + SHAPES[shape](37.5) + '" fill="url(#' + id + 'm)"/>');
    out.push('<circle cx="50" cy="46" r="27.5" fill="' + m.rim + '"/>');
    out.push('<circle cx="50" cy="46" r="26" fill="url(#' + id + 'e)"/>');

    /* laurels for a course badge, so the big one reads as the big one */
    if (shape === 'laurel') {
      out.push('<g fill="none" stroke="' + m.hi + '" stroke-width="2.1" ' +
        'stroke-linecap="round" opacity=".92">' +
        '<path d="M22,34 Q14,52 26,68"/><path d="M78,34 Q86,52 74,68"/></g>' +
        '<g fill="' + m.hi + '" opacity=".92">' +
        '<ellipse cx="18.5" cy="43" rx="4.4" ry="2.4" transform="rotate(-38 18.5 43)"/>' +
        '<ellipse cx="18" cy="53" rx="4.4" ry="2.4" transform="rotate(-12 18 53)"/>' +
        '<ellipse cx="21.5" cy="62" rx="4.4" ry="2.4" transform="rotate(16 21.5 62)"/>' +
        '<ellipse cx="81.5" cy="43" rx="4.4" ry="2.4" transform="rotate(38 81.5 43)"/>' +
        '<ellipse cx="82" cy="53" rx="4.4" ry="2.4" transform="rotate(12 82 53)"/>' +
        '<ellipse cx="78.5" cy="62" rx="4.4" ry="2.4" transform="rotate(-16 78.5 62)"/>' +
        '</g>');
    }

    /* the family icon, dropped into the middle at the right size */
    var glyph = TT.icon ? TT.icon(opts.icon || 'trophy', 24) : '';
    if (glyph) {
      var inner = glyph.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
      out.push('<g transform="translate(50,46) scale(1.05) translate(-12,-12)" ' +
        'fill="none" stroke="' + m.hi + '" stroke-width="1.6" ' +
        'stroke-linecap="round" stroke-linejoin="round">' + inner + '</g>');
    }

    /* the pips: how far up the ladder this one sits */
    if (pips) {
      var i, step = 7.4, left = 50 - ((pips - 1) * step) / 2;
      out.push('<g>');
      for (i = 0; i < pips; i++) {
        out.push('<circle cx="' + (left + i * step).toFixed(2) + '" cy="80.5" r="2.4" fill="' +
          m.rim + '"/><circle cx="' + (left + i * step).toFixed(2) +
          '" cy="80" r="2.4" fill="' + m.hi + '"/>');
      }
      out.push('</g>');
    }

    /* one soft sheen across the top left, so it reads as metal */
    out.push('<path d="' + SHAPES[shape](37.5) + '" fill="url(#' + id + 'g)"/>');
    out.push('</svg>');
    return out.join('');
  };

  /* ------------------------------------------------- uploaded artwork */
  /* What a picture has to be to work everywhere it is shown. The wall
     draws it at 76 across, the admin shelf at 68 and the shareable picture
     at 380, so 512 square is sharp on every screen without being heavy. */
  TT.badgeFile = {
    types: ['image/png', 'image/svg+xml', 'image/jpeg', 'image/webp'],
    exts:  { 'image/png': 'png', 'image/svg+xml': 'svg',
             'image/jpeg': 'jpg', 'image/webp': 'webp' },
    maxBytes: 1024 * 1024,
    ideal: 512,
    least: 256,
    square: true,

    /* plain words for the admin area, kept in one place so the rules and
       what the screen says can never drift apart */
    rules: 'PNG with a transparent background works best. SVG, JPG and WebP ' +
           'are fine too. Square, 512 by 512 pixels; anything from 256 up is ' +
           'accepted and larger is scaled down. Up to 1 MB.',

    /* is this file usable? returns null, or a sentence saying why not */
    check: function (file) {
      if (!file) return 'No file chosen.';
      if (this.types.indexOf(file.type) < 0) {
        return 'That is a ' + (file.type || 'kind of file') +
          '. Badge art has to be PNG, SVG, JPG or WebP.';
      }
      if (file.size > this.maxBytes) {
        return 'That file is ' + Math.round(file.size / 1024) +
          ' KB. The limit is 1 MB, so save it smaller.';
      }
      return null;
    },

    /* how big the picture actually is, so a too-small or oblong one can be
       pointed out before it goes up. SVG has no fixed size, so it passes. */
    measure: function (file) {
      return new Promise(function (done) {
        if (file.type === 'image/svg+xml') return done(null);
        var url = URL.createObjectURL(file);
        var img = new Image();
        img.onload = function () {
          URL.revokeObjectURL(url);
          done({ w: img.naturalWidth, h: img.naturalHeight });
        };
        img.onerror = function () { URL.revokeObjectURL(url); done(null); };
        img.src = url;
      });
    },

    /* a note about the shape, when there is something worth saying */
    note: function (size) {
      if (!size) return '';
      if (this.square && size.w !== size.h) {
        return 'It is ' + size.w + ' by ' + size.h + ', not square, so it will ' +
               'be squashed to fit. A square picture looks better.';
      }
      if (Math.min(size.w, size.h) < this.least) {
        return 'It is only ' + Math.min(size.w, size.h) + ' on its short side, so ' +
               'it will look soft. ' + this.ideal + ' is the size to aim for.';
      }
      return '';
    }
  };

  /* The picture a learner downloads and posts. This one is not shown on the
     wall, so it does not need a clear background and it does not have to be
     square: it is a finished card with the badge, its name and whatever else
     is drawn on it. Room is left for a bigger file because it is a full
     picture rather than a small mark. */
  TT.badgeCardFile = Object.assign({}, TT.badgeFile, {
    maxBytes: 3 * 1024 * 1024,
    ideal: 1080,
    least: 600,
    square: false,
    rules: 'The finished picture they post. PNG or JPG, square 1080 by 1080 ' +
           'for Instagram, or landscape 1200 by 630 for LinkedIn. Anything ' +
           'from 600 on its short side is accepted. Up to 3 MB. Leave it ' +
           'empty and the platform draws one from the badge itself.'
  });

  /* The face of a badge: your own picture when there is one, otherwise the
     art drawn above. Everything that shows a badge goes through here, so a
     picture you upload turns up on the wall, in the admin area and in the
     shareable picture without anything else having to know about it. */
  TT.badgeFace = function (b, size) {
    var s = size || 96;
    var url = b && (b.image_url || (b.art && b.art.image_url));
    if (url) {
      return '<img class="bart bimg' + (b.locked || (b.art && b.art.locked) ? ' locked' : '') +
        '" src="' + String(url).replace(/"/g, '&quot;') + '" alt="" width="' + s +
        '" height="' + s + '" loading="lazy">';
    }
    return TT.badgeArt(b && b.art ? b.art : b, s);
  };

  /* work out the art for a badge that carries no art of its own */
  TT.badgeArtFor = function (b) {
    return {
      shape:  b.shape  || FAMILY_SHAPE[b.family] || 'rosette',
      metal:  b.metal  || metalFor((b.step || 1) - 1, b.of || 1),
      enamel: b.enamel || b.tone || 'teal',
      icon:   b.icon   || 'trophy',
      pips:   b.pips == null ? (b.step || 0) : b.pips,
      ribbon: b.ribbon == null ? b.family === 'courses' : !!b.ribbon,
      image_url: b.image_url || null
    };
  };
})();
