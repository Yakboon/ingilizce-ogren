/* Küçük resimler: günün saatleri, el sallama, el sıkışma … */
(function () {
  "use strict";

  function frame(bg, inner, label) {
    return (
      '<svg class="card-svg" viewBox="0 0 160 110" role="img" aria-label="' + (label || "") + '">' +
      '<rect width="160" height="110" rx="14" fill="' + bg + '"/>' + inner + "</svg>"
    );
  }

  var RAYS = function (cx, cy, r1, r2, color) {
    var out = "";
    for (var i = 0; i < 8; i++) {
      var a = (Math.PI / 4) * i;
      out += '<line x1="' + (cx + Math.cos(a) * r1).toFixed(1) + '" y1="' + (cy + Math.sin(a) * r1).toFixed(1) +
        '" x2="' + (cx + Math.cos(a) * r2).toFixed(1) + '" y2="' + (cy + Math.sin(a) * r2).toFixed(1) +
        '" stroke="' + color + '" stroke-width="4" stroke-linecap="round"/>';
    }
    return out;
  };

  /* Kalkık el (el sallama) */
  var HAND =
    '<g fill="#f3cfb0" stroke="#c98e66" stroke-width="2" stroke-linejoin="round">' +
    '<path d="M66 92 L64 58 C64 54 70 54 70 58 L71 40 C71 36 77 36 77 40 L78 34 C78 30 84 30 84 34 L85 40 C85 36 91 36 91 40 L91 62 L96 54 C98 50 104 52 102 57 L92 82 C89 89 84 92 78 92 Z"/>' +
    "</g>";

  var ICONS = {
    /* Sabah: güneş doğuyor */
    morning: frame("#fef3c7",
      '<rect y="74" width="160" height="36" fill="#bbf7d0"/>' +
      '<clipPath id="cm"><rect width="160" height="74"/></clipPath>' +
      '<g clip-path="url(#cm)"><circle cx="80" cy="76" r="22" fill="#f59e0b"/>' + RAYS(80, 76, 28, 38, "#f59e0b") + "</g>" +
      '<path d="M0 74 L160 74" stroke="#86efac" stroke-width="3"/>', "sabah"),
    /* Öğleden sonra: tepede güneş */
    afternoon: frame("#e0f2fe",
      '<circle cx="80" cy="46" r="20" fill="#facc15"/>' + RAYS(80, 46, 26, 36, "#facc15") +
      '<rect y="88" width="160" height="22" fill="#bbf7d0"/>', "öğleden sonra"),
    /* Akşam: güneş batıyor */
    evening: frame("#fed7aa",
      '<rect width="160" height="110" rx="14" fill="url(#ev)"/>' +
      '<defs><linearGradient id="ev" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c084fc"/><stop offset="1" stop-color="#fb923c"/></linearGradient></defs>' +
      '<circle cx="80" cy="80" r="22" fill="#fde047"/>' +
      '<rect y="80" width="160" height="30" fill="#7c2d12" opacity=".85"/>' +
      '<g fill="#fde68a"><rect x="20" y="88" width="5" height="6"/><rect x="40" y="92" width="5" height="6"/><rect x="120" y="90" width="5" height="6"/></g>', "akşam"),
    /* Gece: ay ve yıldızlar */
    night: frame("#1e1b4b",
      '<path d="M92 26 A26 26 0 1 0 108 72 A20 20 0 1 1 92 26 Z" fill="#fde68a"/>' +
      '<g fill="#ffffff"><circle cx="34" cy="28" r="2"/><circle cx="52" cy="62" r="1.6"/><circle cx="130" cy="30" r="2"/><circle cx="138" cy="78" r="1.6"/><circle cx="24" cy="86" r="1.6"/></g>', "gece"),
    /* Merhaba: el sallama */
    hello: frame("#dbeafe",
      HAND + '<path d="M52 44 Q46 52 52 60 M44 38 Q34 52 44 66" stroke="#2563eb" stroke-width="3" fill="none" stroke-linecap="round"/>', "el sallama"),
    /* Selam: iki arkadaş, el çakma */
    hi: frame("#fce7f3",
      '<g fill="#f3cfb0" stroke="#c98e66" stroke-width="2"><path d="M44 96 L56 56 C58 50 66 52 64 58 L58 96 Z"/><path d="M116 96 L104 56 C102 50 94 52 96 58 L102 96 Z"/></g>' +
      '<g stroke="#db2777" stroke-width="3" stroke-linecap="round"><path d="M80 22 L80 36"/><path d="M66 28 L72 38"/><path d="M94 28 L88 38"/></g>', "el çakma"),
    /* Hoşça kal: el sallama, kapı */
    bye: frame("#ede9fe",
      '<rect x="18" y="18" width="46" height="80" rx="4" fill="#7c3aed"/><circle cx="56" cy="60" r="3" fill="#fde68a"/>' +
      '<g transform="translate(36 0)">' + HAND + "</g>", "hoşça kal")
  };

  /* Eşyalar (160x110, açık arka plan) */
  var OBJECTS = {
    pen:
      '<g transform="rotate(-30 80 55)"><rect x="30" y="49" width="90" height="12" rx="3" fill="#2563eb"/>' +
      '<path d="M120 49 L136 55 L120 61 Z" fill="#e7d3b0"/><path d="M131 53 L136 55 L131 57 Z" fill="#1e3a8a"/>' +
      '<rect x="26" y="48" width="12" height="14" rx="3" fill="#1e3a8a"/><rect x="40" y="45" width="30" height="3" rx="1.5" fill="#1e3a8a"/></g>',
    pencil:
      '<g transform="rotate(-30 80 55)"><rect x="34" y="48" width="84" height="14" fill="#facc15"/>' +
      '<rect x="34" y="52.5" width="84" height="5" fill="#eab308"/>' +
      '<path d="M118 48 L138 55 L118 62 Z" fill="#f5deb3"/><path d="M132 53 L138 55 L132 57 Z" fill="#374151"/>' +
      '<rect x="26" y="48" width="9" height="14" fill="#9ca3af"/><rect x="18" y="48" width="9" height="14" rx="3" fill="#f472b6"/></g>',
    book:
      '<rect x="46" y="20" width="68" height="76" rx="4" fill="#dc2626"/><rect x="46" y="20" width="10" height="76" rx="3" fill="#991b1b"/>' +
      '<rect x="64" y="34" width="38" height="6" rx="2" fill="#fecaca"/><rect x="64" y="46" width="28" height="4" rx="2" fill="#fecaca"/>' +
      '<rect x="56" y="90" width="58" height="6" fill="#fef3c7"/>',
    notebook:
      '<rect x="50" y="18" width="64" height="80" rx="4" fill="#22c55e"/>' +
      '<g fill="#e5e7eb">' + [26, 36, 46, 56, 66, 76, 86].map(function (y) { return '<rect x="44" y="' + y + '" width="12" height="4" rx="2"/>'; }).join("") + "</g>" +
      '<rect x="66" y="36" width="36" height="16" rx="2" fill="#ffffff"/>',
    bag:
      '<path d="M58 38 C58 22 102 22 102 38" stroke="#7c2d12" stroke-width="6" fill="none"/>' +
      '<rect x="42" y="36" width="76" height="60" rx="10" fill="#ea580c"/>' +
      '<rect x="54" y="58" width="52" height="26" rx="5" fill="#c2410c"/><rect x="76" y="56" width="8" height="8" rx="2" fill="#fde68a"/>',
    phone:
      '<rect x="60" y="12" width="40" height="86" rx="8" fill="#1f2937"/><rect x="64" y="20" width="32" height="66" rx="3" fill="#93c5fd"/>' +
      '<circle cx="80" cy="92" r="2.5" fill="#6b7280"/>',
    key:
      '<circle cx="54" cy="55" r="18" fill="none" stroke="#ca8a04" stroke-width="8"/>' +
      '<rect x="70" y="51" width="50" height="8" fill="#ca8a04"/><rect x="104" y="59" width="6" height="12" fill="#ca8a04"/><rect x="114" y="59" width="6" height="9" fill="#ca8a04"/>',
    umbrella:
      '<path d="M30 58 C30 22 130 22 130 58 C122 50 114 50 105 58 C97 50 88 50 80 58 C72 50 63 50 55 58 C47 50 38 50 30 58 Z" fill="#7c3aed"/>' +
      '<path d="M80 26 L80 88 C80 98 66 98 66 88" stroke="#4b5563" stroke-width="4" fill="none" stroke-linecap="round"/>',
    bottle:
      '<rect x="70" y="14" width="20" height="10" rx="2" fill="#0369a1"/>' +
      '<path d="M68 24 L92 24 L96 36 L96 96 C96 100 64 100 64 96 L64 36 Z" fill="#7dd3fc"/>' +
      '<rect x="64" y="50" width="32" height="20" fill="#0ea5e9"/>',
    glasses:
      '<g fill="#e0f2fe" stroke="#111827" stroke-width="5"><circle cx="54" cy="58" r="20"/><circle cx="106" cy="58" r="20"/></g>' +
      '<path d="M74 56 Q80 50 86 56" stroke="#111827" stroke-width="5" fill="none"/>' +
      '<path d="M34 54 L20 44 M126 54 L140 44" stroke="#111827" stroke-width="5" stroke-linecap="round"/>'
  };

  /* Yetenekler (can / can't) */
  var NOTE = function (x, y, c) {
    return '<g fill="' + c + '"><ellipse cx="' + x + '" cy="' + (y + 14) + '" rx="5" ry="4"/><rect x="' + (x + 3.5) + '" y="' + y + '" width="2.5" height="15"/>' +
      '<path d="M' + (x + 6) + " " + y + " q8 3 6 10 q-1 -5 -6 -6 z" + '"/></g>';
  };
  var ABILITIES = {
    swim:
      '<circle cx="78" cy="46" r="10" fill="#f3cfb0"/><path d="M70 42 Q78 30 88 42" fill="#7c2d12"/>' +
      '<path d="M90 52 Q106 30 122 44" stroke="#f3cfb0" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M20 62 Q35 52 50 62 T80 62 T110 62 T140 62 L140 110 L20 110 Z" fill="#38bdf8"/>' +
      '<path d="M20 78 Q35 68 50 78 T80 78 T110 78 T140 78" stroke="#e0f2fe" stroke-width="4" fill="none"/>',
    cook:
      '<ellipse cx="74" cy="66" rx="40" ry="16" fill="#374151"/><ellipse cx="74" cy="62" rx="34" ry="11" fill="#4b5563"/>' +
      '<rect x="112" y="58" width="36" height="8" rx="4" fill="#1f2937"/>' +
      '<ellipse cx="72" cy="61" rx="15" ry="7" fill="#ffffff"/><circle cx="72" cy="60" r="5" fill="#facc15"/>' +
      '<path d="M62 40 q-6 -8 0 -16 M76 38 q-6 -8 0 -16" stroke="#9ca3af" stroke-width="3" fill="none" stroke-linecap="round"/>',
    drive:
      '<path d="M30 70 L44 46 Q48 40 56 40 L102 40 Q110 40 116 46 L130 70 Z" fill="#ef4444"/>' +
      '<rect x="22" y="66" width="116" height="20" rx="8" fill="#dc2626"/>' +
      '<path d="M52 48 L60 48 L60 66 L42 66 Z M68 48 L98 48 L110 66 L68 66 Z" fill="#bae6fd"/>' +
      '<circle cx="50" cy="88" r="11" fill="#1f2937"/><circle cx="50" cy="88" r="4" fill="#9ca3af"/>' +
      '<circle cx="110" cy="88" r="11" fill="#1f2937"/><circle cx="110" cy="88" r="4" fill="#9ca3af"/>' +
      '<rect x="130" y="70" width="8" height="6" rx="2" fill="#fde68a"/>',
    dance:
      '<circle cx="80" cy="26" r="9" fill="#f3cfb0"/>' +
      '<g stroke="#db2777" stroke-width="6" stroke-linecap="round" fill="none">' +
      '<path d="M80 36 L80 66"/><path d="M80 44 L62 30 M80 44 L100 34"/><path d="M80 66 L66 90 M80 66 L96 84 L106 90"/></g>' +
      NOTE(28, 36, "#9333ea") + NOTE(118, 52, "#9333ea"),
    sing:
      '<circle cx="70" cy="38" r="16" fill="#6b7280"/><circle cx="70" cy="38" r="12" fill="#9ca3af"/>' +
      '<path d="M64 54 L76 54 L74 96 L66 96 Z" fill="#1f2937"/>' +
      NOTE(100, 26, "#2563eb") + NOTE(118, 56, "#2563eb"),
    guitar:
      '<g transform="rotate(35 80 55)"><rect x="76" y="6" width="8" height="52" fill="#78350f"/><rect x="73" y="2" width="14" height="10" rx="2" fill="#451a03"/>' +
      '<ellipse cx="80" cy="70" rx="22" ry="18" fill="#f59e0b"/><ellipse cx="80" cy="88" rx="26" ry="18" fill="#f59e0b"/>' +
      '<circle cx="80" cy="76" r="7" fill="#451a03"/><rect x="72" y="94" width="16" height="4" fill="#451a03"/></g>',
    bike:
      '<g fill="none" stroke="#1f2937" stroke-width="5"><circle cx="46" cy="72" r="22"/><circle cx="114" cy="72" r="22"/></g>' +
      '<g fill="none" stroke="#16a34a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M46 72 L68 44 L104 44 L114 72 M68 44 L80 72 L104 44 M80 72 L46 72"/><path d="M62 36 L74 36 M104 44 L100 30 L110 30"/></g>',
    football:
      '<rect x="14" y="20" width="132" height="70" fill="none" stroke="#ffffff" stroke-width="5"/>' +
      '<path d="M14 40 H40 M146 40 H120" stroke="#ffffff" stroke-width="2" opacity=".6"/>' +
      '<rect y="90" width="160" height="20" fill="#16a34a"/>' +
      '<circle cx="80" cy="76" r="16" fill="#ffffff" stroke="#1f2937" stroke-width="2"/>' +
      '<polygon points="80,69 87,74 84,82 76,82 73,74" fill="#1f2937"/>'
  };
  Object.keys(ABILITIES).forEach(function (k) { OBJECTS[k] = ABILITIES[k]; });

  /* Günlük eylemler (present continuous) */
  var ACTIONS = {
    eat:
      '<ellipse cx="80" cy="64" rx="40" ry="22" fill="#ffffff" stroke="#d1d5db" stroke-width="3"/>' +
      '<ellipse cx="80" cy="62" rx="26" ry="13" fill="#fde68a"/>' +
      '<circle cx="72" cy="60" r="5" fill="#ef4444"/><circle cx="86" cy="64" r="5" fill="#22c55e"/><circle cx="82" cy="56" r="4" fill="#f97316"/>' +
      '<path d="M26 40 L26 90 M20 40 L20 54 Q26 60 32 54 L32 40" stroke="#6b7280" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M134 40 Q144 56 134 64 L134 90" stroke="#6b7280" stroke-width="4" fill="none" stroke-linecap="round"/>',
    drink:
      '<path d="M54 40 L106 40 L100 92 Q98 98 90 98 L70 98 Q62 98 60 92 Z" fill="#ffffff" stroke="#d1d5db" stroke-width="3"/>' +
      '<path d="M57 50 L103 50 L99 88 Q98 92 92 92 L68 92 Q62 92 61 88 Z" fill="#b45309"/>' +
      '<path d="M106 52 Q124 54 120 70 Q116 80 102 78" stroke="#d1d5db" stroke-width="5" fill="none"/>' +
      '<path d="M70 32 q-6 -8 0 -16 M84 30 q-6 -8 0 -16" stroke="#9ca3af" stroke-width="3" fill="none" stroke-linecap="round"/>',
    sleep:
      '<rect x="20" y="62" width="120" height="26" rx="6" fill="#6366f1"/><rect x="20" y="58" width="12" height="44" rx="3" fill="#4338ca"/>' +
      '<rect x="128" y="66" width="12" height="36" rx="3" fill="#4338ca"/>' +
      '<rect x="34" y="52" width="30" height="16" rx="8" fill="#ffffff"/>' +
      '<circle cx="52" cy="50" r="10" fill="#f3cfb0"/><path d="M47 50 Q49 52 51 50 M54 50 Q56 52 58 50" stroke="#1f1b16" stroke-width="1.5" fill="none"/>' +
      '<path d="M60 58 L130 58 L130 74 L60 74 Z" fill="#a5b4fc"/>' +
      '<g fill="#4338ca" font-family="system-ui, sans-serif" font-weight="800"><text x="84" y="40" font-size="16">z</text><text x="98" y="30" font-size="20">z</text><text x="116" y="20" font-size="24">Z</text></g>',
    tv:
      '<rect x="30" y="20" width="100" height="64" rx="6" fill="#1f2937"/><rect x="37" y="27" width="86" height="50" rx="3" fill="#60a5fa"/>' +
      '<path d="M37 64 Q60 48 80 60 T123 54 L123 77 L37 77 Z" fill="#22c55e"/><circle cx="104" cy="40" r="7" fill="#fde047"/>' +
      '<path d="M66 84 L60 98 M94 84 L100 98 M54 98 L106 98" stroke="#1f2937" stroke-width="5" stroke-linecap="round"/>',
    work:
      '<rect x="40" y="22" width="80" height="54" rx="5" fill="#374151"/><rect x="45" y="27" width="70" height="44" rx="2" fill="#e0f2fe"/>' +
      '<g fill="#93c5fd"><rect x="52" y="34" width="40" height="5" rx="2"/><rect x="52" y="44" width="56" height="4" rx="2"/><rect x="52" y="53" width="48" height="4" rx="2"/></g>' +
      '<path d="M28 80 L132 80 L124 90 L36 90 Z" fill="#6b7280"/>',
    walk:
      '<circle cx="80" cy="22" r="9" fill="#f3cfb0"/>' +
      '<g stroke="#0891b2" stroke-width="6" stroke-linecap="round" fill="none">' +
      '<path d="M80 32 L76 62"/><path d="M79 40 L64 54 M79 40 L94 50"/><path d="M76 62 L62 92 M76 62 L92 76 L96 92"/></g>' +
      '<rect y="94" width="160" height="16" fill="#d6d3d1"/>',
    music:
      '<path d="M44 70 C44 30 116 30 116 70" stroke="#1f2937" stroke-width="8" fill="none"/>' +
      '<rect x="34" y="62" width="20" height="32" rx="8" fill="#ec4899"/><rect x="106" y="62" width="20" height="32" rx="8" fill="#ec4899"/>' +
      NOTE(70, 56, "#9333ea")
  };
  Object.keys(ACTIONS).forEach(function (k) { OBJECTS[k] = ACTIONS[k]; });

  /* Ev eşyaları */
  var FURNITURE = {
    bed:
      '<rect x="22" y="58" width="116" height="26" rx="4" fill="#60a5fa"/><rect x="22" y="40" width="14" height="58" rx="3" fill="#92400e"/>' +
      '<rect x="124" y="56" width="14" height="42" rx="3" fill="#92400e"/><rect x="38" y="48" width="30" height="14" rx="6" fill="#ffffff"/>' +
      '<rect x="66" y="54" width="58" height="12" rx="4" fill="#93c5fd"/>',
    sofa:
      '<rect x="30" y="36" width="100" height="34" rx="10" fill="#16a34a"/><rect x="20" y="52" width="22" height="38" rx="8" fill="#15803d"/>' +
      '<rect x="118" y="52" width="22" height="38" rx="8" fill="#15803d"/><rect x="40" y="62" width="80" height="22" rx="6" fill="#22c55e"/>' +
      '<rect x="28" y="88" width="6" height="10" fill="#78350f"/><rect x="126" y="88" width="6" height="10" fill="#78350f"/>',
    table:
      '<rect x="24" y="44" width="112" height="10" rx="3" fill="#b45309"/>' +
      '<rect x="32" y="54" width="8" height="44" fill="#92400e"/><rect x="120" y="54" width="8" height="44" fill="#92400e"/>' +
      '<circle cx="80" cy="36" r="8" fill="#f87171"/><rect x="76" y="20" width="8" height="12" rx="2" fill="#16a34a"/>',
    chair:
      '<rect x="56" y="16" width="10" height="82" rx="3" fill="#92400e"/><rect x="56" y="20" width="44" height="24" rx="4" fill="#b45309"/>' +
      '<rect x="56" y="58" width="52" height="10" rx="3" fill="#b45309"/><rect x="98" y="66" width="8" height="32" rx="3" fill="#92400e"/>',
    fridge:
      '<rect x="54" y="10" width="52" height="92" rx="6" fill="#e5e7eb" stroke="#9ca3af" stroke-width="2"/>' +
      '<path d="M54 42 L106 42" stroke="#9ca3af" stroke-width="2"/><rect x="96" y="20" width="4" height="14" rx="2" fill="#6b7280"/>' +
      '<rect x="96" y="50" width="4" height="22" rx="2" fill="#6b7280"/><circle cx="66" cy="24" r="4" fill="#f87171"/>',
    cooker:
      '<rect x="46" y="22" width="68" height="80" rx="4" fill="#f3f4f6" stroke="#9ca3af" stroke-width="2"/>' +
      '<g fill="#374151"><circle cx="64" cy="34" r="7"/><circle cx="96" cy="34" r="7"/></g>' +
      '<rect x="54" y="50" width="52" height="40" rx="3" fill="#1f2937"/><rect x="60" y="56" width="40" height="22" rx="2" fill="#f97316" opacity=".6"/>',
    shower:
      '<path d="M50 102 L50 26 Q50 14 62 14 L92 14" stroke="#9ca3af" stroke-width="5" fill="none"/>' +
      '<path d="M84 14 L100 14 L106 28 L78 28 Z" fill="#6b7280"/>' +
      '<g stroke="#38bdf8" stroke-width="3" stroke-linecap="round"><path d="M82 36 L78 50"/><path d="M92 36 L92 52"/><path d="M102 36 L106 50"/><path d="M86 60 L82 74"/><path d="M98 60 L102 74"/></g>' +
      '<rect x="30" y="96" width="100" height="8" rx="3" fill="#d1d5db"/>',
    wardrobe:
      '<rect x="42" y="12" width="76" height="88" rx="4" fill="#b45309"/><path d="M80 12 L80 100" stroke="#78350f" stroke-width="3"/>' +
      '<circle cx="74" cy="56" r="3" fill="#fde68a"/><circle cx="86" cy="56" r="3" fill="#fde68a"/>' +
      '<rect x="46" y="100" width="8" height="6" fill="#78350f"/><rect x="106" y="100" width="8" height="6" fill="#78350f"/>',
    lamp:
      '<path d="M58 20 L102 20 L114 54 L46 54 Z" fill="#facc15"/><rect x="77" y="54" width="6" height="40" fill="#6b7280"/>' +
      '<rect x="58" y="94" width="44" height="8" rx="3" fill="#374151"/>' +
      '<path d="M60 60 L48 78 M100 60 L112 78" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/>',
    mirror:
      '<ellipse cx="80" cy="54" rx="30" ry="42" fill="#a16207"/><ellipse cx="80" cy="54" rx="24" ry="36" fill="#cffafe"/>' +
      '<path d="M66 36 L78 24 M66 50 L88 28" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>'
  };
  Object.keys(FURNITURE).forEach(function (k) { OBJECTS[k] = FURNITURE[k]; });

  /* Kafe */
  var CAFE = {
    latte:
      '<path d="M50 34 L110 34 L104 92 Q102 98 94 98 L66 98 Q58 98 56 92 Z" fill="#ffffff" stroke="#d1d5db" stroke-width="3"/>' +
      '<ellipse cx="80" cy="38" rx="28" ry="6" fill="#d6a77a"/><path d="M72 38 Q80 32 88 38 Q80 44 72 38 Z" fill="#fff7ed"/>' +
      '<rect x="58" y="56" width="44" height="18" fill="#0f766e"/>',
    tea:
      '<path d="M46 50 L104 50 L98 90 Q96 96 88 96 L62 96 Q54 96 52 90 Z" fill="#ffffff" stroke="#d1d5db" stroke-width="3"/>' +
      '<ellipse cx="75" cy="54" rx="26" ry="5" fill="#c2410c"/><path d="M104 58 Q120 60 116 74 Q112 82 100 80" stroke="#d1d5db" stroke-width="5" fill="none"/>' +
      '<path d="M76 54 L76 30" stroke="#a8a29e" stroke-width="1.5"/><rect x="70" y="20" width="12" height="12" rx="2" fill="#16a34a"/>' +
      '<ellipse cx="78" cy="100" rx="40" ry="6" fill="#e5e7eb"/>',
    juice:
      '<path d="M58 26 L102 26 L96 98 L64 98 Z" fill="#ffffff" stroke="#d1d5db" stroke-width="3"/>' +
      '<path d="M61 44 L99 44 L95 95 L65 95 Z" fill="#fb923c"/><circle cx="104" cy="30" r="12" fill="#f97316"/><circle cx="104" cy="30" r="8" fill="#fdba74"/>' +
      '<path d="M88 14 L82 70" stroke="#ec4899" stroke-width="4" stroke-linecap="round"/>',
    sandwich:
      '<path d="M30 76 L80 30 L130 76 Z" fill="#fde68a" stroke="#d97706" stroke-width="3"/>' +
      '<path d="M34 80 L126 80" stroke="#22c55e" stroke-width="6" stroke-linecap="round"/><path d="M36 86 L124 86" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="32" y="88" width="96" height="10" rx="3" fill="#fde68a" stroke="#d97706" stroke-width="3"/>',
    cake:
      '<path d="M40 60 L120 40 L120 92 L40 92 Z" fill="#78350f"/><path d="M40 60 L120 40 L120 50 L40 70 Z" fill="#451a03"/>' +
      '<path d="M40 76 L120 70" stroke="#fde68a" stroke-width="4"/><circle cx="104" cy="36" r="7" fill="#dc2626"/>' +
      '<ellipse cx="80" cy="96" rx="50" ry="6" fill="#e5e7eb"/>',
    soup:
      '<path d="M34 50 L126 50 Q124 94 80 96 Q36 94 34 50 Z" fill="#ffffff" stroke="#d1d5db" stroke-width="3"/>' +
      '<ellipse cx="80" cy="52" rx="44" ry="8" fill="#f97316"/><circle cx="70" cy="52" r="3" fill="#16a34a"/><circle cx="88" cy="51" r="3" fill="#16a34a"/>' +
      '<path d="M70 38 q-5 -7 0 -14 M86 38 q-5 -7 0 -14" stroke="#9ca3af" stroke-width="3" fill="none"/>',
    cookie:
      '<circle cx="80" cy="56" r="34" fill="#d97706"/><circle cx="80" cy="56" r="34" fill="none" stroke="#b45309" stroke-width="3"/>' +
      '<g fill="#451a03"><circle cx="68" cy="44" r="5"/><circle cx="92" cy="48" r="4"/><circle cx="76" cy="66" r="5"/><circle cx="96" cy="68" r="4"/><circle cx="62" cy="60" r="3"/></g>'
  };
  Object.keys(CAFE).forEach(function (k) { OBJECTS[k] = CAFE[k]; });

  /* Hava durumu */
  var CLOUD = function (x, y, c) {
    return '<g fill="' + c + '"><ellipse cx="' + x + '" cy="' + y + '" rx="30" ry="16"/><circle cx="' + (x - 12) + '" cy="' + (y - 10) + '" r="14"/><circle cx="' + (x + 10) + '" cy="' + (y - 14) + '" r="18"/></g>';
  };
  var THERMO = function (level, color) {
    return '<rect x="72" y="14" width="16" height="70" rx="8" fill="#ffffff" stroke="#9ca3af" stroke-width="3"/>' +
      '<circle cx="80" cy="88" r="13" fill="' + color + '" stroke="#9ca3af" stroke-width="3"/>' +
      '<rect x="76" y="' + (84 - level) + '" width="8" height="' + level + '" fill="' + color + '"/>';
  };
  var WEATHER = {
    sunny: '<circle cx="80" cy="55" r="22" fill="#facc15"/>' + RAYS(80, 55, 28, 40, "#facc15"),
    cloudy: CLOUD(70, 62, "#cbd5e1") + CLOUD(100, 50, "#94a3b8"),
    rain: CLOUD(80, 42, "#64748b") + '<g stroke="#2563eb" stroke-width="4" stroke-linecap="round"><path d="M58 70 L52 86"/><path d="M76 72 L70 88"/><path d="M94 70 L88 86"/><path d="M110 72 L104 88"/></g>',
    snow: CLOUD(80, 42, "#94a3b8") + '<g fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"><circle cx="58" cy="78" r="5"/><circle cx="78" cy="90" r="5"/><circle cx="96" cy="76" r="5"/><circle cx="112" cy="92" r="5"/><circle cx="66" cy="98" r="4"/></g>',
    windy: '<g stroke="#0891b2" stroke-width="6" fill="none" stroke-linecap="round"><path d="M28 40 H98 Q114 40 114 28 Q114 18 104 18"/><path d="M20 60 H120 Q136 60 136 72 Q136 84 124 84"/><path d="M36 80 H84"/></g>' +
      '<path d="M120 30 l10 -6 l-2 10 z" fill="#22c55e"/>',
    hot: THERMO(56, "#ef4444") + '<circle cx="124" cy="30" r="12" fill="#facc15"/>',
    cold: THERMO(10, "#3b82f6") + '<g stroke="#93c5fd" stroke-width="3" stroke-linecap="round"><path d="M124 18 V46 M110 32 H138 M114 22 L134 42 M134 22 L114 42"/></g>'
  };
  Object.keys(WEATHER).forEach(function (k) { OBJECTS["w-" + k] = WEATHER[k]; });

  /* Kıyafetler */
  var CLOTHES = {
    coat: '<path d="M56 14 L80 26 L104 14 L128 26 L138 92 L122 94 L112 54 L112 104 L48 104 L48 54 L38 94 L22 92 L32 26 Z" fill="#78350f"/>' +
      '<path d="M56 14 L68 40 L80 26 M104 14 L92 40 L80 26" stroke="#451a03" stroke-width="3" fill="#92400e"/><rect x="54" y="74" width="16" height="4" fill="#451a03"/><rect x="90" y="74" width="16" height="4" fill="#451a03"/>' +
      '<path d="M80 28 L80 100" stroke="#451a03" stroke-width="3"/><g fill="#fde68a"><circle cx="86" cy="46" r="3"/><circle cx="86" cy="64" r="3"/><circle cx="86" cy="82" r="3"/></g>',
    jumper: '<path d="M58 20 Q80 30 102 20 L132 36 L126 66 L112 62 L112 98 L48 98 L48 62 L34 66 L28 36 Z" fill="#dc2626"/>' +
      '<path d="M48 90 H112 M28 36 L34 66" stroke="#991b1b" stroke-width="4"/><path d="M62 22 Q80 34 98 22" stroke="#991b1b" stroke-width="5" fill="none"/>',
    tshirt: '<path d="M58 22 Q80 32 102 22 L130 38 L120 56 L108 50 L108 96 L52 96 L52 50 L40 56 L30 38 Z" fill="#22c55e"/>' +
      '<path d="M64 24 Q80 34 96 24" stroke="#15803d" stroke-width="4" fill="none"/>',
    dress: '<path d="M66 14 L94 14 L96 40 L124 100 L36 100 L64 40 Z" fill="#ec4899"/><path d="M64 40 H96" stroke="#be185d" stroke-width="5"/>' +
      '<path d="M66 14 L60 6 M94 14 L100 6" stroke="#ec4899" stroke-width="4"/>',
    skirt: '<rect x="58" y="22" width="44" height="12" rx="2" fill="#7c3aed"/><path d="M58 34 L102 34 L122 94 L38 94 Z" fill="#8b5cf6"/>' +
      '<path d="M70 34 L62 94 M90 34 L98 94" stroke="#7c3aed" stroke-width="3"/>',
    trousers: '<path d="M54 12 L106 12 L112 100 L88 100 L80 44 L72 100 L48 100 Z" fill="#374151"/><rect x="54" y="12" width="52" height="8" fill="#1f2937"/>',
    jeans: '<path d="M54 12 L106 12 L112 100 L88 100 L80 44 L72 100 L48 100 Z" fill="#2563eb"/><rect x="54" y="12" width="52" height="8" fill="#1d4ed8"/>' +
      '<path d="M60 22 Q66 34 76 26 M100 22 Q94 34 84 26" stroke="#fbbf24" stroke-width="2" fill="none"/>',
    shorts: '<path d="M50 26 L110 26 L118 82 L88 82 L80 50 L72 82 L42 82 Z" fill="#f97316"/><rect x="50" y="26" width="60" height="8" fill="#ea580c"/>',
    shoes: '<path d="M22 70 Q22 54 40 54 L58 54 Q64 66 76 66 L76 82 L22 82 Z" fill="#1f2937"/><path d="M84 70 Q84 54 102 54 L120 54 Q126 66 138 66 L138 82 L84 82 Z" fill="#1f2937"/>' +
      '<path d="M22 82 H76 M84 82 H138" stroke="#9ca3af" stroke-width="4"/>',
    boots: '<path d="M38 20 L64 20 L64 72 Q78 74 80 90 L38 90 Z" fill="#92400e"/><path d="M90 20 L116 20 L116 72 Q130 74 132 90 L90 90 Z" fill="#92400e"/>' +
      '<path d="M38 92 H80 M90 92 H132" stroke="#451a03" stroke-width="5"/>',
    hat: '<ellipse cx="80" cy="76" rx="54" ry="12" fill="#1e3a8a"/><path d="M50 76 Q50 30 80 30 Q110 30 110 76 Z" fill="#2563eb"/><circle cx="80" cy="26" r="8" fill="#ffffff"/>',
    scarf: '<path d="M44 30 Q80 50 116 30 L116 46 Q80 66 44 46 Z" fill="#16a34a"/><path d="M92 52 L108 100 L92 100 L80 56 Z" fill="#15803d"/>' +
      '<g stroke="#bbf7d0" stroke-width="3"><path d="M56 40 L56 52 M72 46 L72 58 M100 96 L96 84"/></g>'
  };
  Object.keys(CLOTHES).forEach(function (k) { OBJECTS[k] = CLOTHES[k]; });

  /* Ev kesiti: 4 oda ve içindeki kişiler */
  function house(label) {
    var P = window.CHARACTERS;
    function who(key, x, y) { return '<g transform="translate(' + x + " " + y + ') scale(0.9)">' + P[key].person + "</g>"; }
    function tag(x, y, text) {
      return '<rect x="' + (x - text.length * 4.6 - 10) + '" y="' + (y - 15) + '" width="' + (text.length * 9.2 + 20) + '" height="24" rx="12" fill="#1f2937" opacity=".85"/>' +
        '<text x="' + x + '" y="' + (y + 2) + '" font-size="14" ' + FONT + ' fill="#ffffff">' + text + "</text>";
    }
    return (
      '<svg class="scene-svg" viewBox="0 0 600 380" role="img" aria-label="' + (label || "") + '">' +
      '<rect width="600" height="380" fill="#e0f2fe"/><rect y="350" width="600" height="30" fill="#86efac"/>' +
      '<path d="M40 110 L300 20 L560 110 Z" fill="#9a3412"/>' +
      '<rect x="60" y="110" width="480" height="240" fill="#fff7ed" stroke="#9a3412" stroke-width="6"/>' +
      '<path d="M300 110 L300 350 M60 230 L540 230" stroke="#9a3412" stroke-width="6"/>' +
      /* yatak odası (sol üst): yatak, lamba, Deniz okuyor */
      '<rect x="66" y="116" width="228" height="111" fill="#ede9fe"/>' +
      '<rect x="160" y="190" width="120" height="22" rx="4" fill="#818cf8"/><rect x="262" y="172" width="14" height="52" rx="3" fill="#92400e"/>' +
      '<rect x="82" y="150" width="40" height="70" rx="3" fill="#b45309"/><path d="M102 150 L102 220" stroke="#78350f" stroke-width="2"/>' +
      who("deniz", 168, 128) + '<path d="M194 196 L213 200 L232 196 L232 216 L213 220 L194 216 Z" fill="#ffffff" stroke="#2563eb" stroke-width="3"/><path d="M213 200 L213 220" stroke="#2563eb" stroke-width="2"/>' +
      tag(180, 136, "bedroom") +
      /* banyo (sağ üst): duş, ayna */
      '<rect x="306" y="116" width="228" height="111" fill="#cffafe"/>' +
      '<path d="M480 226 L480 150 Q480 140 490 140 L510 140" stroke="#9ca3af" stroke-width="4" fill="none"/><path d="M504 140 L520 140 L524 150 L500 150 Z" fill="#6b7280"/>' +
      '<g stroke="#38bdf8" stroke-width="2.5"><path d="M506 156 L503 168"/><path d="M512 156 L512 170"/><path d="M518 156 L521 168"/></g>' +
      '<ellipse cx="360" cy="165" rx="18" ry="24" fill="#a16207"/><ellipse cx="360" cy="165" rx="14" ry="20" fill="#ecfeff"/>' +
      '<rect x="340" y="196" width="40" height="30" rx="3" fill="#ffffff" stroke="#d1d5db"/>' +
      tag(420, 136, "bathroom") +
      /* oturma odası (sol alt): kanepe, TV, Marco izliyor */
      '<rect x="66" y="236" width="228" height="111" fill="#dcfce7"/>' +
      '<rect x="78" y="268" width="62" height="40" rx="4" fill="#1f2937"/><rect x="83" y="273" width="52" height="30" rx="2" fill="#60a5fa"/><rect x="104" y="308" width="10" height="38" fill="#4b5563"/>' +
      who("marco", 188, 250) +
      '<rect x="176" y="302" width="108" height="32" rx="8" fill="#16a34a"/><rect x="170" y="312" width="16" height="34" rx="6" fill="#15803d"/><rect x="274" y="312" width="16" height="34" rx="6" fill="#15803d"/>' +
      tag(180, 256, "living room") +
      /* mutfak (sağ alt): ocak, buzdolabı, Tom yemek yapıyor */
      '<rect x="306" y="236" width="228" height="111" fill="#fef9c3"/>' +
      '<rect x="476" y="256" width="46" height="90" rx="4" fill="#e5e7eb" stroke="#9ca3af"/><path d="M476 290 L522 290" stroke="#9ca3af"/>' +
      who("tom", 330, 250) +
      '<rect x="320" y="310" width="140" height="36" fill="#f3f4f6" stroke="#9ca3af"/><ellipse cx="420" cy="306" rx="22" ry="6" fill="#374151"/><rect x="440" y="303" width="22" height="5" rx="2" fill="#1f2937"/>' +
      '<path d="M414 292 q-5 -7 0 -14 M426 292 q-5 -7 0 -14" stroke="#9ca3af" stroke-width="2.5" fill="none"/>' +
      tag(420, 256, "kitchen") +
      /* kapı ve pencere çatıda */
      '<circle cx="300" cy="78" r="18" fill="#bae6fd" stroke="#ffffff" stroke-width="4"/>' +
      "</svg>"
    );
  }

  function object(key, bg) {
    return frame(bg || "#f1f5f9", OBJECTS[key] || "", key);
  }

  /* Bayraklar: 60x40 */
  function stripes(colors, vertical) {
    var n = colors.length, out = "";
    colors.forEach(function (c, i) {
      out += vertical
        ? '<rect x="' + (60 / n) * i + '" y="0" width="' + (60 / n + 0.5) + '" height="40" fill="' + c + '"/>'
        : '<rect x="0" y="' + (40 / n) * i + '" width="60" height="' + (40 / n + 0.5) + '" fill="' + c + '"/>';
    });
    return out;
  }

  var FLAGS = {
    tr: '<rect width="60" height="40" fill="#e30a17"/>' +
      '<circle cx="23" cy="20" r="10" fill="#ffffff"/><circle cx="25.5" cy="20" r="8" fill="#e30a17"/>' +
      '<polygon points="35,20 31.2,21.2 31.3,25.2 29,22 25.2,23.2 27.6,20 25.2,16.8 29,18 31.3,14.8 31.2,18.8" fill="#ffffff"/>',
    uk: '<rect width="60" height="40" fill="#012169"/>' +
      '<path d="M0 0 L60 40 M60 0 L0 40" stroke="#ffffff" stroke-width="8"/>' +
      '<path d="M0 0 L60 40 M60 0 L0 40" stroke="#c8102e" stroke-width="2.6"/>' +
      '<path d="M30 0 V40 M0 20 H60" stroke="#ffffff" stroke-width="12"/>' +
      '<path d="M30 0 V40 M0 20 H60" stroke="#c8102e" stroke-width="7"/>',
    us: (function () {
      var out = "";
      for (var i = 0; i < 13; i++) {
        out += '<rect x="0" y="' + (i * 40 / 13).toFixed(2) + '" width="60" height="' + (40 / 13 + 0.3).toFixed(2) + '" fill="' + (i % 2 ? "#ffffff" : "#b22234") + '"/>';
      }
      out += '<rect width="26" height="21.5" fill="#3c3b6e"/>';
      for (var r = 0; r < 4; r++) for (var c = 0; c < 5; c++) {
        out += '<circle cx="' + (3 + c * 5) + '" cy="' + (3 + r * 5) + '" r="1" fill="#ffffff"/>';
      }
      return out;
    })(),
    de: stripes(["#000000", "#dd0000", "#ffce00"]),
    fr: stripes(["#002395", "#ffffff", "#ed2939"], true),
    it: stripes(["#009246", "#ffffff", "#ce2b37"], true),
    es: '<rect width="60" height="40" fill="#aa151b"/><rect y="10" width="60" height="20" fill="#f1bf00"/>',
    jp: '<rect width="60" height="40" fill="#ffffff"/><circle cx="30" cy="20" r="12" fill="#bc002d"/>'
  };

  function flag(key) {
    return (
      '<svg class="flag-svg" viewBox="0 0 60 40" aria-hidden="true">' + (FLAGS[key] || "") +
      '<rect width="60" height="40" fill="none" stroke="rgba(0,0,0,.12)"/></svg>'
    );
  }

  /* Akrep ve yelkovanlı saat: clock(3, 15) → 3:15 */
  var FONT = 'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-weight="800" text-anchor="middle"';
  function clock(h, m) {
    var hourAngle = ((h % 12) + m / 60) * 30;
    var minuteAngle = m * 6;
    var ticks = "";
    for (var i = 0; i < 60; i++) {
      var big = i % 5 === 0;
      ticks += '<line x1="50" y1="' + (big ? 9 : 10) + '" x2="50" y2="' + (big ? 16 : 13) + '" stroke="' + (big ? "#1f1b16" : "#d6d3d1") +
        '" stroke-width="' + (big ? 2.4 : 1) + '" transform="rotate(' + i * 6 + ' 50 50)"/>';
    }
    var numbers = [[12, 50, 27], [3, 75, 53.5], [6, 50, 80], [9, 25, 53.5]].map(function (n) {
      return '<text x="' + n[1] + '" y="' + n[2] + '" font-size="10" ' + FONT + ' fill="#1f1b16">' + n[0] + "</text>";
    }).join("");
    return (
      '<svg class="clock-svg" viewBox="0 0 100 100" role="img" aria-label="' + h + ":" + (m < 10 ? "0" : "") + m + '">' +
      '<circle cx="50" cy="50" r="46" fill="#ffffff" stroke="#1f1b16" stroke-width="4"/>' +
      ticks + numbers +
      '<line x1="50" y1="50" x2="50" y2="29" stroke="#1f1b16" stroke-width="5" stroke-linecap="round" transform="rotate(' + hourAngle + ' 50 50)"/>' +
      '<line x1="50" y1="54" x2="50" y2="17" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" transform="rotate(' + minuteAngle + ' 50 50)"/>' +
      '<circle cx="50" cy="50" r="3.5" fill="currentColor"/>' +
      "</svg>"
    );
  }

  /* Şehir haritası: High Street (doğu-batı), Park Road ve Station Road (kuzey-güney) */
  function cityMap(label) {
    function place(x, y, w, h, fill, name, icon) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + fill + '" stroke="#ffffff" stroke-width="3"/>' +
        (icon || "") +
        '<text x="' + (x + w / 2) + '" y="' + (y + h - 12) + '" font-size="15" ' + FONT + ' fill="#1f2937">' + name + "</text>";
    }
    function street(x, y, text, rot) {
      return '<text x="' + x + '" y="' + y + '" font-size="12" ' + FONT + ' fill="#6b7280" letter-spacing="2"' +
        (rot ? ' transform="rotate(-90 ' + x + " " + y + ')"' : "") + ">" + text + "</text>";
    }
    return (
      '<svg class="scene-svg" viewBox="0 0 600 400" role="img" aria-label="' + (label || "") + '">' +
      '<rect width="600" height="400" fill="#f5f5f4"/>' +
      /* yollar */
      '<rect x="0" y="180" width="600" height="44" fill="#d6d3d1"/>' +
      '<rect x="278" y="0" width="44" height="400" fill="#d6d3d1"/>' +
      '<rect x="468" y="180" width="44" height="220" fill="#d6d3d1"/>' +
      '<path d="M0 202 H600" stroke="#ffffff" stroke-width="3" stroke-dasharray="14 12"/>' +
      street(150, 207, "HIGH STREET") + street(305, 90, "PARK ROAD", true) + street(495, 330, "STATION ROAD", true) +
      /* binalar */
      place(16, 40, 120, 128, "#ddd6fe", "library", '<rect x="56" y="62" width="40" height="30" rx="2" fill="#7c3aed"/><path d="M76 62 V92" stroke="#ddd6fe" stroke-width="2"/>') +
      place(148, 40, 120, 128, "#fde68a", "bank", '<text x="208" y="96" font-size="34" ' + FONT + ' fill="#b45309">£</text>') +
      place(332, 40, 134, 128, "#fecaca", "museum", '<path d="M372 86 L399 64 L426 86 Z" fill="#b91c1c"/><g fill="#b91c1c"><rect x="376" y="88" width="6" height="26"/><rect x="390" y="88" width="6" height="26"/><rect x="404" y="88" width="6" height="26"/><rect x="418" y="88" width="6" height="26"/></g>') +
      place(478, 40, 110, 128, "#bfdbfe", "station", '<rect x="510" y="66" width="46" height="34" rx="6" fill="#1d4ed8"/><rect x="516" y="72" width="34" height="12" rx="2" fill="#bfdbfe"/><circle cx="520" cy="104" r="4" fill="#1d4ed8"/><circle cx="546" cy="104" r="4" fill="#1d4ed8"/>') +
      place(16, 236, 120, 128, "#bbf7d0", "supermarket", '<path d="M54 262 L62 262 L70 294 L100 294 L106 272 L66 272" stroke="#15803d" stroke-width="4" fill="none" stroke-linejoin="round"/><circle cx="74" cy="302" r="4" fill="#15803d"/><circle cx="96" cy="302" r="4" fill="#15803d"/>') +
      place(148, 236, 120, 128, "#fbcfe8", "café", '<path d="M190 268 L226 268 L222 300 L194 300 Z" fill="#ffffff" stroke="#be185d" stroke-width="3"/><path d="M226 274 Q238 276 234 288 Q232 294 224 292" stroke="#be185d" stroke-width="3" fill="none"/>') +
      '<rect x="332" y="236" width="128" height="150" rx="8" fill="#86efac" stroke="#ffffff" stroke-width="3"/>' +
      '<circle cx="370" cy="280" r="18" fill="#22c55e"/><circle cx="420" cy="300" r="22" fill="#16a34a"/><circle cx="380" cy="330" r="14" fill="#22c55e"/>' +
      '<text x="396" y="372" font-size="15" ' + FONT + ' fill="#14532d">park</text>' +
      place(520, 236, 72, 150, "#ffffff", "hospital", '<rect x="548" y="270" width="16" height="44" fill="#dc2626"/><rect x="534" y="284" width="44" height="16" fill="#dc2626"/>') +
      /* buradasın */
      '<circle cx="22" cy="202" r="13" fill="#e11d48" stroke="#ffffff" stroke-width="3"/><circle cx="22" cy="202" r="4" fill="#ffffff"/>' +
      '<rect x="4" y="226" width="0" height="0"/>' +
      "</svg>"
    );
  }

  /* Yön kartları için oklar */
  var DIR = {
    straight: '<path d="M80 96 L80 30" stroke="#16a34a" stroke-width="10" stroke-linecap="round"/><path d="M60 46 L80 22 L100 46" stroke="#16a34a" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    left: '<path d="M96 96 L96 56 Q96 44 84 44 L44 44" stroke="#2563eb" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M60 26 L38 44 L60 62" stroke="#2563eb" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    right: '<path d="M64 96 L64 56 Q64 44 76 44 L116 44" stroke="#2563eb" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M100 26 L122 44 L100 62" stroke="#2563eb" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    onLeft: '<rect x="76" y="10" width="8" height="92" fill="#d6d3d1"/><rect x="30" y="30" width="38" height="44" rx="5" fill="#f97316"/><path d="M80 90 L80 70" stroke="#1f2937" stroke-width="4"/><circle cx="80" cy="64" r="6" fill="#e11d48"/>',
    onRight: '<rect x="76" y="10" width="8" height="92" fill="#d6d3d1"/><rect x="92" y="30" width="38" height="44" rx="5" fill="#f97316"/><path d="M80 90 L80 70" stroke="#1f2937" stroke-width="4"/><circle cx="80" cy="64" r="6" fill="#e11d48"/>',
    nextTo: '<rect x="36" y="34" width="40" height="50" rx="5" fill="#a8a29e"/><rect x="84" y="34" width="40" height="50" rx="5" fill="#f97316"/><path d="M40 98 H120" stroke="#d6d3d1" stroke-width="8"/>',
    opposite: '<rect x="56" y="8" width="48" height="30" rx="5" fill="#a8a29e"/><rect x="0" y="46" width="160" height="18" fill="#d6d3d1"/><rect x="56" y="72" width="48" height="30" rx="5" fill="#f97316"/><path d="M80 40 V70" stroke="#1f2937" stroke-width="2" stroke-dasharray="4 4"/>',
    past: '<rect x="30" y="40" width="38" height="40" rx="5" fill="#f97316"/><text x="49" y="68" font-size="20" font-family="system-ui, sans-serif" font-weight="800" text-anchor="middle" fill="#ffffff">£</text><path d="M96 100 L96 20" stroke="#16a34a" stroke-width="8" stroke-linecap="round"/><path d="M82 34 L96 16 L110 34" stroke="#16a34a" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  Object.keys(DIR).forEach(function (k) { OBJECTS["dir-" + k] = DIR[k]; });

  window.ART = {
    cityMap: cityMap,
    clock: clock,
    icon: function (key) { return ICONS[key] || ""; },
    flag: flag,
    object: object,
    house: house
  };
})();
