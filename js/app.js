(function () {
  "use strict";

  var LEVELS = [
    { id: "a1", code: "A1", name: "Başlangıç" },
    { id: "a2", code: "A2", name: "Temel" },
    { id: "b1", code: "B1", name: "Orta" },
    { id: "b2", code: "B2", name: "Orta Üstü" },
    { id: "c1", code: "C1", name: "İleri" },
    { id: "c2", code: "C2", name: "Ustalık" }
  ];

  var COURSE = window.COURSE || {};
  var app = document.getElementById("app");
  var CHAR = window.CHARACTER_ART;
  var PEOPLE = window.CHARACTERS || {};
  var ART = window.ART;

  function findLevel(id) {
    return LEVELS.filter(function (l) { return l.id === id; })[0];
  }

  function isReady(id) {
    return !!(COURSE[id] && COURSE[id].lessons && COURSE[id].lessons.length);
  }

  /* Türkçe çeviri: sadece "Türkçe çeviriyi göster" düğmesine basılınca görünür */
  function tl(text, tag) {
    if (!text) return "";
    tag = tag || "p";
    return "<" + tag + ' class="tl" lang="tr">' + text + "</" + tag + ">";
  }

  /* Okunuş ipucu: Türkçe harflerle */
  function say(text) {
    return text ? '<span class="say">[' + text + "]</span>" : "";
  }

  /* ---------- Yönlendirme: #/  ·  #/a1  ·  #/a1/1 ---------- */

  function route() {
    var parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (parts.length === 0) renderHome();
    else if (parts.length === 1) renderLevel(parts[0]);
    else renderLesson(parts[0], parseInt(parts[1], 10));
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);

  /* ---------- Ana sayfa: seviye seçimi ---------- */

  function renderHome() {
    app.innerHTML =
      '<h1 class="question">Hangi seviyede İngilizce öğrenmek istiyorsun?</h1>' +
      '<div class="levels" role="group" aria-label="Seviye seç">' +
      LEVELS.map(function (l) {
        return (
          '<button class="level level-' + l.id + '" type="button" data-level="' + l.id + '">' +
          '<span class="level-code">' + l.code + "</span>" +
          '<span class="level-name">' + l.name + "</span>" +
          "</button>"
        );
      }).join("") +
      "</div>" +
      '<p class="selection" aria-live="polite"></p>';

    var levelsBox = app.querySelector(".levels");
    var buttons = levelsBox.querySelectorAll(".level");
    var selectionText = app.querySelector(".selection");

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var level = findLevel(button.dataset.level);
        if (isReady(level.id)) {
          location.hash = "#/" + level.id;
          return;
        }
        buttons.forEach(function (b) { b.classList.remove("is-selected"); });
        button.classList.add("is-selected");
        levelsBox.classList.add("has-selection");
        selectionText.innerHTML =
          "<strong>" + level.code + " – " + level.name + "</strong> seviyesi yakında hazır olacak.";
      });
    });
  }

  /* ---------- Seviye sayfası: ders listesi ---------- */

  function renderLevel(id) {
    var level = findLevel(id);
    if (!level || !isReady(id)) return renderNotFound();
    var lessons = COURSE[id].lessons;

    app.innerHTML =
      '<div class="view level-' + id + '">' +
      '<a class="back" href="#/">← Seviyeler</a>' +
      '<header class="level-head">' +
      '<span class="badge">' + level.code + "</span>" +
      "<h1>" + level.code + " – " + level.name + "</h1>" +
      "</header>" +
      '<h2 class="section-title">Dersler</h2>' +
      '<ol class="lesson-list">' +
      lessons.map(function (lesson, i) {
        return (
          '<li><a class="lesson-card" href="#/' + id + "/" + (i + 1) + '">' +
          '<span class="lesson-num">' + (i + 1) + "</span>" +
          '<span class="lesson-text">' +
          "<strong>" + (i + 1) + ". Ders: " + lesson.title + "</strong>" +
          "<span>" + lesson.summary + "</span>" +
          "</span>" +
          '<span class="lesson-arrow" aria-hidden="true">→</span>' +
          "</a></li>"
        );
      }).join("") +
      "</ol>" +
      "</div>";
  }

  /* ---------- Ders sayfası ---------- */

  function renderLesson(id, number) {
    var level = findLevel(id);
    var lesson = isReady(id) ? COURSE[id].lessons[number - 1] : null;
    if (!level || !lesson) return renderNotFound();
    var lessons = COURSE[id].lessons;

    var prevLink = number > 1
      ? '<a class="btn" href="#/' + id + "/" + (number - 1) + '">← Önceki ders</a>'
      : "<span></span>";
    var nextLink = number < lessons.length
      ? '<a class="btn btn-primary" href="#/' + id + "/" + (number + 1) + '">Sonraki ders: ' + lessons[number].title + " →</a>"
      : '<a class="btn" href="#/' + id + '">' + level.code + " dersleri</a>";

    var body = lesson.blocks.map(renderBlock).join("");
    var hasTranslations = body.indexOf('class="tl"') !== -1;

    app.innerHTML =
      '<article class="view lesson level-' + id + '">' +
      '<a class="back" href="#/' + id + '">← ' + level.code + " dersleri</a>" +
      '<header class="lesson-head">' +
      '<p class="eyebrow"><span class="badge badge-sm">' + level.code + "</span> " + number + ". Ders</p>" +
      "<h1>" + lesson.title + "</h1>" +
      (lesson.intro ? '<p class="lead">' + lesson.intro + "</p>" : "") +
      (hasTranslations
        ? '<button class="toggle-tl" type="button" aria-pressed="false">Türkçe çeviriyi göster</button>'
        : "") +
      "</header>" +
      body +
      '<nav class="lesson-nav">' + prevLink + nextLink + "</nav>" +
      "</article>";

    setupQuizzes();

    app.querySelectorAll(".qa-all").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var list = btn.parentNode.querySelectorAll(".qa-answer");
        var open = btn.dataset.open !== "1";
        list.forEach(function (d) { d.open = open; });
        btn.dataset.open = open ? "1" : "0";
        btn.textContent = open ? "Cevapları gizle" : "Bütün cevapları göster";
      });
    });

    var toggle = app.querySelector(".toggle-tl");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var on = app.querySelector(".lesson").classList.toggle("show-tl");
        toggle.setAttribute("aria-pressed", String(on));
        toggle.textContent = on ? "Türkçe çeviriyi gizle" : "Türkçe çeviriyi göster";
      });
    }
  }

  /* Alıştırmalar: seçeneğe tıklayınca doğru/yanlış göster */
  function setupQuizzes() {
    app.querySelectorAll("[data-quiz]").forEach(function (quiz) {
      var items = quiz.querySelectorAll(".quiz-item");
      var score = quiz.querySelector(".quiz-score");
      var reset = quiz.querySelector(".quiz-reset");
      var done = 0, right = 0;

      function updateScore() {
        score.textContent = done === items.length
          ? items.length + " sorudan " + right + " tanesini doğru bildin!"
          : right + " doğru · " + (items.length - done) + " soru kaldı";
        reset.hidden = done !== items.length;
      }

      quiz.addEventListener("click", function (e) {
        var btn = e.target.closest(".quiz-opt");
        if (!btn) return;
        var item = btn.closest(".quiz-item");
        if (item.classList.contains("is-done")) return;

        var answer = item.dataset.answer;
        var ok = btn.dataset.opt === answer;
        item.classList.add("is-done", ok ? "is-right" : "is-wrong");
        btn.classList.add(ok ? "picked-right" : "picked-wrong");
        if (!ok) item.querySelector('[data-opt="' + answer + '"]').classList.add("picked-right");
        done++;
        if (ok) right++;
        updateScore();
      });

      reset.addEventListener("click", function () {
        items.forEach(function (item) {
          item.classList.remove("is-done", "is-right", "is-wrong");
          item.querySelectorAll(".quiz-opt").forEach(function (b) { b.classList.remove("picked-right", "picked-wrong"); });
        });
        done = 0; right = 0;
        score.textContent = "";
        reset.hidden = true;
      });
    });
  }

  /* Sayıyı İngilizce yazıya çevirme (0–99): 45 → "forty-five" */
  var ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
    "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  var TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

  function numberInEnglish(n) {
    if (n < 20) return ONES[n];
    return TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : "");
  }

  /* Günlük dijital söyleyiş: 14.15 → "It's two fifteen." · 8.05 → "It's eight oh five." · 9.00 → "It's nine o'clock." */
  function timeInEnglish(h, m) {
    var hour = numberInEnglish(h % 12 === 0 ? 12 : h % 12);
    if (m === 0) return "It's <b>" + hour + "</b> o'clock.";
    return "It's <b>" + hour + "</b> " + (m < 10 ? "oh " : "") + numberInEnglish(m) + ".";
  }

  function title(block) {
    return (block.title ? '<h2 class="block-title">' + block.title + "</h2>" : "") +
      (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "");
  }

  /* ---------- Ders blokları ---------- */
  /* Kural: İngilizce metin "en" alanında, Türkçe çevirisi "tr" alanında. */

  var RENDER = {
    /* İki kişinin konuştuğu resim */
    scene: function (b) {
      return (
        '<figure class="block scene">' +
        CHAR.scene(b.left, b.right, b.leftText, b.rightText, b.caption || "", b.setting) +
        (b.caption ? "<figcaption>" + b.caption + "</figcaption>" : "") +
        "</figure>"
      );
    },

    /* Alfabe: büyük harf, küçük harf, okunuş. "special" Türkçede olmayan harfler */
    alphabet: function (b) {
      var special = b.special || [];
      return (
        '<section class="block">' + title(b) +
        '<div class="legend">' +
        '<span><i class="dot dot-vowel"></i>Ünlü (sesli) harf</span>' +
        '<span><i class="dot dot-consonant"></i>Ünsüz (sessiz) harf</span>' +
        (special.length ? '<span><i class="dot dot-new"></i>Türkçede olmayan harf</span>' : "") +
        "</div>" +
        '<div class="alphabet">' +
        b.letters.map(function (l) {
          var kind = b.vowels.indexOf(l[1]) !== -1 ? "vowel" : "consonant";
          return (
            '<div class="letter letter-' + kind + (special.indexOf(l[1]) !== -1 ? " letter-new" : "") + '">' +
            '<span class="letter-upper">' + l[0] + "</span>" +
            '<span class="letter-lower">' + l[1] + "</span>" +
            say(l[2]) +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Sayı kartları: rakam, İngilizce yazılışı, okunuşu */
    numbers: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<div class="num-cards' + (b.wide ? " num-cards-wide" : "") + '">' +
        b.items.map(function (n) {
          return (
            '<div class="num-card">' +
            '<span class="num-digit">' + n[0] + "</span>" +
            '<span class="num-word" lang="en">' + n[1] + "</span>" +
            say(n[2]) +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Ülke kartları: bayrak, ülke, milliyet, dil */
    countries: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<div class="country-grid">' +
        b.items.map(function (c) {
          return (
            '<div class="country-card">' + ART.flag(c.flag) +
            '<span class="country-name" lang="en">' + c.country + say(c.say) + "</span>" +
            '<span class="country-tr">' + c.tr + "</span>" +
            '<span class="country-row"><span>kişi</span><b lang="en">' + c.nat + "</b></span>" +
            '<span class="country-row"><span>dil</span><b lang="en">' + c.lang + "</b></span>" +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Kişi kartları: portre, İngilizce kelime, okunuş, Türkçe anlam */
    people: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<div class="greet-grid">' +
        b.items.map(function (p) {
          return (
            '<div class="greet-card">' +
            CHAR.portrait(p.who) +
            '<p class="greet-en" lang="en">' + p.en + "</p>" +
            say(p.say) +
            '<p class="greet-tr">' + p.tr + "</p>" +
            (p.when ? '<p class="greet-when">' + p.when + "</p>" : "") +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Renk kartları */
    colors: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<div class="color-grid">' +
        b.items.map(function (c) {
          return (
            '<div class="color-card">' +
            '<span class="swatch" style="background:' + c.hex + '"></span>' +
            '<span class="color-name" lang="en">' + c.en + "</span>" +
            say(c.say) +
            '<span class="color-tr">' + c.tr + "</span>" +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Eşya kartları: resim, İngilizce, okunuş, Türkçe */
    objects: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<div class="greet-grid">' +
        b.items.map(function (o) {
          return (
            '<div class="greet-card">' +
            ART.object(o.icon, o.bg) +
            '<p class="greet-en" lang="en">' + o.en + "</p>" +
            say(o.say) +
            '<p class="greet-tr">' + o.tr + "</p>" +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Saat kartları: kadran, dijital saat, İngilizce okunuşu (12 saatlik) */
    clocks: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<div class="clock-grid">' +
        b.items.map(function (c) {
          var digital = (c.h < 10 ? "0" : "") + c.h + "." + (c.m < 10 ? "0" : "") + c.m;
          return (
            '<div class="clock-card">' +
            ART.clock(c.h, c.m) +
            '<span class="clock-digital">' + digital + "</span>" +
            '<span class="clock-text" lang="en">' + (c.en || timeInEnglish(c.h, c.m)) + "</span>" +
            (c.note ? '<span class="clock-note">' + c.note + "</span>" : "") +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Dersin yeni kelimeleri: kelime, tür, okunuş, anlam, örnek cümle */
    vocab: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<div class="vocab-grid">' +
        b.items.map(function (w, i) {
          return (
            '<div class="vocab-card">' +
            '<span class="verb-num">' + (i + 1) + "</span>" +
            '<span class="vocab-kind vocab-kind-' + w.kind + '">' + w.kind + "</span>" +
            '<span class="vocab-word" lang="en">' + w.en + "</span>" +
            say(w.say) +
            '<span class="vocab-tr">' + w.tr + "</span>" +
            '<p class="vocab-ex" lang="en">' + w.ex + "</p>" +
            tl(w.exTr) +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Deyimler: deyim, anlamı, Türkçedeki karşılığı, örnek */
    idioms: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<div class="idiom-list">' +
        b.items.map(function (d, i) {
          return (
            '<div class="idiom-card">' +
            '<span class="idiom-num">' + (i + 1) + "</span>" +
            '<div class="idiom-body">' +
            '<p class="idiom-en" lang="en">' + d.en + "</p>" +
            say(d.say) +
            '<p class="idiom-tr"><b>Anlamı:</b> ' + d.tr + "</p>" +
            '<p class="idiom-ex" lang="en">“' + d.ex + "”</p>" +
            tl(d.exTr) +
            "</div></div>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Cevaplı sorular: öğrenci cevap verir, sonra "Cevabı göster" */
    qa: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<ol class="qa-list">' +
        b.items.map(function (it) {
          return (
            '<li class="qa-item">' +
            (it.task ? '<span class="qa-task">' + it.task + "</span>" : "") +
            '<p class="qa-q">' + it.q + "</p>" +
            '<details class="qa-answer"><summary>Cevabı göster</summary><p lang="en">' + it.a + "</p>" +
            (it.why ? '<p class="qa-why">' + it.why + "</p>" : "") +
            "</details></li>"
          );
        }).join("") +
        "</ol>" +
        '<button type="button" class="btn qa-all">Bütün cevapları göster</button>' +
        "</section>"
      );
    },

    /* Ders özeti: önceki derslere bağlantılar */
    lessonSummary: function (b) {
      var all = COURSE[b.level].lessons;
      return (
        '<section class="block">' + title(b) +
        '<div class="summary-grid">' +
        all.slice(0, b.upTo || all.length - 1).map(function (l, i) {
          return (
            '<a class="summary-card" href="#/' + b.level + "/" + (i + 1) + '">' +
            '<span class="lesson-num">' + (i + 1) + "</span>" +
            '<span class="lesson-text"><strong>' + l.title + "</strong><span>" + l.summary + "</span></span>" +
            "</a>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Okuma metni: İngilizce paragraf + Türkçe çevirisi */
    reading: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<div class="reading' + (b.variant ? " reading-" + b.variant : "") + '">' +
        b.paragraphs.map(function (p) {
          return '<p class="main" lang="en">' + p.en + "</p>" + tl(p.tr);
        }).join("") +
        "</div></section>"
      );
    },

    /* Büyük resim: şehir haritası */
    cityMap: function (b) {
      return (
        '<figure class="block scene">' + ART.cityMap(b.caption) +
        (b.caption ? "<figcaption>" + b.caption + "</figcaption>" : "") +
        "</figure>"
      );
    },

    /* Büyük resim: ev kesiti */
    house: function (b) {
      return (
        '<figure class="block scene">' + ART.house(b.caption) +
        (b.caption ? "<figcaption>" + b.caption + "</figcaption>" : "") +
        "</figure>"
      );
    },

    /* Kafe menüsü: resim, ad, fiyat (£ ve okunuşu) */
    menu: function (b) {
      function price(p) {
        var pounds = Math.floor(p), pence = Math.round((p - pounds) * 100);
        var text = pounds === 0 ? numberInEnglish(pence) + "p"
          : numberInEnglish(pounds) + (pounds === 1 ? " pound" : " pounds") + (pence ? " " + numberInEnglish(pence) : "");
        return { tag: "£" + pounds + "." + (pence < 10 ? "0" : "") + pence, text: text };
      }
      return (
        '<section class="block">' + title(b) +
        '<div class="menu-board"><p class="menu-head">MENU</p>' +
        b.groups.map(function (g) {
          return (
            '<div class="menu-group"><h3>' + g.title + "</h3>" +
            '<div class="product-grid">' +
            g.items.map(function (it) {
              var pr = price(it.price);
              return (
                '<figure class="product">' +
                '<div class="product-pic">' + ART.object(it.icon, it.bg) + "</div>" +
                "<figcaption>" +
                '<span class="product-name" lang="en">' + it.en + "</span>" +
                '<span class="product-tr">' + it.tr + "</span>" +
                '<span class="price-tag">' + pr.tag + "</span>" +
                '<span class="price-word" lang="en">' + pr.text + "</span>" +
                "</figcaption></figure>"
              );
            }).join("") +
            "</div></div>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Konuşma balonları */
    dialogue: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<div class="dialogue">' +
        b.lines.map(function (line) {
          var who = PEOPLE[line.who];
          var side = line.who === b.left ? "left" : "right";
          return (
            '<div class="line line-' + side + '" style="--who:' + who.color + ";--who-bg:" + who.bg + '">' +
            CHAR.avatar(line.who) +
            '<div class="bubble">' +
            '<span class="who">' + who.name + "</span>" +
            '<p class="main" lang="en">' + line.en + "</p>" +
            tl(line.tr) +
            "</div></div>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Resimli kalıp kartları: selamlaşmalar */
    greetCards: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<div class="greet-grid">' +
        b.items.map(function (g) {
          return (
            '<div class="greet-card">' +
            ART.icon(g.icon) +
            '<p class="greet-en" lang="en">' + g.en + "</p>" +
            say(g.say) +
            '<p class="greet-tr">' + g.tr + "</p>" +
            (g.when ? '<p class="greet-when">' + g.when + "</p>" : "") +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Soru + cevap kalıpları */
    phrases: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<div class="phrases">' +
        b.items.map(function (item) {
          return (
            '<div class="phrase">' +
            (item.label ? '<span class="phrase-label">' + item.label + "</span>" : "") +
            '<p class="phrase-line">' + CHAR.avatar(item.ask || b.ask) + '<span lang="en">' + item.q + "</span></p>" +
            '<p class="phrase-line">' + CHAR.avatar(item.answer || b.answer) + '<span lang="en">' + item.a + "</span></p>" +
            tl(item.tr) +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    },

    /* Kelime / kalıp listesi: İngilizce, okunuş, Türkçe anlam */
    wordGroups: function (b) {
      return (
        '<section class="block">' + title(b) +
        b.groups.map(function (g) {
          return (
            '<div class="word-group">' +
            (g.title ? "<h3>" + g.title + "</h3>" : "") +
            '<div class="word-list">' +
            g.words.map(function (w) {
              return (
                '<div class="word">' +
                '<span class="word-en" lang="en">' + w.en + "</span>" +
                say(w.say) +
                '<span class="word-desc">' + w.tr + "</span>" +
                "</div>"
              );
            }).join("") +
            "</div></div>"
          );
        }).join("") +
        "</section>"
      );
    },

    table: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<div class="table-wrap"><table class="table' + (b.wrap ? " table-wrap-text" : "") + '">' +
        "<thead><tr>" + b.head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead>" +
        "<tbody>" +
        b.rows.map(function (row) {
          return "<tr>" + row.map(function (cell) { return "<td>" + cell + "</td>"; }).join("") + "</tr>";
        }).join("") +
        "</tbody></table></div></section>"
      );
    },

    /* Çoktan seçmeli sorular */
    mcq: function (b) {
      return (
        '<section class="block quiz" data-quiz>' + title(b) +
        '<div class="quiz-items quiz-mcq-list">' +
        b.items.map(function (it, i) {
          return (
            '<div class="quiz-item quiz-mcq" data-answer="' + it.answer + '">' +
            '<span class="quiz-word"><span class="quiz-n">' + (i + 1) + ".</span> " + it.q + "</span>" +
            '<span class="quiz-opts">' +
            it.options.map(function (o) {
              return '<button type="button" class="quiz-opt" lang="en" data-opt="' + o + '">' + o + "</button>";
            }).join("") +
            "</span></div>"
          );
        }).join("") +
        "</div>" +
        '<div class="quiz-footer"><p class="quiz-score" aria-live="polite"></p>' +
        '<button type="button" class="btn quiz-reset" hidden>Tekrar dene</button></div>' +
        "</section>"
      );
    },

    /* Konuşma: öğretmen sorar, öğrenci cevap verir */
    speak: function (b) {
      return (
        '<section class="block">' + title(b) +
        '<ol class="speak">' +
        b.items.map(function (it) {
          return (
            "<li>" +
            '<p class="speak-q" lang="en">' + it.q + "</p>" +
            tl(it.tr) +
            '<p class="speak-sample"><span>Örnek:</span> <span lang="en">' + it.sample + "</span></p>" +
            "</li>"
          );
        }).join("") +
        "</ol></section>"
      );
    },

    note: function (b) {
      return (
        '<aside class="block note">' +
        '<p class="note-title">' + (b.title || "Not") + "</p>" +
        "<p>" + b.text + "</p>" +
        "</aside>"
      );
    }
  };

  function renderBlock(block) {
    var fn = RENDER[block.type];
    return fn ? fn(block) : "";
  }

  function renderNotFound() {
    app.innerHTML =
      '<div class="view">' +
      '<a class="back" href="#/">← Seviyeler</a>' +
      "<h1>Sayfa bulunamadı</h1>" +
      "<p>Bu sayfa henüz hazır değil.</p>" +
      "</div>";
  }

  route();
})();
