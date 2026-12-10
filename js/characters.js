/* Derslerde kullanılan karakterler (çizimler SVG olarak) */
(function () {
  "use strict";

  /* Ortak yüz parçaları: gözler, yanaklar, gülümseme */
  var FACE =
    '<circle cx="43" cy="46" r="2.3" fill="#1f1b16"/>' +
    '<circle cx="57" cy="46" r="2.3" fill="#1f1b16"/>' +
    '<circle cx="38" cy="52" r="3" fill="#f87171" opacity=".35"/>' +
    '<circle cx="62" cy="52" r="3" fill="#f87171" opacity=".35"/>' +
    '<path d="M44 54 Q50 59 56 54" stroke="#1f1b16" stroke-width="2.2" fill="none" stroke-linecap="round"/>';

  /* Uzun saçlı kadın: saç rengi, ten rengi, kıyafet rengi */
  function longHair(hair, skin, neck, top, extra) {
    return (
      '<path d="M29 48 C27 24 39 15 50 15 C62 15 73 24 71 48 L73 76 C62 80 38 80 27 76 Z" fill="' + hair + '"/>' +
      '<path d="M16 100 C18 80 32 70 50 70 C68 70 82 80 84 100 Z" fill="' + top + '"/>' +
      '<rect x="44" y="58" width="12" height="14" rx="5" fill="' + neck + '"/>' +
      '<ellipse cx="50" cy="44" rx="18" ry="20" fill="' + skin + '"/>' +
      '<path d="M32 42 C32 26 42 21 52 22 C62 22 69 29 68 42 C62 36 56 30 48 31 C41 32 35 37 32 42 Z" fill="' + hair + '"/>' +
      (extra || "") +
      FACE
    );
  }

  /* Kısa saçlı kişi: saç, ten, boyun, kıyafet + isteğe bağlı bıyık, gözlük, topuz, kel */
  function shortHair(o) {
    var hair =
      o.style === "bald"
        ? '<path d="M31 42 C30 30 36 26 40 27 C38 31 36 36 31 42 Z M69 42 C70 30 64 26 60 27 C62 31 64 36 69 42 Z" fill="' + o.hair + '"/>'
        : o.style === "spiky"
          ? '<path d="M31 42 C29 28 34 22 38 24 L40 16 L45 22 L50 14 L55 22 L61 16 L62 24 C67 22 72 28 69 42 C66 34 60 30 52 31 C44 31 36 35 31 42 Z" fill="' + o.hair + '"/>'
          : '<path d="M31 42 C29 25 41 19 51 20 C63 19 72 27 69 42 C66 34 60 30 52 31 C44 31 36 35 31 42 Z" fill="' + o.hair + '"/>';
    return (
      '<path d="M16 100 C18 80 32 70 50 70 C68 70 82 80 84 100 Z" fill="' + o.top + '"/>' +
      (o.collar ? '<path d="M42 70 L50 80 L58 70 Z" fill="' + o.collar + '"/>' : "") +
      '<rect x="44" y="58" width="12" height="14" rx="5" fill="' + o.neck + '"/>' +
      (o.bun ? '<circle cx="50" cy="19" r="9" fill="' + o.hair + '"/>' : "") +
      (o.ears === false ? "" : '<circle cx="32" cy="46" r="4.5" fill="' + o.skin + '"/><circle cx="68" cy="46" r="4.5" fill="' + o.skin + '"/>') +
      '<ellipse cx="50" cy="44" rx="18" ry="20" fill="' + o.skin + '"/>' +
      hair +
      FACE +
      (o.mustache ? '<path d="M41.5 52.5 Q50 48 58.5 52.5 Q50 55 41.5 52.5 Z" fill="' + o.mustache + '"/>' : "") +
      (o.glasses ? '<g fill="none" stroke="#44403c" stroke-width="1.6"><circle cx="43" cy="46" r="5.5"/><circle cx="57" cy="46" r="5.5"/><path d="M48.5 46 L51.5 46"/></g>' : "")
    );
  }

  var CHARACTERS = {
    /* Deniz: İngilizce öğrenmek için Londra'ya gelen Türk öğrenci */
    deniz: {
      name: "Deniz",
      color: "#be123c",
      bg: "#ffe4e6",
      person: longHair("#3b2418", "#dca37c", "#c98e66", "#e11d48",
        '<circle cx="33.5" cy="55" r="1.8" fill="#fbbf24"/><circle cx="66.5" cy="55" r="1.8" fill="#fbbf24"/>')
    },
    /* Tom: Londralı, Deniz'in yeni arkadaşı */
    tom: {
      name: "Tom",
      color: "#1d4ed8",
      bg: "#dbeafe",
      person:
        '<path d="M16 100 C18 80 32 70 50 70 C68 70 82 80 84 100 Z" fill="#2563eb"/>' +
        '<path d="M42 70 L50 80 L58 70 Z" fill="#ffffff"/>' +
        '<rect x="44" y="58" width="12" height="14" rx="5" fill="#e8bb96"/>' +
        '<circle cx="32" cy="46" r="4.5" fill="#f3cfb0"/>' +
        '<circle cx="68" cy="46" r="4.5" fill="#f3cfb0"/>' +
        '<ellipse cx="50" cy="44" rx="18" ry="20" fill="#f3cfb0"/>' +
        '<path d="M31 42 C29 25 41 19 51 20 C63 19 72 27 69 42 C66 34 60 30 52 31 C44 31 36 35 31 42 Z" fill="#8b5a2b"/>' +
        FACE
    },
    /* Emma: Tom'un arkadaşı, sarı saçlı */
    emma: {
      name: "Emma",
      color: "#047857",
      bg: "#d1fae5",
      person: longHair("#e8b746", "#f6d6bd", "#e9bf9f", "#059669",
        '<path d="M50 15 C44 15 40 18 39 21 C45 19 55 19 61 21 C60 18 56 15 50 15 Z" fill="#d9a531"/>')
    },
    /* Marco: Deniz'in İtalyan sınıf arkadaşı – kıvırcık siyah saç, turuncu tişört */
    marco: {
      name: "Marco",
      color: "#c2410c",
      bg: "#ffedd5",
      person:
        '<path d="M16 100 C18 80 32 70 50 70 C68 70 82 80 84 100 Z" fill="#f97316"/>' +
        '<path d="M43 70 Q50 77 57 70" stroke="#c2410c" stroke-width="2.5" fill="none"/>' +
        '<rect x="44" y="58" width="12" height="14" rx="5" fill="#c99a72"/>' +
        '<circle cx="32" cy="46" r="4.5" fill="#deb28a"/>' +
        '<circle cx="68" cy="46" r="4.5" fill="#deb28a"/>' +
        '<ellipse cx="50" cy="44" rx="18" ry="20" fill="#deb28a"/>' +
        '<g fill="#1c1917"><circle cx="36" cy="31" r="7"/><circle cx="45" cy="25" r="8"/><circle cx="56" cy="25" r="8"/>' +
        '<circle cx="65" cy="31" r="7"/><circle cx="32" cy="39" r="5"/><circle cx="68" cy="39" r="5"/></g>' +
        FACE
    },
    /* Sam: kafede barista – beyaz tişört, kahverengi önlük, şapka */
    sam: {
      name: "Sam", color: "#0f766e", bg: "#ccfbf1",
      person: shortHair({ hair: "#7c2d12", skin: "#8d5a3b", neck: "#7a4c31", top: "#ffffff" }) +
        '<path d="M33 82 L67 82 L71 100 L29 100 Z" fill="#7c4a2d"/><path d="M36 83 L41 73 M64 83 L59 73" stroke="#7c4a2d" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M30 33 C32 20 68 20 70 33 Z" fill="#0f766e"/><rect x="28" y="31" width="44" height="5" rx="2" fill="#115e59"/>'
    },
    /* Deniz'in ailesi */
    mum: {
      name: "Mum", color: "#1d4ed8", bg: "#e0e7ff",
      person: longHair("#5b3a29", "#dca37c", "#c98e66", "#4f46e5")
    },
    dad: {
      name: "Dad", color: "#15803d", bg: "#dcfce7",
      person: shortHair({ hair: "#1c1917", skin: "#d39c74", neck: "#bf8a62", top: "#16a34a", collar: "#ffffff", mustache: "#1c1917" })
    },
    can: {
      name: "Can", color: "#a16207", bg: "#fef9c3",
      person: shortHair({ hair: "#292524", skin: "#dca37c", neck: "#c98e66", top: "#eab308", style: "spiky" })
    },
    grandma: {
      name: "Grandma", color: "#7e22ce", bg: "#f3e8ff",
      person: shortHair({ hair: "#d1d5db", skin: "#e5b590", neck: "#d4a07a", top: "#9333ea", bun: true, glasses: true, ears: false })
    },
    grandpa: {
      name: "Grandpa", color: "#92400e", bg: "#ffedd5",
      person: shortHair({ hair: "#d1d5db", skin: "#d9a47e", neck: "#c48f69", top: "#78716c", collar: "#ffffff", style: "bald", mustache: "#e5e7eb", glasses: true })
    },
    /* Mr Brown: Deniz'in yaşlı komşusu – gri saç, bıyık, gözlük, hırka */
    mrbrown: {
      name: "Mr Brown",
      color: "#92400e",
      bg: "#fef3c7",
      person:
        '<path d="M16 100 C18 80 32 70 50 70 C68 70 82 80 84 100 Z" fill="#a16207"/>' +
        '<path d="M41 70 L50 90 L59 70 Z" fill="#ffffff"/>' +
        '<path d="M48 74 L52 74 L53 88 L50 91 L47 88 Z" fill="#1e3a8a"/>' +
        '<circle cx="45" cy="93" r="1.6" fill="#713f12"/><circle cx="55" cy="93" r="1.6" fill="#713f12"/>' +
        '<rect x="44" y="58" width="12" height="14" rx="5" fill="#e2b896"/>' +
        '<circle cx="32" cy="46" r="4.5" fill="#f0cdb0"/>' +
        '<circle cx="68" cy="46" r="4.5" fill="#f0cdb0"/>' +
        '<ellipse cx="50" cy="44" rx="18" ry="20" fill="#f0cdb0"/>' +
        '<path d="M31 42 C30 30 36 26 40 27 C38 31 36 36 31 42 Z M69 42 C70 30 64 26 60 27 C62 31 64 36 69 42 Z" fill="#d1d5db"/>' +
        '<path d="M38 30 C42 25 58 25 62 30 C56 28 44 28 38 30 Z" fill="#e5e7eb"/>' +
        FACE +
        '<path d="M41.5 52.5 Q50 48 58.5 52.5 Q50 55 41.5 52.5 Z" fill="#9ca3af"/>' +
        '<g fill="none" stroke="#44403c" stroke-width="1.6"><circle cx="43" cy="46" r="5.5"/><circle cx="57" cy="46" r="5.5"/><path d="M48.5 46 L51.5 46"/></g>'
    }
  };

  /* Yuvarlak profil resmi */
  function avatar(key) {
    var c = CHARACTERS[key];
    return (
      '<span class="avatar" title="' + c.name + '">' +
      '<svg viewBox="16 14 68 68" aria-hidden="true">' +
      '<rect width="100" height="100" fill="' + c.bg + '"/>' +
      c.person +
      "</svg></span>"
    );
  }

  /* Konuşma balonu. Uzun yazılarda yazı küçülür, balon genişler */
  function bubbleSize(text) {
    var fs = text.length > 10 ? 20 : 24;
    return { fs: fs, w: Math.max(150, Math.round(text.length * fs * 0.58 + 32)) };
  }

  /* cx: balonun kuyruğu (konuşan kişinin üstü), bx: balonun ortası */
  function bubble(cx, text, color, bx) {
    var size = bubbleSize(text), fs = size.fs, w = size.w;
    if (bx === undefined) bx = cx;
    var x = bx - w / 2;
    return (
      '<rect x="' + x + '" y="22" width="' + w + '" height="54" rx="16" fill="#ffffff"/>' +
      '<path d="M' + (cx - 12) + ' 74 L' + (cx - 4) + ' 98 L' + (cx + 10) + ' 74 Z" fill="#ffffff"/>' +
      '<text x="' + bx + '" y="' + (fs === 24 ? 57 : 56) + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" ' +
      'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" fill="' + color + '">' + text + "</text>"
    );
  }

  /* Arka planlar */
  var BACKGROUNDS = {
    /* Park: gökyüzü, güneş, bulut, çimen, ağaçlar */
    park:
      '<rect width="600" height="300" fill="#e0f2fe"/>' +
      '<circle cx="540" cy="58" r="28" fill="#fde68a"/>' +
      '<g fill="#ffffff"><ellipse cx="70" cy="58" rx="36" ry="13"/><ellipse cx="94" cy="48" rx="22" ry="13"/></g>' +
      '<rect y="238" width="600" height="62" fill="#bbf7d0"/>' +
      '<rect x="34" y="170" width="12" height="80" rx="3" fill="#92400e"/>' +
      '<circle cx="40" cy="160" r="34" fill="#4ade80"/>' +
      '<rect x="554" y="180" width="12" height="70" rx="3" fill="#92400e"/>' +
      '<circle cx="560" cy="170" r="30" fill="#22c55e"/>',

    /* Londra sokağı, sabah: tuğla evler, kırmızı posta kutusu, sokak lambası */
    street: (function () {
      var out = '<rect width="600" height="300" fill="#fef9c3"/>' +
        '<circle cx="300" cy="40" r="22" fill="#fde047" opacity=".8"/>';
      /* tuğla evler */
      [[0, "#b45309"], [150, "#c2410c"], [450, "#9a3412"]].forEach(function (h) {
        var x = h[0];
        out += '<rect x="' + x + '" y="90" width="150" height="160" fill="' + h[1] + '"/>' +
          '<path d="M' + x + ' 90 L' + (x + 75) + ' 62 L' + (x + 150) + ' 90 Z" fill="#57534e"/>' +
          '<rect x="' + (x + 18) + '" y="110" width="40" height="44" fill="#e0f2fe" stroke="#ffffff" stroke-width="4"/>' +
          '<rect x="' + (x + 92) + '" y="110" width="40" height="44" fill="#e0f2fe" stroke="#ffffff" stroke-width="4"/>' +
          '<rect x="' + (x + 58) + '" y="180" width="34" height="70" rx="3" fill="#1e3a8a"/>' +
          '<circle cx="' + (x + 85) + '" cy="216" r="2.5" fill="#fbbf24"/>';
      });
      /* sokak lambası */
      out += '<rect x="372" y="120" width="6" height="128" fill="#1f2937"/>' +
        '<path d="M364 120 L386 120 L381 104 L369 104 Z" fill="#1f2937"/><rect x="368" y="108" width="14" height="10" fill="#fde68a"/>';
      /* kırmızı posta kutusu */
      out += '<rect x="408" y="196" width="26" height="52" rx="4" fill="#dc2626"/>' +
        '<path d="M406 198 Q421 180 436 198 Z" fill="#b91c1c"/><rect x="413" y="208" width="16" height="3" fill="#1f2937"/>';
      out += '<rect y="246" width="600" height="54" fill="#d6d3d1"/>' +
        '<rect y="246" width="600" height="6" fill="#a8a29e"/>';
      return out;
    })()
  };

  /* Kafe: duvar, pencere, raf, fincanlar, tezgâh */
  BACKGROUNDS.cafe =
    '<rect width="600" height="300" fill="#fdf2f8"/>' +
    '<rect y="0" width="600" height="14" fill="#0f766e"/>' +
    '<path d="M0 14 ' + (function () { var p = ""; for (var i = 0; i <= 600; i += 30) p += "L" + i + " 14 Q" + (i + 15) + " 34 " + (i + 30) + " 14 "; return p; })() + 'Z" fill="#14b8a6"/>' +
    '<rect x="20" y="110" width="130" height="100" rx="6" fill="#bae6fd" stroke="#ffffff" stroke-width="6"/>' +
    '<path d="M85 110 L85 210 M20 160 L150 160" stroke="#ffffff" stroke-width="5"/>' +
    '<rect x="455" y="128" width="130" height="6" fill="#92400e"/>' +
    '<g fill="#ffffff" stroke="#e5e7eb"><path d="M468 112 L488 112 L486 128 L470 128 Z"/><path d="M498 112 L518 112 L516 128 L500 128 Z"/><path d="M528 112 L548 112 L546 128 L530 128 Z"/></g>' +
    '<rect x="455" y="190" width="130" height="6" fill="#92400e"/>' +
    '<g fill="#fde68a"><rect x="466" y="168" width="14" height="22" rx="2"/><rect x="486" y="172" width="14" height="18" rx="2"/></g><g fill="#a7f3d0"><rect x="512" y="166" width="14" height="24" rx="2"/></g>' +
    '<rect y="246" width="600" height="54" fill="#e7e5e4"/>' +
    '<rect x="300" y="228" width="300" height="72" fill="#92400e"/><rect x="300" y="222" width="300" height="10" fill="#78350f"/>';

  /* İki balon üst üste binerse ikisini de kenarlara doğru kaydır */
  function bubbles(leftText, rightText, leftColor, rightColor) {
    var wl = bubbleSize(leftText).w, wr = bubbleSize(rightText).w;
    var bl = 190, br = 410;
    var overlap = (bl + wl / 2) + 14 - (br - wr / 2);
    if (overlap > 0) {
      bl = Math.max(wl / 2 + 8, bl - overlap / 2);
      br = Math.min(600 - wr / 2 - 8, br + overlap / 2);
      overlap = (bl + wl / 2) + 14 - (br - wr / 2);
      if (overlap > 0) { bl = Math.max(wl / 2 + 8, bl - overlap); br = Math.min(600 - wr / 2 - 8, br + overlap); }
    }
    return bubble(190, leftText, leftColor, bl) + bubble(410, rightText, rightColor, br);
  }

  /* İki kişinin konuştuğu sahne */
  function scene(leftKey, rightKey, leftText, rightText, label, setting) {
    var L = CHARACTERS[leftKey], R = CHARACTERS[rightKey];
    return (
      '<svg class="scene-svg" viewBox="0 0 600 300" role="img" aria-label="' + label + '">' +
      (BACKGROUNDS[setting] || BACKGROUNDS.park) +
      '<g transform="translate(90 100) scale(2)">' + L.person + "</g>" +
      '<g transform="translate(310 100) scale(2)">' + R.person + "</g>" +
      bubbles(leftText, rightText, L.color, R.color) +
      "</svg>"
    );
  }

  window.CHARACTERS = CHARACTERS;
  /* Kare portre (kartlarda) */
  function portrait(key) {
    var c = CHARACTERS[key];
    return (
      '<svg class="card-svg" viewBox="10 8 80 80" role="img" aria-label="' + c.name + '">' +
      '<rect x="10" y="8" width="80" height="80" fill="' + c.bg + '"/>' + c.person + "</svg>"
    );
  }

  window.CHARACTER_ART = { avatar: avatar, scene: scene, portrait: portrait, backgrounds: BACKGROUNDS };
})();
