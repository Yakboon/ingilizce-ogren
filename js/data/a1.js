/* A1 – Başlangıç seviyesi dersleri
   Kural: İngilizce metin "en", Türkçe çevirisi "tr" alanında.
   "say": Türkçe harflerle okunuş ipucu. */
window.COURSE = window.COURSE || {};

(function () {
  window.COURSE.a1 = {
    lessons: [

      /* ---------------- 1. Ders: Selamlaşma ve Tanışma ---------------- */
      {
        title: "Hello! Selamlaşma ve Tanışma",
        summary: "Hello, Good morning, How are you?, My name is…, Nice to meet you, Bye!",
        intro: "Deniz, İngilizce öğrenmek için Londra'ya geldi. Bugün ilk kez yeni insanlarla tanışıyor. " +
          "Bu derste İngilizcede <strong>selamlaşmayı</strong>, <strong>hâl hatır sormayı</strong>, " +
          "<strong>tanışmayı</strong> ve <strong>vedalaşmayı</strong> öğreneceksin. " +
          "Mor renkli köşeli parantezler <span class=\"say say-inline\">[…]</span> kelimenin nasıl okunduğunu gösterir.",
        blocks: [
          {
            type: "scene",
            left: "deniz",
            right: "tom",
            leftText: "Hi!",
            rightText: "Hello!",
            caption: "Deniz parkta Tom ile karşılaşıyor."
          },

          {
            type: "greetCards",
            title: "Merhaba demek",
            items: [
              { icon: "hello", en: "Hello!", say: "helou", tr: "Merhaba!", when: "Herkese, her zaman söylenir." },
              { icon: "hi", en: "Hi!", say: "hay", tr: "Selam! / Merhaba!", when: "Arkadaşlara, aileye, yaşıtlara. Günlük hayatta en çok bunu duyarsın." }
            ]
          },

          {
            type: "greetCards",
            title: "Günün saatine göre",
            intro: "İngilizcede de günün saatine göre farklı selamlar vardır. Bunlar <b>Hello</b>'dan biraz daha kibardır.",
            items: [
              { icon: "morning", en: "Good morning!", say: "gud mórning", tr: "Günaydın!", when: "Sabah, öğlen 12'ye kadar." },
              { icon: "afternoon", en: "Good afternoon!", say: "gud aftırnún", tr: "İyi günler! / Tünaydın!", when: "Öğlen 12'den akşam 6'ya kadar. Daha çok iş yerinde, mağazada, telefonda." },
              { icon: "evening", en: "Good evening!", say: "gud ívning", tr: "İyi akşamlar!", when: "Akşam 6'dan sonra, biriyle <b>karşılaşınca</b>." },
              { icon: "night", en: "Good night!", say: "gud nayt", tr: "İyi geceler!", when: "Sadece <b>ayrılırken</b> ya da yatmaya giderken." }
            ]
          },

          {
            type: "note",
            title: "Dikkat: <span lang=\"en\">Good night</span> bir selam değil!",
            text: "Akşam bir restorana ya da bir eve girerken <b>Good night</b> denmez, <b>Good evening</b> denir. " +
              "<b>Good night</b> sadece vedalaşırken söylenir: gece eve dönerken ya da yatmaya giderken. " +
              "Kısaca: gelirken <b>Good evening</b>, giderken <b>Good night</b>."
          },

          {
            type: "phrases",
            title: "Nasılsın?",
            intro: "Selamdan hemen sonra genellikle <b>How are you?</b> sorulur. Cevap kısa ve olumlu olur.",
            ask: "tom",
            answer: "deniz",
            items: [
              { label: "En yaygın", q: "How are you?", a: "I'm good, thanks. And you?", tr: "Nasılsın? – İyiyim, teşekkürler. Ya sen?" },
              { label: "Kibar", q: "How are you?", a: "I'm fine, thank you. And you?", tr: "Nasılsınız? – İyiyim, teşekkür ederim. Ya siz?" },
              { label: "Samimi", q: "How's it going?", a: "Great, thanks!", tr: "Nasıl gidiyor? – Harika, sağ ol!" },
              { label: "Samimi", q: "How are you doing?", a: "Not bad. You?", tr: "Nasılsın? / N'aber? – Fena değil. Sen?" }
            ]
          },

          {
            type: "wordGroups",
            title: "Nasıl cevap veririm?",
            groups: [
              {
                title: "En iyiden en kötüye",
                words: [
                  { en: "Great!", say: "greyt", tr: "Harika!" },
                  { en: "I'm good.", say: "aym gud", tr: "İyiyim." },
                  { en: "I'm fine.", say: "aym fayn", tr: "İyiyim. (biraz daha resmî)" },
                  { en: "I'm OK.", say: "aym okey", tr: "İdare eder. / İyiyim." },
                  { en: "Not bad.", say: "nat bed", tr: "Fena değil." },
                  { en: "Not great.", say: "nat greyt", tr: "Pek iyi değilim." }
                ]
              },
              {
                title: "Teşekkür etmek ve geri sormak",
                words: [
                  { en: "Thanks.", say: "tenks", tr: "Sağ ol. / Teşekkürler." },
                  { en: "Thank you.", say: "tenk yu", tr: "Teşekkür ederim." },
                  { en: "And you?", say: "end yu", tr: "Ya sen? / Ya siz?" },
                  { en: "You?", say: "yu", tr: "Sen? (kısa, samimi)" }
                ]
              }
            ]
          },

          {
            type: "note",
            title: "İpucu: Karşı tarafa da sor",
            text: "Cevabından sonra <b>And you?</b> diye sormayı unutma; İngilizler bunu kibarlık olarak bekler. " +
              "<b>How are you?</b> çoğu zaman sadece bir selamdır: uzun bir cevap beklenmez. " +
              "Not: İngilizcede <b>sen</b> ve <b>siz</b> aynı kelimedir: <b>you</b>."
          },

          {
            type: "phrases",
            title: "Tanışma",
            ask: "tom",
            answer: "deniz",
            items: [
              { label: "İsim sormak", q: "What's your name?", a: "My name is Deniz.", tr: "Adın ne? – Benim adım Deniz." },
              { label: "Kısa yol", q: "I'm Tom. And you?", a: "I'm Deniz.", tr: "Ben Tom. Ya sen? – Ben Deniz." },
              { label: "Memnun oldum", q: "Nice to meet you.", a: "Nice to meet you too.", tr: "Tanıştığımıza memnun oldum. – Ben de memnun oldum." },
              { label: "Tekrar sormak", q: "Sorry, what's your name?", a: "Deniz. D-E-N-I-Z.", tr: "Pardon, adın neydi? – Deniz. D-E-N-I-Z." }
            ]
          },

          {
            type: "table",
            title: "Kısaltmalar",
            intro: "Konuşurken İngilizler kelimeleri birleştirir. Kesme işareti ( ' ) atılan harfin yerini gösterir.",
            head: ["Uzun hâli", "Kısa hâli", "Okunuş", "Anlamı"],
            rows: [
              ["I am", "<b>I'm</b>", "aym", "Ben …-ım"],
              ["What is", "<b>What's</b>", "wots", "… ne?"],
              ["How is", "<b>How's</b>", "havz", "… nasıl?"]
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog 1: Parkta",
            left: "deniz",
            lines: [
              { who: "tom", en: "Hi!", tr: "Selam!" },
              { who: "deniz", en: "Hello!", tr: "Merhaba!" },
              { who: "tom", en: "I'm Tom. What's your name?", tr: "Ben Tom. Senin adın ne?" },
              { who: "deniz", en: "My name is Deniz.", tr: "Benim adım Deniz." },
              { who: "tom", en: "Nice to meet you, Deniz.", tr: "Tanıştığımıza memnun oldum, Deniz." },
              { who: "deniz", en: "Nice to meet you too, Tom.", tr: "Ben de memnun oldum, Tom." },
              { who: "tom", en: "How are you?", tr: "Nasılsın?" },
              { who: "deniz", en: "I'm good, thanks. And you?", tr: "İyiyim, teşekkürler. Ya sen?" },
              { who: "tom", en: "I'm great, thanks!", tr: "Harikayım, sağ ol!" },
              { who: "deniz", en: "Bye, Tom! See you!", tr: "Hoşça kal, Tom! Görüşürüz!" },
              { who: "tom", en: "See you later, Deniz!", tr: "Sonra görüşürüz, Deniz!" }
            ]
          },

          {
            type: "wordGroups",
            title: "Vedalaşma",
            groups: [
              {
                words: [
                  { en: "Bye!", say: "bay", tr: "Hoşça kal! / Görüşürüz! (en yaygın)" },
                  { en: "Goodbye!", say: "gudbáy", tr: "Hoşça kalın! / Güle güle! (daha resmî)" },
                  { en: "See you!", say: "si yu", tr: "Görüşürüz!" },
                  { en: "See you later!", say: "si yu léytır", tr: "Sonra görüşürüz!" },
                  { en: "See you tomorrow!", say: "si yu tımórou", tr: "Yarın görüşürüz!" },
                  { en: "Have a nice day!", say: "hev ı nays dey", tr: "İyi günler! (ayrılırken)" },
                  { en: "You too!", say: "yu tu", tr: "Sana da! / Size de!" },
                  { en: "Good night!", say: "gud nayt", tr: "İyi geceler!" }
                ]
              }
            ]
          },

          {
            type: "note",
            title: "Türkçeden farklı",
            text: "Türkçede <b>İyi günler</b> hem gelirken hem giderken söylenir. İngilizcede ayrılırken <b>Have a nice day!</b> denir. " +
              "Biri sana bunu söylerse en kolay cevap: <b>Thanks, you too!</b> (Teşekkürler, size de!)"
          },

          {
            type: "scene",
            left: "deniz",
            right: "mrbrown",
            leftText: "Good morning!",
            rightText: "Good morning, Deniz!",
            setting: "street",
            caption: "Ertesi sabah Deniz, yaşlı komşusu Mr Brown ile karşılaşıyor."
          },

          {
            type: "table",
            title: "Mr, Mrs, Ms: Bey ve Hanım",
            intro: "Büyüklere, öğretmenlere ve tanımadığın kişilere kibarca hitap ederken bu unvanlar <b>soyadıyla</b> kullanılır.",
            head: ["Unvan", "Okunuş", "Kime?", "Örnek"],
            rows: [
              ["<b>Mr</b>", "mistır", "Erkeklere", "Mr Brown = Brown Bey"],
              ["<b>Mrs</b>", "misiz", "Evli kadınlara", "Mrs Brown = Brown Hanım"],
              ["<b>Ms</b>", "mız", "Bütün kadınlara (bugün en yaygın)", "Ms Smith = Smith Hanım"]
            ]
          },

          {
            type: "note",
            title: "Dikkat: Mr + soyadı",
            text: "Türkçede “Tom Bey” deriz ama İngilizcede unvan ilk adla kullanılmaz: <b>Mr Brown</b> ✓, <s>Mr Tom</s> ✗. " +
              "Arkadaşlara ve yaşıtlara sadece ilk adıyla seslenilir: <b>Hi, Tom!</b>"
          },

          {
            type: "dialogue",
            title: "Diyalog 2: Sabah, sokakta",
            left: "deniz",
            lines: [
              { who: "deniz", en: "Good morning, Mr Brown!", tr: "Günaydın, Brown Bey!" },
              { who: "mrbrown", en: "Good morning, Deniz! How are you?", tr: "Günaydın, Deniz! Nasılsın?" },
              { who: "deniz", en: "I'm fine, thank you. And you?", tr: "İyiyim, teşekkür ederim. Ya siz?" },
              { who: "mrbrown", en: "Very well, thank you.", tr: "Çok iyiyim, teşekkür ederim." },
              { who: "mrbrown", en: "Have a nice day!", tr: "İyi günler!" },
              { who: "deniz", en: "Thank you! You too. Goodbye!", tr: "Teşekkür ederim! Size de. Hoşça kalın!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Ne dersin?",
            intro: "Her durum için doğru cümleyi seç.",
            items: [
              { q: "Sabah saat 8. Komşunu görüyorsun.", options: ["Good night!", "Good morning!", "Goodbye!"], answer: "Good morning!" },
              { q: "Akşam saat 8. Bir restorana giriyorsun.", options: ["Good evening!", "Good night!", "Good morning!"], answer: "Good evening!" },
              { q: "Gece saat 11. Yatmaya gidiyorsun.", options: ["Good evening!", "Hello!", "Good night!"], answer: "Good night!" },
              { q: "Biri sana “How are you?” diyor.", options: ["My name is Deniz.", "I'm good, thanks.", "Nice to meet you."], answer: "I'm good, thanks." },
              { q: "Biri sana “Nice to meet you.” diyor.", options: ["Nice to meet you too.", "Good night.", "I'm Tom."], answer: "Nice to meet you too." },
              { q: "Biri sana “What's your name?” diyor.", options: ["I'm fine.", "See you!", "I'm Deniz."], answer: "I'm Deniz." },
              { q: "Bir arkadaşından ayrılıyorsun.", options: ["See you later!", "Good evening!", "Nice to meet you."], answer: "See you later!" },
              { q: "Öğretmenin Anna Smith. Ona nasıl seslenirsin?", options: ["Ms Anna", "Ms Smith", "Mr Smith"], answer: "Ms Smith" },
              { q: "Kasiyer sana “Have a nice day!” diyor.", options: ["Thanks, you too!", "Good morning!", "Not bad."], answer: "Thanks, you too!" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin sana bu cümleleri söylüyor. Kendi bilgilerinle cevap ver.",
            items: [
              { q: "Hello!", tr: "Merhaba!", sample: "Hi! / Hello!" },
              { q: "What's your name?", tr: "Adın ne?", sample: "My name is Elif. / I'm Elif." },
              { q: "Nice to meet you!", tr: "Tanıştığımıza memnun oldum!", sample: "Nice to meet you too." },
              { q: "How are you?", tr: "Nasılsın?", sample: "I'm good, thanks. And you?" },
              { q: "How's it going?", tr: "Nasıl gidiyor?", sample: "Not bad, thanks. You?" },
              { q: "Bye! See you tomorrow!", tr: "Hoşça kal! Yarın görüşürüz!", sample: "Bye! See you!" }
            ]
          },

          {
            type: "note",
            title: "Derste birlikte",
            text: "İki diyaloğu önce sırayla okuyun, sonra rolleri değiştirin. " +
              "Son olarak kendi adlarınızla, günün farklı saatlerini seçerek (sabah, akşam, gece) yeniden canlandırın."
          }
        ]
      },

      /* ---------------- 2. Ders: Alfabe ---------------- */
      {
        title: "Alfabe",
        summary: "26 harf ve okunuşları, How do you spell your name?",
        intro: "İngilizcede <strong>26 harf</strong> var. Harflerin adları Türkçeden çok farklı okunur: " +
          "A harfine <b>[ey]</b>, E harfine <b>[i]</b> deriz. İsmini harf harf söylemek İngilizcede çok sık gerekir.",
        blocks: [
          {
            type: "alphabet",
            title: "İngiliz alfabesi",
            vowels: ["a", "e", "i", "o", "u"],
            special: ["q", "w", "x"],
            letters: [
              ["A", "a", "ey"], ["B", "b", "bi"], ["C", "c", "si"], ["D", "d", "di"], ["E", "e", "i"],
              ["F", "f", "ef"], ["G", "g", "ci"], ["H", "h", "eyç"], ["I", "i", "ay"], ["J", "j", "cey"],
              ["K", "k", "key"], ["L", "l", "el"], ["M", "m", "em"], ["N", "n", "en"], ["O", "o", "ou"],
              ["P", "p", "pi"], ["Q", "q", "kyu"], ["R", "r", "ar"], ["S", "s", "es"], ["T", "t", "ti"],
              ["U", "u", "yu"], ["V", "v", "vi"], ["W", "w", "dabılyu"], ["X", "x", "eks"], ["Y", "y", "way"],
              ["Z", "z", "zed"]
            ]
          },

          {
            type: "note",
            title: "Türkçeden farklı",
            text: "<b>Q, W, X</b> Türkçede yok. <b>Ç, Ğ, ı, Ö, Ş, Ü</b> ise İngilizcede yok. " +
              "İngilizcede küçük <b>i</b> harfinin büyüğü noktasız <b>I</b>'dır: <b>Istanbul</b>, <b>Izmir</b>."
          },

          {
            type: "table",
            title: "Karıştırma!",
            intro: "Bu harfler Türk öğrencilerin en çok karıştırdığı harflerdir.",
            head: ["Harf", "Okunuş", "Harf", "Okunuş"],
            rows: [
              ["<b>E</b>", "i", "<b>I</b>", "ay"],
              ["<b>G</b>", "ci", "<b>J</b>", "cey"],
              ["<b>A</b>", "ey", "<b>R</b>", "ar"],
              ["<b>Y</b>", "way", "<b>W</b>", "dabılyu"]
            ]
          },

          {
            type: "wordGroups",
            title: "Yeni kelimeler",
            groups: [
              {
                words: [
                  { en: "letter", say: "letır", tr: "harf" },
                  { en: "spell", say: "spel", tr: "harf harf söylemek" },
                  { en: "first name", say: "först neym", tr: "ad, ilk isim" },
                  { en: "surname", say: "sörneym", tr: "soyadı" },
                  { en: "double", say: "dabıl", tr: "çift (aynı harften iki tane)" },
                  { en: "Welcome!", say: "welkım", tr: "Hoş geldin! / Hoş geldiniz!" }
                ]
              }
            ]
          },

          {
            type: "phrases",
            title: "Harf harf söylemek",
            ask: "emma",
            answer: "deniz",
            items: [
              { q: "How do you spell your name?", a: "D-E-N-I-Z.", tr: "Adını nasıl yazıyorsun? – D-E-N-I-Z." },
              { q: "How do you spell Emma?", a: "E, double M, A.", ask: "deniz", answer: "emma", tr: "Emma nasıl yazılıyor? – E, çift M, A." }
            ]
          },

          {
            type: "note",
            title: "İpucu: double",
            text: "Bir harf iki kez üst üste geliyorsa <b>double</b> denir: <b>Emma</b> → E, double M, A · <b>Anna</b> → A, double N, A."
          },

          {
            type: "dialogue",
            title: "Diyalog: Dil okulunda",
            left: "deniz",
            lines: [
              { who: "emma", en: "Hello! What's your name?", tr: "Merhaba! Adınız ne?" },
              { who: "deniz", en: "Deniz Yılmaz.", tr: "Deniz Yılmaz." },
              { who: "emma", en: "How do you spell your first name?", tr: "Adınızı nasıl yazıyorsunuz?" },
              { who: "deniz", en: "D-E-N-I-Z.", tr: "D-E-N-I-Z." },
              { who: "emma", en: "And your surname?", tr: "Ya soyadınız?" },
              { who: "deniz", en: "Y-I-L-M-A-Z.", tr: "Y-I-L-M-A-Z." },
              { who: "emma", en: "Thank you, Deniz. Welcome!", tr: "Teşekkürler, Deniz. Hoş geldiniz!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Hangi harf?",
            intro: "Okunuşu verilen harfi seç.",
            items: [
              { q: "[ay]", options: ["E", "I", "A"], answer: "I" },
              { q: "[i]", options: ["E", "I", "Y"], answer: "E" },
              { q: "[ci]", options: ["J", "C", "G"], answer: "G" },
              { q: "[cey]", options: ["G", "J", "K"], answer: "J" },
              { q: "[ar]", options: ["A", "R", "E"], answer: "R" },
              { q: "[way]", options: ["W", "V", "Y"], answer: "Y" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen harf harf cevap ver.",
            items: [
              { q: "How do you spell your first name?", tr: "Adını nasıl yazıyorsun?", sample: "E-L-I-F." },
              { q: "How do you spell your surname?", tr: "Soyadını nasıl yazıyorsun?", sample: "K-A-Y-A." },
              { q: "How do you spell London?", tr: "London nasıl yazılıyor?", sample: "L-O-N-D-O-N." }
            ]
          }
        ]
      },

      /* ---------------- 3. Ders: Sayılar ---------------- */
      {
        title: "Sayılar",
        summary: "0–100, How old are you?, telefon numarası",
        intro: "Bu derste <strong>0'dan 100'e</strong> kadar sayıları, yaşını söylemeyi ve telefon numarası vermeyi öğreneceksin.",
        blocks: [
          {
            type: "numbers",
            title: "0–20",
            items: [
              [0, "zero", "zirou"], [1, "one", "wan"], [2, "two", "tu"], [3, "three", "tri"],
              [4, "four", "for"], [5, "five", "fayv"], [6, "six", "siks"], [7, "seven", "sevın"],
              [8, "eight", "eyt"], [9, "nine", "nayn"], [10, "ten", "ten"], [11, "eleven", "ilevın"],
              [12, "twelve", "twelv"], [13, "thirteen", "törtín"], [14, "fourteen", "fortín"], [15, "fifteen", "fiftín"],
              [16, "sixteen", "sikstín"], [17, "seventeen", "sevıntín"], [18, "eighteen", "eytín"], [19, "nineteen", "nayntín"],
              [20, "twenty", "twenti"]
            ]
          },

          {
            type: "numbers",
            title: "Onlar",
            items: [
              [30, "thirty", "törti"], [40, "forty", "forti"], [50, "fifty", "fifti"], [60, "sixty", "siksti"],
              [70, "seventy", "sevınti"], [80, "eighty", "eyti"], [90, "ninety", "naynti"], [100, "one hundred", "wan handrıd"]
            ]
          },

          {
            type: "note",
            title: "Dikkat: -teen ve -ty",
            text: "<b>13–19</b> sayıları <b>-teen</b> ile biter ve vurgu sondadır: thir<b>TEEN</b> [törtín]. " +
              "<b>30, 40, 50…</b> ise <b>-ty</b> ile biter ve vurgu baştadır: <b>THIR</b>ty [törti]. " +
              "Yazarken de dikkat: <b>four</b> ama <b>forty</b> (u yok!)."
          },

          {
            type: "table",
            title: "21–99 nasıl yapılır?",
            intro: "Önce onlar, sonra birler gelir. Arasına <b>kısa çizgi ( - )</b> konur. Türkçedeki gibi!",
            head: ["Sayı", "İngilizce", "Okunuş"],
            rows: [
              ["21", "twenty<b>-</b>one", "twenti wan"],
              ["35", "thirty<b>-</b>five", "törti fayv"],
              ["48", "forty<b>-</b>eight", "forti eyt"],
              ["67", "sixty<b>-</b>seven", "siksti sevın"],
              ["99", "ninety<b>-</b>nine", "naynti nayn"]
            ]
          },

          {
            type: "phrases",
            title: "Yaş ve telefon numarası",
            ask: "emma",
            answer: "deniz",
            items: [
              { label: "Yaş", q: "How old are you?", a: "I'm twenty-three.", tr: "Kaç yaşındasın? – Yirmi üç yaşındayım." },
              { label: "Telefon", q: "What's your phone number?", a: "It's 0-7-7-0-0, 9-0-0, 4-6-1.", tr: "Telefon numaran ne? – 07700 900 461." }
            ]
          },

          {
            type: "note",
            title: "Telefon numarası söylerken",
            text: "Rakamlar tek tek söylenir. <b>0</b> çoğunlukla <b>oh</b> [ou] diye okunur. " +
              "Aynı rakam üst üste gelince <b>double</b> denir: <b>77</b> → double seven. " +
              "Yaş söylerken <b>years old</b> eklemek şart değil: <b>I'm 23.</b> yeterli."
          },

          {
            type: "dialogue",
            title: "Diyalog: Kayıt devam ediyor",
            left: "deniz",
            lines: [
              { who: "emma", en: "How old are you, Deniz?", tr: "Kaç yaşındasın, Deniz?" },
              { who: "deniz", en: "I'm twenty-three.", tr: "Yirmi üç yaşındayım." },
              { who: "emma", en: "And what's your phone number?", tr: "Peki telefon numaran ne?" },
              { who: "deniz", en: "It's oh-double seven-double oh, nine-oh-oh, four-six-one.", tr: "07700 900 461." },
              { who: "emma", en: "Great. Your class is in room fourteen.", tr: "Harika. Sınıfın on dört numaralı odada." },
              { who: "deniz", en: "Fourteen or forty?", tr: "On dört mü, kırk mı?" },
              { who: "emma", en: "Fourteen. One-four.", tr: "On dört. Bir-dört." }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru yazılışı seç",
            items: [
              { q: "13", options: ["thirty", "thirteen", "three"], answer: "thirteen" },
              { q: "40", options: ["fourty", "fourteen", "forty"], answer: "forty" },
              { q: "15", options: ["fifteen", "fifty", "fiveteen"], answer: "fifteen" },
              { q: "90", options: ["nineteen", "ninety", "ninty"], answer: "ninety" },
              { q: "72", options: ["twenty-seven", "seventy-two", "seventeen"], answer: "seventy-two" },
              { q: "0 (telefonda)", options: ["oh", "o-zero", "none"], answer: "oh" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen cevap ver.",
            items: [
              { q: "How old are you?", tr: "Kaç yaşındasın?", sample: "I'm thirty-one." },
              { q: "What's your phone number?", tr: "Telefon numaran ne?", sample: "It's oh-five-three-two…" },
              { q: "Count from ten to twenty.", tr: "Ondan yirmiye kadar say.", sample: "Ten, eleven, twelve…" }
            ]
          }
        ]
      },

      /* ---------------- 4. Ders: Ülkeler ve Diller ---------------- */
      {
        title: "Ülkeler ve Diller",
        summary: "Where are you from?, I'm Turkish, I speak English",
        intro: "Deniz'in dil okulunda ilk günü. Sınıfta farklı ülkelerden öğrenciler var. " +
          "Bu derste <strong>ülkeleri</strong>, <strong>milliyetleri</strong> ve <strong>dilleri</strong> öğreneceksin.",
        blocks: [
          {
            type: "countries",
            title: "Ülke, kişi, dil",
            items: [
              { flag: "tr", country: "Turkey", say: "törki", tr: "Türkiye", nat: "Turkish", lang: "Turkish" },
              { flag: "uk", country: "the UK", say: "dı yu key", tr: "Birleşik Krallık", nat: "British", lang: "English" },
              { flag: "us", country: "the USA", say: "dı yu es ey", tr: "Amerika", nat: "American", lang: "English" },
              { flag: "de", country: "Germany", say: "cörmıni", tr: "Almanya", nat: "German", lang: "German" },
              { flag: "fr", country: "France", say: "frans", tr: "Fransa", nat: "French", lang: "French" },
              { flag: "it", country: "Italy", say: "itıli", tr: "İtalya", nat: "Italian", lang: "Italian" },
              { flag: "es", country: "Spain", say: "speyn", tr: "İspanya", nat: "Spanish", lang: "Spanish" },
              { flag: "jp", country: "Japan", say: "cıpén", tr: "Japonya", nat: "Japanese", lang: "Japanese" }
            ]
          },

          {
            type: "note",
            title: "Türkçeden farklı",
            text: "Türkçede <b>Türk</b> ve <b>Türkçe</b> iki ayrı kelimedir. İngilizcede çoğu zaman ikisi de aynıdır: " +
              "<b>I'm Turkish.</b> (Türk'üm.) · <b>I speak Turkish.</b> (Türkçe konuşurum.) " +
              "Ülke, milliyet ve dil adları her zaman <b>büyük harfle</b> başlar: <b>English</b>, <s>english</s>."
          },

          {
            type: "phrases",
            title: "Nerelisin?",
            ask: "marco",
            answer: "deniz",
            items: [
              { label: "Ülke", q: "Where are you from?", a: "I'm from Turkey.", tr: "Nerelisin? – Türkiye'denim." },
              { label: "Milliyet", q: "Are you Spanish?", a: "No, I'm Turkish.", tr: "İspanyol musun? – Hayır, Türk'üm." },
              { label: "Şehir", q: "Where in Turkey?", a: "I'm from Izmir.", tr: "Türkiye'nin neresinden? – İzmirliyim." },
              { label: "Dil", q: "Do you speak English?", a: "Yes, a little.", tr: "İngilizce konuşuyor musun? – Evet, biraz." }
            ]
          },

          {
            type: "note",
            title: "İpucu: the UK, the USA",
            text: "Kısaltmayla söylenen ülkelerin önüne <b>the</b> gelir: <b>I'm from the UK.</b> · <b>I'm from the USA.</b> " +
              "Diğer ülkelerde gelmez: <b>I'm from Turkey.</b>"
          },

          {
            type: "dialogue",
            title: "Diyalog: Sınıfta ilk gün",
            left: "deniz",
            lines: [
              { who: "marco", en: "Hi! I'm Marco.", tr: "Selam! Ben Marco." },
              { who: "deniz", en: "Hi, Marco! I'm Deniz. Where are you from?", tr: "Selam, Marco! Ben Deniz. Nerelisin?" },
              { who: "marco", en: "I'm from Italy. I'm Italian. And you?", tr: "İtalya'danım. İtalyan'ım. Ya sen?" },
              { who: "deniz", en: "I'm from Turkey. I'm Turkish.", tr: "Türkiye'denim. Türk'üm." },
              { who: "marco", en: "Cool! What languages do you speak?", tr: "Harika! Hangi dilleri konuşuyorsun?" },
              { who: "deniz", en: "Turkish, English and a little German. And you?", tr: "Türkçe, İngilizce ve biraz Almanca. Ya sen?" },
              { who: "marco", en: "Italian, English and Spanish.", tr: "İtalyanca, İngilizce ve İspanyolca." },
              { who: "deniz", en: "Wow!", tr: "Vay!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Boşluğu doldur",
            items: [
              { q: "I'm from Japan. I'm ___.", options: ["Japan", "Japanese", "Japanish"], answer: "Japanese" },
              { q: "I'm from France. I speak ___.", options: ["French", "France", "Franch"], answer: "French" },
              { q: "I'm from Spain. I'm ___.", options: ["Spainish", "Spain", "Spanish"], answer: "Spanish" },
              { q: "I'm from the USA. I speak ___.", options: ["American", "English", "USA"], answer: "English" },
              { q: "Where are you ___?", options: ["from", "in", "of"], answer: "from" },
              { q: "I'm from ___ UK.", options: ["a", "the", "–"], answer: "the" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen cevap ver.",
            items: [
              { q: "Where are you from?", tr: "Nerelisin?", sample: "I'm from Turkey. I'm from Bursa." },
              { q: "What languages do you speak?", tr: "Hangi dilleri konuşuyorsun?", sample: "Turkish and a little English." },
              { q: "Do you speak German?", tr: "Almanca konuşuyor musun?", sample: "No. / Yes, a little." },
              { q: "Where is Marco from?", tr: "Marco nereli?", sample: "Italy." }
            ]
          }
        ]
      },

      /* ---------------- 5. Ders: Aile ---------------- */
      {
        title: "Aile",
        summary: "mum, dad, brother, sister… This is my family.",
        intro: "Marco, Deniz'in telefonundaki bir fotoğrafı görüyor: Deniz'in ailesi! " +
          "Bu derste <strong>aile üyelerini</strong> ve ailen hakkında konuşmayı öğreneceksin.",
        blocks: [
          {
            type: "people",
            title: "Deniz'in ailesi",
            items: [
              { who: "grandpa", en: "grandfather", say: "grendfadır", tr: "büyükbaba, dede", when: "Kısaca: <b>grandpa</b>" },
              { who: "grandma", en: "grandmother", say: "grendmadır", tr: "büyükanne, nine", when: "Kısaca: <b>grandma</b>" },
              { who: "dad", en: "father", say: "fadır", tr: "baba", when: "Kısaca: <b>dad</b> [ded]" },
              { who: "mum", en: "mother", say: "madır", tr: "anne", when: "Kısaca: <b>mum</b> [mam]" },
              { who: "can", en: "brother", say: "bradır", tr: "erkek kardeş, ağabey", when: "Deniz'in kardeşi Can" },
              { who: "deniz", en: "sister", say: "sistır", tr: "kız kardeş, abla", when: "Can'ın ablası Deniz" }
            ]
          },

          {
            type: "note",
            title: "İpucu: Abla mı, kardeş mi?",
            text: "İngilizcede büyük ya da küçük ayrımı yoktur: <b>ağabey</b> de <b>erkek kardeş</b> de <b>brother</b>, " +
              "<b>abla</b> da <b>kız kardeş</b> de <b>sister</b>'dır. Gerekirse <b>older brother</b> (ağabey) ya da <b>younger sister</b> (küçük kız kardeş) denir."
          },

          {
            type: "wordGroups",
            title: "Diğer aile kelimeleri",
            groups: [
              {
                words: [
                  { en: "parents", say: "perınts", tr: "anne baba, ebeveyn" },
                  { en: "grandparents", say: "grendperınts", tr: "büyükanne ve büyükbaba" },
                  { en: "husband", say: "hazbınd", tr: "koca, eş" },
                  { en: "wife", say: "wayf", tr: "karı, eş" },
                  { en: "son", say: "san", tr: "oğul" },
                  { en: "daughter", say: "dotır", tr: "kız evlat" },
                  { en: "uncle", say: "ankıl", tr: "amca, dayı, enişte" },
                  { en: "aunt", say: "ant", tr: "teyze, hala, yenge" },
                  { en: "cousin", say: "kazın", tr: "kuzen" }
                ]
              }
            ]
          },

          {
            type: "note",
            title: "Türkçeden farklı",
            text: "Türkçede <b>amca, dayı, enişte</b> ayrı kelimelerdir; İngilizcede hepsi <b>uncle</b>. " +
              "<b>Teyze, hala, yenge</b> de hepsi <b>aunt</b>'tır. Kim olduğunu açıklamak için: <b>my mum's brother</b> (annemin erkek kardeşi = dayım)."
          },

          {
            type: "phrases",
            title: "Aileni tanıtmak",
            ask: "marco",
            answer: "deniz",
            items: [
              { label: "Tanıtmak", q: "Who's this?", a: "This is my mum.", tr: "Bu kim? – Bu benim annem." },
              { label: "Uzaktaki kişi", q: "And who's that?", a: "That's my brother, Can.", tr: "Peki şu kim? – Şu benim kardeşim, Can." },
              { label: "Kardeşler", q: "Do you have brothers or sisters?", a: "Yes, one brother.", tr: "Kardeşin var mı? – Evet, bir erkek kardeşim var." },
              { label: "Yok", q: "Do you have children?", a: "No, I don't.", tr: "Çocuğun var mı? – Hayır, yok." }
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog: Aile fotoğrafı",
            left: "deniz",
            lines: [
              { who: "marco", en: "Is this your family?", tr: "Bu senin ailen mi?" },
              { who: "deniz", en: "Yes! This is my mum, and this is my dad.", tr: "Evet! Bu annem, bu da babam." },
              { who: "marco", en: "Who's that?", tr: "Şu kim?" },
              { who: "deniz", en: "That's my brother, Can.", tr: "Şu kardeşim, Can." },
              { who: "marco", en: "And the man with glasses?", tr: "Peki gözlüklü adam?" },
              { who: "deniz", en: "That's my grandpa. And this is my grandma.", tr: "O dedem. Bu da ninem." },
              { who: "marco", en: "Nice photo! I have two sisters and five cousins.", tr: "Güzel fotoğraf! Benim iki kız kardeşim ve beş kuzenim var." },
              { who: "deniz", en: "Five cousins? Wow!", tr: "Beş kuzen mi? Vay!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru kelimeyi seç",
            items: [
              { q: "Annemin annesi benim ___.", options: ["aunt", "grandmother", "sister"], answer: "grandmother" },
              { q: "Babamın erkek kardeşi benim ___.", options: ["uncle", "cousin", "brother"], answer: "uncle" },
              { q: "Teyzemin oğlu benim ___.", options: ["son", "uncle", "cousin"], answer: "cousin" },
              { q: "Annem ve babam: my ___.", options: ["parents", "grandparents", "cousins"], answer: "parents" },
              { q: "Ablam: my ___.", options: ["brother", "sister", "daughter"], answer: "sister" },
              { q: "Babamın eşi: my ___.", options: ["mum", "wife", "aunt"], answer: "mum" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Bir aile fotoğrafını göster ya da aileni anlat.",
            items: [
              { q: "Do you have brothers or sisters?", tr: "Kardeşin var mı?", sample: "Yes, one sister. / No, I don't." },
              { q: "Who's this?", tr: "Bu kim? (fotoğrafı göstererek)", sample: "This is my dad." },
              { q: "Do you have cousins?", tr: "Kuzenin var mı?", sample: "Yes, I have six cousins." },
              { q: "What's your mum's name?", tr: "Annenin adı ne?", sample: "Ayşe. / My mum's name is Ayşe." }
            ]
          }
        ]
      },

      /* ---------------- 6. Ders: Renkler ve Eşyalar ---------------- */
      {
        title: "Renkler ve Eşyalar",
        summary: "red, blue, green… What's this? It's a pen.",
        intro: "Bu derste <strong>renkleri</strong> ve çantandaki, sınıftaki <strong>eşyaları</strong> öğreneceksin.",
        blocks: [
          {
            type: "colors",
            title: "Renkler",
            items: [
              { hex: "#dc2626", en: "red", say: "red", tr: "kırmızı" },
              { hex: "#2563eb", en: "blue", say: "blu", tr: "mavi" },
              { hex: "#16a34a", en: "green", say: "grin", tr: "yeşil" },
              { hex: "#facc15", en: "yellow", say: "yelou", tr: "sarı" },
              { hex: "#f97316", en: "orange", say: "orınc", tr: "turuncu" },
              { hex: "#9333ea", en: "purple", say: "pörpıl", tr: "mor" },
              { hex: "#f472b6", en: "pink", say: "pink", tr: "pembe" },
              { hex: "#92400e", en: "brown", say: "braun", tr: "kahverengi" },
              { hex: "#111827", en: "black", say: "blek", tr: "siyah" },
              { hex: "#ffffff", en: "white", say: "wayt", tr: "beyaz" },
              { hex: "#9ca3af", en: "grey", say: "grey", tr: "gri" }
            ]
          },

          {
            type: "objects",
            title: "Eşyalar",
            items: [
              { icon: "pen", en: "pen", say: "pen", tr: "tükenmez kalem" },
              { icon: "pencil", en: "pencil", say: "pensıl", tr: "kurşun kalem" },
              { icon: "book", en: "book", say: "buk", tr: "kitap" },
              { icon: "notebook", en: "notebook", say: "noutbuk", tr: "defter" },
              { icon: "bag", en: "bag", say: "beg", tr: "çanta" },
              { icon: "phone", en: "phone", say: "foun", tr: "telefon" },
              { icon: "key", en: "key", say: "ki", tr: "anahtar" },
              { icon: "umbrella", en: "umbrella", say: "ambrela", tr: "şemsiye" },
              { icon: "bottle", en: "bottle", say: "batıl", tr: "şişe, matara" },
              { icon: "glasses", en: "glasses", say: "glasız", tr: "gözlük" }
            ]
          },

          {
            type: "note",
            title: "İpucu: a mı, an mı?",
            text: "Tek bir eşyadan bahsederken önüne <b>a</b> gelir: <b>a pen, a key</b>. " +
              "Kelime sesli harfle (a, e, i, o, u) başlıyorsa <b>an</b> olur: <b>an umbrella</b>. " +
              "Renk eşyadan önce gelir, Türkçedeki gibi: <b>a red bag</b> (kırmızı bir çanta)."
          },

          {
            type: "phrases",
            title: "Sormak ve cevap vermek",
            ask: "marco",
            answer: "deniz",
            items: [
              { label: "Bu ne?", q: "What's this?", a: "It's a pencil.", tr: "Bu ne? – Bu bir kurşun kalem." },
              { label: "İngilizcesi", q: "What's this in English?", a: "It's an umbrella.", tr: "Bunun İngilizcesi ne? – Şemsiye." },
              { label: "Renk", q: "What colour is it?", a: "It's purple.", tr: "Ne renk? – Mor." },
              { label: "En sevdiğin", q: "What's your favourite colour?", a: "Red!", tr: "En sevdiğin renk ne? – Kırmızı!" }
            ]
          },

          {
            type: "note",
            title: "İngiltere ve Amerika",
            text: "İngiltere'de <b>colour</b>, <b>favourite</b>; Amerika'da <b>color</b>, <b>favorite</b> yazılır. İkisi de doğru! " +
              "Ayrıca İngiltere'de <b>grey</b>, Amerika'da <b>gray</b> yazılır."
          },

          {
            type: "dialogue",
            title: "Diyalog: Sınıfta",
            left: "deniz",
            lines: [
              { who: "marco", en: "Deniz, what's this in English?", tr: "Deniz, bunun İngilizcesi ne?" },
              { who: "deniz", en: "It's an umbrella.", tr: "Şemsiye." },
              { who: "marco", en: "An umbrella. And this?", tr: "Şemsiye. Ya bu?" },
              { who: "deniz", en: "It's a key.", tr: "Anahtar." },
              { who: "marco", en: "Is this your bag?", tr: "Bu senin çantan mı?" },
              { who: "deniz", en: "Yes, it is. Thank you!", tr: "Evet. Teşekkürler!" },
              { who: "marco", en: "Nice colour! What's your favourite colour?", tr: "Güzel renk! En sevdiğin renk ne?" },
              { who: "deniz", en: "Red! And you?", tr: "Kırmızı! Ya seninki?" },
              { who: "marco", en: "Orange, of course!", tr: "Turuncu, tabii ki!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma",
            items: [
              { q: "kahverengi", options: ["brown", "black", "blue"], answer: "brown" },
              { q: "mor", options: ["pink", "purple", "grey"], answer: "purple" },
              { q: "anahtar", options: ["key", "pen", "bag"], answer: "key" },
              { q: "___ umbrella", options: ["a", "an"], answer: "an" },
              { q: "kırmızı bir çanta", options: ["a red bag", "a bag red"], answer: "a red bag" },
              { q: "What colour is it?", options: ["It's green.", "It's a green.", "Green is it."], answer: "It's green." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin sınıftaki ya da çantandaki eşyaları gösterip soruyor.",
            items: [
              { q: "What's this?", tr: "Bu ne?", sample: "It's a notebook." },
              { q: "What colour is it?", tr: "Ne renk?", sample: "It's green." },
              { q: "What's your favourite colour?", tr: "En sevdiğin renk ne?", sample: "Blue." },
              { q: "What's in your bag?", tr: "Çantanda ne var?", sample: "A phone, a key, a book and a bottle." }
            ]
          }
        ]
      },

      /* ---------------- 7. Ders: Günler ve Aylar ---------------- */
      {
        title: "Günler ve Aylar",
        summary: "Monday… Sunday, January… December, When's your birthday?",
        intro: "Bu derste <strong>haftanın günlerini</strong>, <strong>ayları</strong> ve <strong>mevsimleri</strong> öğreneceksin.",
        blocks: [
          {
            type: "wordGroups",
            title: "Haftanın günleri",
            groups: [
              {
                title: "Hafta içi · weekdays [wíkdeyz]",
                words: [
                  { en: "Monday", say: "mandey", tr: "Pazartesi" },
                  { en: "Tuesday", say: "tyuzdey", tr: "Salı" },
                  { en: "Wednesday", say: "wenzdey", tr: "Çarşamba" },
                  { en: "Thursday", say: "törzdey", tr: "Perşembe" },
                  { en: "Friday", say: "fraydey", tr: "Cuma" }
                ]
              },
              {
                title: "Hafta sonu · the weekend [dı wíkend]",
                words: [
                  { en: "Saturday", say: "setırdey", tr: "Cumartesi" },
                  { en: "Sunday", say: "sandey", tr: "Pazar" }
                ]
              }
            ]
          },

          {
            type: "note",
            title: "Dikkat",
            text: "Gün ve ay adları İngilizcede her zaman <b>büyük harfle</b> başlar: <b>Monday</b>, <b>May</b>. " +
              "<b>Wednesday</b> yazılışı zordur: ortadaki <b>d</b> okunmaz → [wenzdey]."
          },

          {
            type: "wordGroups",
            title: "Aylar ve mevsimler",
            groups: [
              {
                title: "Kış · winter [wintır]",
                words: [
                  { en: "December", say: "disembır", tr: "Aralık" },
                  { en: "January", say: "cenyuıri", tr: "Ocak" },
                  { en: "February", say: "februıri", tr: "Şubat" }
                ]
              },
              {
                title: "İlkbahar · spring [spring]",
                words: [
                  { en: "March", say: "març", tr: "Mart" },
                  { en: "April", say: "eyprıl", tr: "Nisan" },
                  { en: "May", say: "mey", tr: "Mayıs" }
                ]
              },
              {
                title: "Yaz · summer [samır]",
                words: [
                  { en: "June", say: "cun", tr: "Haziran" },
                  { en: "July", say: "culay", tr: "Temmuz" },
                  { en: "August", say: "ogıst", tr: "Ağustos" }
                ]
              },
              {
                title: "Sonbahar · autumn [otım]",
                words: [
                  { en: "September", say: "septembır", tr: "Eylül" },
                  { en: "October", say: "oktoubır", tr: "Ekim" },
                  { en: "November", say: "novembır", tr: "Kasım" }
                ]
              }
            ]
          },

          {
            type: "table",
            title: "on mu, in mi?",
            intro: "Bu kısa kelimeleri kalıp olarak öğren:",
            head: ["Ne zaman?", "Örnek", "Anlamı"],
            rows: [
              ["<b>on</b> + gün", "on Monday", "Pazartesi günü"],
              ["<b>in</b> + ay", "in May", "Mayıs'ta"],
              ["<b>in</b> + mevsim", "in summer", "yazın"],
              ["<b>at</b> + hafta sonu", "at the weekend", "hafta sonu"]
            ]
          },

          {
            type: "phrases",
            title: "Kalıplar",
            ask: "marco",
            answer: "deniz",
            items: [
              { label: "Bugün", q: "What day is it today?", a: "It's Thursday.", tr: "Bugün günlerden ne? – Perşembe." },
              { label: "Doğum günü", q: "When's your birthday?", a: "In December.", tr: "Doğum günün ne zaman? – Aralık'ta." },
              { label: "En sevdiğin", q: "What's your favourite day?", a: "Saturday!", tr: "En sevdiğin gün hangisi? – Cumartesi!" },
              { label: "Vedalaşma", q: "See you on Monday!", a: "Have a nice weekend!", tr: "Pazartesi görüşürüz! – İyi hafta sonları!" }
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog: Okul çıkışı",
            left: "deniz",
            lines: [
              { who: "marco", en: "What day is it today?", tr: "Bugün günlerden ne?" },
              { who: "deniz", en: "It's Thursday.", tr: "Perşembe." },
              { who: "marco", en: "Oh no! My mum's birthday is on Saturday!", tr: "Eyvah! Annemin doğum günü cumartesi!" },
              { who: "deniz", en: "When's your birthday, Marco?", tr: "Senin doğum günün ne zaman, Marco?" },
              { who: "marco", en: "In July. And yours?", tr: "Temmuz'da. Ya seninki?" },
              { who: "deniz", en: "In December. In winter!", tr: "Aralık'ta. Kışın!" },
              { who: "marco", en: "See you on Monday, Deniz!", tr: "Pazartesi görüşürüz, Deniz!" },
              { who: "deniz", en: "Bye! Have a nice weekend!", tr: "Hoşça kal! İyi hafta sonları!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma",
            items: [
              { q: "Çarşamba", options: ["Tuesday", "Wednesday", "Thursday"], answer: "Wednesday" },
              { q: "Perşembe", options: ["Thursday", "Tuesday", "Saturday"], answer: "Thursday" },
              { q: "Ağustos", options: ["April", "August", "October"], answer: "August" },
              { q: "sonbahar", options: ["autumn", "spring", "summer"], answer: "autumn" },
              { q: "See you ___ Friday!", options: ["in", "on", "at"], answer: "on" },
              { q: "My birthday is ___ March.", options: ["on", "in", "at"], answer: "in" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen cevap ver.",
            items: [
              { q: "What day is it today?", tr: "Bugün günlerden ne?", sample: "It's Tuesday." },
              { q: "When's your birthday?", tr: "Doğum günün ne zaman?", sample: "In April." },
              { q: "What's your favourite day?", tr: "En sevdiğin gün hangisi?", sample: "Friday!" },
              { q: "What's your favourite season?", tr: "En sevdiğin mevsim hangisi?", sample: "Summer!" }
            ]
          }
        ]
      },

      /* ---------------- 8. Ders: Saat ---------------- */
      {
        title: "Saat",
        summary: "What time is it? It's ten thirty.",
        intro: "Bu derste <strong>saati sormayı</strong> ve <strong>söylemeyi</strong> öğreneceksin. " +
          "Bugün en çok kullanılan yol çok kolay: <strong>önce saat, sonra dakika</strong>. Tıpkı dijital saatte gördüğün gibi!",
        blocks: [
          {
            type: "clocks",
            title: "Önce saat, sonra dakika",
            items: [
              { h: 9, m: 0 },
              { h: 7, m: 30 },
              { h: 10, m: 15 },
              { h: 11, m: 45 },
              { h: 8, m: 5 },
              { h: 12, m: 20 }
            ]
          },

          {
            type: "note",
            title: "Dikkat",
            text: "<b>o'clock</b> [ıklak] sadece tam saatlerde söylenir: <b>nine o'clock</b> (saat dokuz). " +
              "Dakika 10'dan küçükse <b>0</b> yine telefon numarasındaki gibi <b>oh</b> okunur: 8.05 → <b>eight oh five</b>."
          },

          {
            type: "clocks",
            title: "Öğleden sonra: 12 saatlik söyleyiş",
            intro: "Günlük konuşmada İngilizler 13, 14, 15… demez; saat yine 1'den 12'ye kadar söylenir. " +
              "24 saatlik söyleyiş daha çok tren ve uçak saatlerinde görülür.",
            items: [
              { h: 14, m: 15, note: "in the afternoon" },
              { h: 19, m: 40, note: "in the evening" },
              { h: 23, m: 0, note: "at night" }
            ]
          },

          {
            type: "table",
            title: "Günün bölümleri",
            head: ["İngilizce", "Okunuş", "Anlamı", "Örnek"],
            rows: [
              ["<b>in the morning</b>", "in dı mórning", "sabah", "7.00 → seven in the morning"],
              ["<b>in the afternoon</b>", "in dı aftırnún", "öğleden sonra", "15.00 → three in the afternoon"],
              ["<b>in the evening</b>", "in dı ívning", "akşam", "20.00 → eight in the evening"],
              ["<b>at night</b>", "et nayt", "gece", "23.00 → eleven at night"],
              ["<b>midday</b>", "middey", "öğlen 12", "12.00"],
              ["<b>midnight</b>", "midnayt", "gece yarısı", "00.00"]
            ]
          },

          {
            type: "phrases",
            title: "Saat sormak",
            ask: "deniz",
            answer: "tom",
            items: [
              { label: "Saat kaç?", q: "What time is it?", a: "It's ten thirty.", tr: "Saat kaç? – Saat on otuz." },
              { label: "Kibarca", q: "Excuse me, what's the time?", a: "It's two fifteen.", tr: "Affedersiniz, saat kaç? – Saat iki on beş." },
              { label: "Ne zaman?", q: "What time is your class?", a: "At nine o'clock.", tr: "Dersin saat kaçta? – Saat dokuzda.", ask: "tom", answer: "deniz" }
            ]
          },

          {
            type: "note",
            title: "İpucu: at + saat",
            text: "Bir şeyin <b>saat kaçta</b> olduğunu söylerken saatin önüne <b>at</b> gelir: <b>at nine</b> (dokuzda), <b>at seven thirty</b> (yedi buçukta)."
          },

          {
            type: "note",
            title: "Bunları da duyabilirsin",
            text: "Bazı İngilizler saati eski usulle de söyler. Anlaman yeterli: " +
              "<b>half past seven</b> = 7.30 · <b>quarter past ten</b> = 10.15 · <b>quarter to twelve</b> = 11.45."
          },

          {
            type: "dialogue",
            title: "Diyalog: Sokakta, sabah",
            left: "deniz",
            lines: [
              { who: "deniz", en: "Excuse me, what time is it?", tr: "Affedersiniz, saat kaç?" },
              { who: "tom", en: "It's eight fifty. Oh, hi, Deniz!", tr: "Sekiz elli. Aa, selam Deniz!" },
              { who: "deniz", en: "Hi, Tom! Oh no! My class is at nine!", tr: "Selam, Tom! Eyvah! Dersim dokuzda!" },
              { who: "tom", en: "At nine o'clock? Ten minutes! Run!", tr: "Saat dokuzda mı? On dakika! Koş!" },
              { who: "deniz", en: "Bye! See you later!", tr: "Hoşça kal! Sonra görüşürüz!" },
              { who: "tom", en: "Good luck!", tr: "İyi şanslar!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Saat kaç?",
            items: [
              { q: window.ART.clock(6, 30), options: ["It's six thirty.", "It's thirty six.", "It's six three."], answer: "It's six thirty." },
              { q: window.ART.clock(4, 0), options: ["It's four o'clocks.", "It's four o'clock.", "It's o'clock four."], answer: "It's four o'clock." },
              { q: window.ART.clock(9, 5), options: ["It's nine five.", "It's nine oh five.", "It's five nine."], answer: "It's nine oh five." },
              { q: "15.00", options: ["It's fifteen o'clock.", "It's three o'clock."], answer: "It's three o'clock." },
              { q: "10.45", options: ["It's ten forty-five.", "It's ten fourty-five."], answer: "It's ten forty-five." },
              { q: "My class is ___ nine o'clock.", options: ["on", "in", "at"], answer: "at" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen cevap ver.",
            items: [
              { q: "What time is it now?", tr: "Şu an saat kaç?", sample: "It's eleven twenty." },
              { q: "What time is your English class?", tr: "İngilizce dersin saat kaçta?", sample: "At six thirty in the evening." },
              { q: "What time is breakfast in your house?", tr: "Evinde kahvaltı saat kaçta?", sample: "At eight o'clock." }
            ]
          }
        ]
      },

      /* ---------------- 9. Ders: can / can't ---------------- */
      {
        title: "can / can't",
        summary: "Grammar: I can swim. I can't drive. Can you cook?",
        intro: "A1'in ilk dilbilgisi konusu: <strong>can</strong>. Bir şeyi <strong>yapabildiğimizi</strong> ya da " +
          "<strong>yapamadığımızı</strong> söylemek için kullanılır. İyi haber: çok kolay!",
        blocks: [
          {
            type: "objects",
            title: "Yetenekler",
            items: [
              { icon: "swim", bg: "#e0f2fe", en: "swim", say: "suim", tr: "yüzmek" },
              { icon: "cook", bg: "#fef3c7", en: "cook", say: "kuk", tr: "yemek yapmak" },
              { icon: "drive", bg: "#f1f5f9", en: "drive", say: "drayv", tr: "araba kullanmak" },
              { icon: "dance", bg: "#fce7f3", en: "dance", say: "dens", tr: "dans etmek" },
              { icon: "sing", bg: "#dbeafe", en: "sing", say: "sing", tr: "şarkı söylemek" },
              { icon: "guitar", bg: "#ffedd5", en: "play the guitar", say: "pley dı gitar", tr: "gitar çalmak" },
              { icon: "bike", bg: "#dcfce7", en: "ride a bike", say: "rayd ı bayk", tr: "bisiklete binmek" },
              { icon: "football", bg: "#86efac", en: "play football", say: "pley futbol", tr: "futbol oynamak" }
            ]
          },

          {
            type: "table",
            title: "Olumlu: can",
            intro: "<b>can</b> herkes için aynıdır. Ondan sonra fiil <b>hiç değişmeden</b> gelir.",
            head: ["Kişi", "can + fiil", "Anlamı"],
            rows: [
              ["I (ben)", "I <b>can</b> swim.", "Yüzebilirim."],
              ["you (sen, siz)", "You <b>can</b> swim.", "Yüzebilirsin."],
              ["he (o – erkek)", "He <b>can</b> swim.", "Yüzebilir."],
              ["she (o – kadın)", "She <b>can</b> swim.", "Yüzebilir."],
              ["we (biz)", "We <b>can</b> swim.", "Yüzebiliriz."],
              ["they (onlar)", "They <b>can</b> swim.", "Yüzebilirler."]
            ]
          },

          {
            type: "note",
            title: "Türkçeden farklı",
            text: "Türkçede <b>o</b> hem erkek hem kadın için kullanılır. İngilizcede erkek için <b>he</b> [hi], kadın için <b>she</b> [şi] denir: " +
              "<b>Marco</b> → he · <b>Deniz</b> → she."
          },

          {
            type: "table",
            title: "Olumsuz: can't",
            intro: "<b>can't</b>, <b>cannot</b> kelimesinin kısa hâlidir. Konuşurken hep <b>can't</b> kullanılır.",
            head: ["Kişi", "can't + fiil", "Anlamı"],
            rows: [
              ["I", "I <b>can't</b> drive.", "Araba kullanamam."],
              ["you", "You <b>can't</b> drive.", "Araba kullanamazsın."],
              ["he / she", "She <b>can't</b> drive.", "Araba kullanamaz."],
              ["we / they", "They <b>can't</b> drive.", "Araba kullanamazlar."]
            ]
          },

          {
            type: "note",
            title: "Okunuşa dikkat",
            text: "<b>can</b> cümle içinde kısa ve hafif okunur: <b>I can swim</b> [ay kın suim]. " +
              "<b>can't</b> ise uzun ve vurguludur: <b>I can't swim</b> [ay kant suim]. Bu fark çok önemli, çünkü sondaki <b>t</b> bazen duyulmaz!"
          },

          {
            type: "table",
            title: "Soru ve kısa cevap",
            intro: "Soru sormak için <b>can</b> başa gelir.",
            head: ["Soru", "Evet", "Hayır"],
            rows: [
              ["<b>Can</b> you cook?", "Yes, I <b>can</b>.", "No, I <b>can't</b>."],
              ["<b>Can</b> he dance?", "Yes, he <b>can</b>.", "No, he <b>can't</b>."],
              ["<b>Can</b> she sing?", "Yes, she <b>can</b>.", "No, she <b>can't</b>."],
              ["<b>Can</b> they swim?", "Yes, they <b>can</b>.", "No, they <b>can't</b>."]
            ]
          },

          {
            type: "note",
            title: "Sık yapılan hatalar",
            text: "<s>I can to swim</s> ✗ → <b>I can swim</b> ✓ · " +
              "<s>She cans swim</s> ✗ / <s>She can swims</s> ✗ → <b>She can swim</b> ✓ · " +
              "<s>Do you can cook?</s> ✗ → <b>Can you cook?</b> ✓"
          },

          {
            type: "wordGroups",
            title: "Ne kadar iyi?",
            groups: [
              {
                words: [
                  { en: "I can swim very well.", say: "veri wel", tr: "Çok iyi yüzebilirim." },
                  { en: "I can swim well.", say: "wel", tr: "İyi yüzebilirim." },
                  { en: "I can swim a little.", say: "ı litıl", tr: "Biraz yüzebilirim." },
                  { en: "I can't swim at all.", say: "et ol", tr: "Hiç yüzemem." }
                ]
              }
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog: Cumartesi planı",
            left: "deniz",
            lines: [
              { who: "tom", en: "Deniz, can you play football?", tr: "Deniz, futbol oynayabilir misin?" },
              { who: "deniz", en: "Yes, I can, but not very well.", tr: "Evet, oynayabilirim ama çok iyi değil." },
              { who: "tom", en: "That's OK! Football in the park on Saturday?", tr: "Sorun değil! Cumartesi parkta futbol?" },
              { who: "deniz", en: "Great! Can Marco come too?", tr: "Harika! Marco da gelebilir mi?" },
              { who: "tom", en: "Sure! Can he play?", tr: "Tabii! O oynayabiliyor mu?" },
              { who: "deniz", en: "Yes, he can. He can play very well!", tr: "Evet, oynayabiliyor. Çok iyi oynayabiliyor!" },
              { who: "tom", en: "And after football, can you cook? I can't!", tr: "Futboldan sonra yemek yapabilir misin? Ben yapamam!" },
              { who: "deniz", en: "Ha ha! Yes, I can. I can cook Turkish food!", tr: "Ha ha! Evet, yapabilirim. Türk yemeği yapabilirim!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma",
            items: [
              { q: "She ___ swim.", options: ["can", "cans", "can to"], answer: "can" },
              { q: "I can ___.", options: ["to drive", "drive", "drives"], answer: "drive" },
              { q: "Can you sing? – Yes, I ___.", options: ["can", "sing", "do"], answer: "can" },
              { q: "Can he cook? – No, he ___.", options: ["can't", "not", "doesn't"], answer: "can't" },
              { q: "___ dance?", options: ["Do you can", "Can you", "You can"], answer: "Can you" },
              { q: "Deniz → ___ can cook.", options: ["He", "She", "They"], answer: "She" },
              { q: "Hiç yüzemem.", options: ["I can't swim at all.", "I can swim a little.", "I can't swim very well."], answer: "I can't swim at all." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen kısa cevap ver ve bir cümle ekle.",
            items: [
              { q: "Can you swim?", tr: "Yüzebilir misin?", sample: "Yes, I can. I can swim very well." },
              { q: "Can you drive?", tr: "Araba kullanabilir misin?", sample: "No, I can't." },
              { q: "Can you play the guitar?", tr: "Gitar çalabilir misin?", sample: "Yes, I can, a little." },
              { q: "Can your mum cook?", tr: "Annen yemek yapabilir mi?", sample: "Yes, she can. She can cook very well!" },
              { q: "What can you do very well?", tr: "Neyi çok iyi yapabilirsin?", sample: "I can dance very well." },
              { q: "What can't you do?", tr: "Neyi yapamazsın?", sample: "I can't sing!" }
            ]
          }
        ]
      },

      /* ---------------- 10. Ders: Present continuous ---------------- */
      {
        title: "Present Continuous",
        summary: "Grammar: What are you doing? I'm reading.",
        intro: "<strong>Present continuous</strong>, <strong>şu anda</strong> olan şeyleri anlatır. " +
          "Türkçedeki <b>-iyor</b> eki gibidir: <b>I'm reading.</b> = Okuyorum. " +
          "Yapısı: <strong>am / is / are + fiil-ing</strong>.",
        blocks: [
          {
            type: "objects",
            title: "Şu anda ne yapıyorlar?",
            items: [
              { icon: "eat", bg: "#fef9c3", en: "eating", say: "iting", tr: "yemek yiyor" },
              { icon: "drink", bg: "#ffedd5", en: "drinking tea", say: "drinking ti", tr: "çay içiyor" },
              { icon: "sleep", bg: "#e0e7ff", en: "sleeping", say: "sliping", tr: "uyuyor" },
              { icon: "tv", bg: "#f1f5f9", en: "watching TV", say: "waçing tivi", tr: "televizyon izliyor" },
              { icon: "work", bg: "#e0f2fe", en: "working", say: "wörking", tr: "çalışıyor" },
              { icon: "book", bg: "#fee2e2", en: "reading", say: "riding", tr: "okuyor" },
              { icon: "walk", bg: "#ecfeff", en: "walking", say: "woking", tr: "yürüyor" },
              { icon: "music", bg: "#fce7f3", en: "listening to music", say: "lisıning tu myuzik", tr: "müzik dinliyor" },
              { icon: "phone", bg: "#f1f5f9", en: "talking on the phone", say: "toking on dı foun", tr: "telefonla konuşuyor" }
            ]
          },

          {
            type: "table",
            title: "Olumlu",
            intro: "Kişiye göre <b>am, is</b> ya da <b>are</b> seçilir. Konuşurken kısa hâli kullanılır.",
            head: ["Kişi", "Uzun", "Kısa", "Anlamı"],
            rows: [
              ["I", "I <b>am</b> reading.", "<b>I'm</b> reading.", "Okuyorum."],
              ["you", "You <b>are</b> reading.", "<b>You're</b> reading.", "Okuyorsun."],
              ["he", "He <b>is</b> reading.", "<b>He's</b> reading.", "Okuyor."],
              ["she", "She <b>is</b> reading.", "<b>She's</b> reading.", "Okuyor."],
              ["we", "We <b>are</b> reading.", "<b>We're</b> reading.", "Okuyoruz."],
              ["they", "They <b>are</b> reading.", "<b>They're</b> reading.", "Okuyorlar."]
            ]
          },

          {
            type: "note",
            title: "Kolay hatırla",
            text: "<b>I</b> → <b>am</b> · <b>he, she</b> (bir kişi) → <b>is</b> · <b>you, we, they</b> → <b>are</b>. " +
              "İsimlerle de aynı: <b>Marco is</b> eating. · <b>Tom and Emma are</b> walking."
          },

          {
            type: "table",
            title: "-ing nasıl eklenir?",
            head: ["Kural", "Fiil", "<span lang=\"en\">-ing</span> hâli"],
            rows: [
              ["Çoğu fiile direkt <b>-ing</b>", "read · eat · sleep", "read<b>ing</b> · eat<b>ing</b> · sleep<b>ing</b>"],
              ["Sondaki <b>-e</b> düşer", "dance · write · make", "danc<b>ing</b> · writ<b>ing</b> · mak<b>ing</b>"],
              ["Kısa fiillerde son harf <b>ikilenir</b>", "swim · run · sit", "swim<b>ming</b> · run<b>ning</b> · sit<b>ting</b>"]
            ]
          },

          {
            type: "table",
            title: "Olumsuz",
            intro: "<b>am / is / are</b>'dan sonra <b>not</b> gelir.",
            head: ["Kişi", "Olumsuz", "Anlamı"],
            rows: [
              ["I", "<b>I'm not</b> sleeping.", "Uyumuyorum."],
              ["he / she", "She <b>isn't</b> sleeping.", "Uyumuyor."],
              ["you / we / they", "They <b>aren't</b> sleeping.", "Uyumuyorlar."]
            ]
          },

          {
            type: "table",
            title: "Soru ve kısa cevap",
            intro: "Soru sormak için <b>am / is / are</b> başa gelir.",
            head: ["Soru", "Evet", "Hayır"],
            rows: [
              ["<b>Are</b> you working?", "Yes, I <b>am</b>.", "No, <b>I'm not</b>."],
              ["<b>Is</b> he cooking?", "Yes, he <b>is</b>.", "No, he <b>isn't</b>."],
              ["<b>Is</b> she reading?", "Yes, she <b>is</b>.", "No, she <b>isn't</b>."],
              ["<b>Are</b> they eating?", "Yes, they <b>are</b>.", "No, they <b>aren't</b>."]
            ]
          },

          {
            type: "phrases",
            title: "En önemli soru",
            ask: "tom",
            answer: "deniz",
            items: [
              { label: "Ne yapıyorsun?", q: "What are you doing?", a: "I'm studying English.", tr: "Ne yapıyorsun? – İngilizce çalışıyorum." },
              { label: "O ne yapıyor?", q: "What's Marco doing?", a: "He's listening to music.", tr: "Marco ne yapıyor? – Müzik dinliyor." }
            ]
          },

          {
            type: "note",
            title: "Zaman kelimeleri",
            text: "Bu zamanla sık kullanılan kelimeler: <b>now</b> [nau] (şimdi), <b>right now</b> (tam şu an), <b>at the moment</b> [et dı moumınt] (şu sıralar, şu an). " +
              "Dikkat: Türkçede “Her gün okula gidiyorum” deriz ama İngilizcede her gün yapılan işler için başka bir zaman kullanılır. Onu A2'de öğreneceksin."
          },

          {
            type: "dialogue",
            title: "Diyalog: Telefonda",
            left: "deniz",
            lines: [
              { who: "tom", en: "Hi, Deniz! What are you doing?", tr: "Selam, Deniz! Ne yapıyorsun?" },
              { who: "deniz", en: "Hi, Tom! I'm studying English. And you?", tr: "Selam, Tom! İngilizce çalışıyorum. Ya sen?" },
              { who: "tom", en: "I'm cooking pasta for Marco and Emma.", tr: "Marco ve Emma için makarna yapıyorum." },
              { who: "deniz", en: "You're cooking? But you can't cook!", tr: "Yemek mi yapıyorsun? Ama sen yemek yapamazsın!" },
              { who: "tom", en: "I know! Marco is laughing and Emma is taking photos!", tr: "Biliyorum! Marco gülüyor, Emma da fotoğraf çekiyor!" },
              { who: "deniz", en: "Ha ha! Is the pasta OK?", tr: "Ha ha! Makarna iyi mi?" },
              { who: "tom", en: "No, it isn't! Can you help me?", tr: "Hayır, değil! Bana yardım edebilir misin?" },
              { who: "deniz", en: "OK, I'm coming!", tr: "Tamam, geliyorum!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma",
            items: [
              { q: "She ___ reading.", options: ["am", "is", "are"], answer: "is" },
              { q: "They ___ sleeping.", options: ["is", "am", "are"], answer: "are" },
              { q: "I'm ___ in the sea.", options: ["swiming", "swimming", "swimmming"], answer: "swimming" },
              { q: "dance → ___", options: ["danceing", "dancing", "dancting"], answer: "dancing" },
              { q: "Marco ___ eating. (olumsuz)", options: ["isn't", "aren't", "not"], answer: "isn't" },
              { q: "Are you working? – No, ___.", options: ["I'm not", "I isn't", "I don't"], answer: "I'm not" },
              { q: "What ___ you doing?", options: ["is", "are", "do"], answer: "are" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen cevap ver.",
            items: [
              { q: "What are you doing now?", tr: "Şu anda ne yapıyorsun?", sample: "I'm learning English!" },
              { q: "What is your teacher doing?", tr: "Öğretmenin ne yapıyor?", sample: "She's talking. / He's reading." },
              { q: "Are you sleeping?", tr: "Uyuyor musun?", sample: "No, I'm not!" },
              { q: "What is your family doing now?", tr: "Ailen şu anda ne yapıyor?", sample: "My mum is working and my dad is watching TV." }
            ]
          },

          {
            type: "note",
            title: "Derste birlikte: Pandomim",
            text: "Öğretmen bir hareket yapar (yemek yemek, uyumak, yüzmek…). Öğrenci sorar: <b>Are you eating?</b> " +
              "Öğretmen cevap verir: <b>Yes, I am.</b> ya da <b>No, I'm not.</b> Sonra roller değişir."
          }
        ]
      },

      /* ---------------- 11. Ders: Evim ---------------- */
      {
        title: "Evim",
        summary: "kitchen, bedroom, sofa, fridge… Where's Tom? He's in the kitchen.",
        intro: "Cumartesi akşamı arkadaşlar Deniz'in evinde. Bu derste <strong>odaları</strong> ve <strong>ev eşyalarını</strong> öğreneceksin. " +
          "Present continuous'ı da tekrar edeceğiz: kim, hangi odada, ne yapıyor?",
        blocks: [
          {
            type: "house",
            caption: "Deniz'in evi: Kim nerede, ne yapıyor?"
          },

          {
            type: "wordGroups",
            title: "Odalar",
            groups: [
              {
                words: [
                  { en: "living room", say: "living rum", tr: "oturma odası, salon" },
                  { en: "kitchen", say: "kiçın", tr: "mutfak" },
                  { en: "bedroom", say: "bedrum", tr: "yatak odası" },
                  { en: "bathroom", say: "batrum", tr: "banyo" },
                  { en: "garden", say: "gardın", tr: "bahçe" },
                  { en: "upstairs", say: "apsterz", tr: "üst katta, yukarıda" },
                  { en: "downstairs", say: "daunsterz", tr: "alt katta, aşağıda" }
                ]
              }
            ]
          },

          {
            type: "objects",
            title: "Ev eşyaları",
            items: [
              { icon: "bed", bg: "#ede9fe", en: "bed", say: "bed", tr: "yatak" },
              { icon: "wardrobe", bg: "#ede9fe", en: "wardrobe", say: "wordroub", tr: "gardırop, elbise dolabı" },
              { icon: "lamp", bg: "#ede9fe", en: "lamp", say: "lemp", tr: "lamba" },
              { icon: "sofa", bg: "#dcfce7", en: "sofa", say: "soufa", tr: "kanepe" },
              { icon: "table", bg: "#dcfce7", en: "table", say: "teybıl", tr: "masa" },
              { icon: "chair", bg: "#dcfce7", en: "chair", say: "çeır", tr: "sandalye" },
              { icon: "fridge", bg: "#fef9c3", en: "fridge", say: "fric", tr: "buzdolabı" },
              { icon: "cooker", bg: "#fef9c3", en: "cooker", say: "kukır", tr: "ocak, fırın" },
              { icon: "shower", bg: "#cffafe", en: "shower", say: "şauır", tr: "duş" },
              { icon: "mirror", bg: "#cffafe", en: "mirror", say: "mirır", tr: "ayna" }
            ]
          },

          {
            type: "phrases",
            title: "Kim nerede?",
            ask: "emma",
            answer: "deniz",
            items: [
              { label: "Nerede?", q: "Where's Tom?", a: "He's in the kitchen.", tr: "Tom nerede? – Mutfakta." },
              { label: "Ne yapıyor?", q: "What's he doing?", a: "He's cooking dinner.", tr: "Ne yapıyor? – Akşam yemeği yapıyor." },
              { label: "Nerede?", q: "Where's Marco?", a: "He's in the living room. He's watching TV.", tr: "Marco nerede? – Oturma odasında. Televizyon izliyor." },
              { label: "Oda nerede?", q: "Where's the bathroom?", a: "It's upstairs.", tr: "Banyo nerede? – Yukarıda." }
            ]
          },

          {
            type: "note",
            title: "İpucu: in the …",
            text: "Bir odanın <b>içinde</b> olduğumuzu söylerken <b>in the</b> kullanılır: <b>in the kitchen</b> (mutfakta), <b>in the garden</b> (bahçede). " +
              "İngiltere'de apartman dairesine <b>flat</b>, Amerika'da <b>apartment</b> denir."
          },

          {
            type: "dialogue",
            title: "Diyalog: Marco Deniz'in evinde",
            left: "deniz",
            lines: [
              { who: "deniz", en: "Welcome to my house, Marco!", tr: "Evime hoş geldin, Marco!" },
              { who: "marco", en: "Thanks! Wow, it's nice!", tr: "Teşekkürler! Vay, çok güzel!" },
              { who: "deniz", en: "This is the living room, and this is the kitchen.", tr: "Burası oturma odası, burası da mutfak." },
              { who: "marco", en: "Where's your bedroom?", tr: "Senin yatak odan nerede?" },
              { who: "deniz", en: "It's upstairs, next to the bathroom.", tr: "Yukarıda, banyonun yanında." },
              { who: "marco", en: "Who's that in the kitchen?", tr: "Mutfaktaki kim?" },
              { who: "deniz", en: "That's Tom. He's cooking dinner!", tr: "O Tom. Akşam yemeği yapıyor!" },
              { who: "marco", en: "Tom is cooking? Again? Oh no!", tr: "Tom mu yemek yapıyor? Yine mi? Eyvah!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma",
            items: [
              { q: "yatak odası", options: ["bathroom", "bedroom", "living room"], answer: "bedroom" },
              { q: "buzdolabı", options: ["fridge", "cooker", "wardrobe"], answer: "fridge" },
              { q: "ayna", options: ["lamp", "mirror", "shower"], answer: "mirror" },
              { q: "Where's Tom? – He's ___ the kitchen.", options: ["on", "in", "at"], answer: "in" },
              { q: "Resimde: What's Deniz doing?", options: ["She's reading.", "She's sleeping.", "She's cooking."], answer: "She's reading." },
              { q: "Resimde: Where's Marco?", options: ["In the kitchen.", "In the bathroom.", "In the living room."], answer: "In the living room." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen cevap ver.",
            items: [
              { q: "Where are you now?", tr: "Şu an neredesin?", sample: "I'm in the living room." },
              { q: "What's your favourite room?", tr: "En sevdiğin oda hangisi?", sample: "My bedroom!" },
              { q: "What's in your bedroom?", tr: "Yatak odanda ne var?", sample: "A bed, a wardrobe, a lamp and a mirror." },
              { q: "What is your family doing at home now?", tr: "Ailen şu anda evde ne yapıyor?", sample: "My mum is in the kitchen. She's cooking." }
            ]
          }
        ]
      },

      /* ---------------- 12. Ders: Kafede Sipariş ---------------- */
      {
        title: "Kafede Sipariş",
        summary: "Can I have a latte, please? How much is it?",
        intro: "Deniz okuldan sonra bir kafeye gidiyor. Bu derste kibarca <strong>sipariş vermeyi</strong>, " +
          "<strong>fiyat sormayı</strong> ve <strong>ödeme yapmayı</strong> öğreneceksin. 9. dersteki <b>can</b> burada da işimize yarayacak!",
        blocks: [
          {
            type: "scene",
            left: "deniz",
            right: "sam",
            leftText: "Can I have a latte, please?",
            rightText: "Sure!",
            setting: "cafe",
            caption: "Deniz kafede barista Sam'den kahve istiyor."
          },

          {
            type: "menu",
            title: "Menü",
            groups: [
              {
                title: "Drinks · İçecekler",
                items: [
                  { icon: "latte", bg: "#ccfbf1", en: "latte", tr: "sütlü kahve", price: 3.2 },
                  { icon: "tea", bg: "#fef3c7", en: "tea", tr: "çay (sütlü)", price: 2.5 },
                  { icon: "juice", bg: "#ffedd5", en: "orange juice", tr: "portakal suyu", price: 2.8 },
                  { icon: "bottle", bg: "#e0f2fe", en: "water", tr: "su", price: 1.5 }
                ]
              },
              {
                title: "Food · Yiyecekler",
                items: [
                  { icon: "sandwich", bg: "#dcfce7", en: "sandwich", tr: "sandviç", price: 4.95 },
                  { icon: "soup", bg: "#fee2e2", en: "soup", tr: "çorba", price: 4.5 },
                  { icon: "cake", bg: "#fce7f3", en: "chocolate cake", tr: "çikolatalı pasta", price: 3.75 },
                  { icon: "cookie", bg: "#fef9c3", en: "cookie", tr: "kurabiye", price: 1.8 }
                ]
              }
            ]
          },

          {
            type: "note",
            title: "Fiyat okumak",
            text: "İngiltere'nin parası <b>pound</b> [paund] (£) ve <b>pence</b> [pens] (p). " +
              "<b>£3.20</b> → <b>three pounds twenty</b> ya da kısaca <b>three twenty</b>. <b>£1</b> → <b>one pound</b>."
          },

          {
            type: "phrases",
            title: "Sipariş vermek",
            ask: "sam",
            answer: "deniz",
            items: [
              { label: "Barista sorar", q: "Hi! What can I get you?", a: "Can I have a latte, please?", tr: "Merhaba! Ne alırsınız? – Bir latte alabilir miyim, lütfen?" },
              { label: "Boy", q: "Small, medium or large?", a: "Medium, please.", tr: "Küçük, orta mı, büyük mü? – Orta, lütfen." },
              { label: "Başka?", q: "Anything else?", a: "No, that's all, thanks.", tr: "Başka bir şey? – Hayır, bu kadar, teşekkürler." },
              { label: "Burada mı?", q: "Eat in or take away?", a: "Take away, please.", tr: "Burada mı, paket mi? – Paket, lütfen." },
              { label: "Fiyat", q: "That's three pounds twenty.", a: "Can I pay by card?", tr: "3,20 sterlin. – Kartla ödeyebilir miyim?" },
              { label: "Buyurun", q: "Here you are. Enjoy!", a: "Thank you!", tr: "Buyurun. Afiyet olsun! – Teşekkürler!" }
            ]
          },

          {
            type: "note",
            title: "Kibar olmak çok önemli",
            text: "Türkçede “Bir çay istiyorum” demek normaldir, ama İngilizcede <b>I want a tea</b> kaba duyulur. " +
              "Bunun yerine <b>Can I have…?</b> de ve sonuna mutlaka <b>please</b> ekle: <b>Can I have a tea, please?</b> " +
              "Fiyat sormak için: <b>How much is it?</b> (Ne kadar?)"
          },

          {
            type: "dialogue",
            title: "Diyalog: Kafede",
            left: "deniz",
            lines: [
              { who: "sam", en: "Hi! What can I get you?", tr: "Merhaba! Ne alırsınız?" },
              { who: "deniz", en: "Hi! Can I have a latte, please?", tr: "Merhaba! Bir latte alabilir miyim, lütfen?" },
              { who: "sam", en: "Sure. Small, medium or large?", tr: "Tabii. Küçük, orta mı, büyük mü?" },
              { who: "deniz", en: "Medium, please.", tr: "Orta, lütfen." },
              { who: "sam", en: "Anything else?", tr: "Başka bir şey?" },
              { who: "deniz", en: "Yes, a chocolate cake, please. How much is it?", tr: "Evet, bir çikolatalı pasta, lütfen. Ne kadar?" },
              { who: "sam", en: "That's six pounds ninety-five. Eat in or take away?", tr: "6,95 sterlin. Burada mı, paket mi?" },
              { who: "deniz", en: "Eat in. Can I pay by card?", tr: "Burada. Kartla ödeyebilir miyim?" },
              { who: "sam", en: "Of course. Here you are. Enjoy!", tr: "Tabii ki. Buyurun. Afiyet olsun!" },
              { who: "deniz", en: "Thank you!", tr: "Teşekkürler!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma",
            items: [
              { q: "Hangisi kibar?", options: ["I want a coffee.", "Can I have a coffee, please?", "Give me coffee."], answer: "Can I have a coffee, please?" },
              { q: "Can I ___ a tea, please?", options: ["have", "want", "eat"], answer: "have" },
              { q: "£2.50", options: ["two pounds fifty", "two fifty pounds", "fifty two pounds"], answer: "two pounds fifty" },
              { q: "Burada mı, paket mi?", options: ["Eat in or take away?", "Small or large?", "Anything else?"], answer: "Eat in or take away?" },
              { q: "Anything else?", options: ["No, that's all, thanks.", "Yes, I am.", "I'm fine."], answer: "No, that's all, thanks." },
              { q: "Ne kadar?", options: ["How much is it?", "How old is it?", "What time is it?"], answer: "How much is it?" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım: Rol yapma",
            intro: "Öğretmenin barista, sen müşterisin. Menüye bakarak sipariş ver.",
            items: [
              { q: "Hi! What can I get you?", tr: "Merhaba! Ne alırsınız?", sample: "Can I have an orange juice, please?" },
              { q: "Small, medium or large?", tr: "Küçük, orta mı, büyük mü?", sample: "Large, please." },
              { q: "Anything else?", tr: "Başka bir şey?", sample: "Yes, a sandwich, please." },
              { q: "Eat in or take away?", tr: "Burada mı, paket mi?", sample: "Eat in, please." },
              { q: "That's seven pounds seventy-five.", tr: "7,75 sterlin.", sample: "Can I pay by card?" }
            ]
          }
        ]
      },

      /* ---------------- 13. Ders: Şehirde Yol Tarifi ---------------- */
      {
        title: "Şehirde Yol Tarifi",
        summary: "Excuse me, where's the museum? Go straight on, turn left…",
        intro: "Bu derste şehirdeki <strong>yerleri</strong>, <strong>yol sormayı</strong> ve <strong>yol tarif etmeyi</strong> öğreneceksin. " +
          "Haritada kırmızı nokta <b>senin olduğun yer</b>: High Street'in başındasın ve doğuya (sağa) doğru yürüyorsun.",
        blocks: [
          {
            type: "cityMap",
            caption: "Kırmızı nokta: You are here. (Buradasın.)"
          },

          {
            type: "wordGroups",
            title: "Şehirdeki yerler",
            groups: [
              {
                words: [
                  { en: "station", say: "steyşın", tr: "tren istasyonu" },
                  { en: "bank", say: "benk", tr: "banka" },
                  { en: "library", say: "laybrıri", tr: "kütüphane" },
                  { en: "museum", say: "myuziım", tr: "müze" },
                  { en: "supermarket", say: "supırmarkıt", tr: "süpermarket" },
                  { en: "park", say: "park", tr: "park" },
                  { en: "hospital", say: "hospitıl", tr: "hastane" },
                  { en: "café", say: "kefey", tr: "kafe" },
                  { en: "street", say: "strit", tr: "cadde, sokak" },
                  { en: "road", say: "roud", tr: "yol, cadde" }
                ]
              }
            ]
          },

          {
            type: "objects",
            title: "Yol tarifi",
            items: [
              { icon: "dir-straight", bg: "#f0fdf4", en: "Go straight on.", say: "gou streyt on", tr: "Düz git." },
              { icon: "dir-left", bg: "#eff6ff", en: "Turn left.", say: "törn left", tr: "Sola dön." },
              { icon: "dir-right", bg: "#eff6ff", en: "Turn right.", say: "törn rayt", tr: "Sağa dön." },
              { icon: "dir-past", bg: "#f0fdf4", en: "Go past the bank.", say: "gou past dı benk", tr: "Bankayı geç." },
              { icon: "dir-onLeft", bg: "#fff7ed", en: "It's on the left.", say: "its on dı left", tr: "Solda." },
              { icon: "dir-onRight", bg: "#fff7ed", en: "It's on the right.", say: "its on dı rayt", tr: "Sağda." },
              { icon: "dir-nextTo", bg: "#fff7ed", en: "next to", say: "nekst tu", tr: "…-ın yanında" },
              { icon: "dir-opposite", bg: "#fff7ed", en: "opposite", say: "opızit", tr: "…-ın karşısında" }
            ]
          },

          {
            type: "phrases",
            title: "Yol sormak",
            ask: "deniz",
            answer: "mrbrown",
            items: [
              { label: "Yardım istemek", q: "Excuse me, can you help me?", a: "Of course!", tr: "Affedersiniz, bana yardım edebilir misiniz? – Tabii ki!" },
              { label: "Nerede?", q: "Where's the museum?", a: "Go straight on. It's on the left, opposite the park.", tr: "Müze nerede? – Düz gidin. Solda, parkın karşısında." },
              { label: "Uzak mı?", q: "Is it far?", a: "No, it's five minutes.", tr: "Uzak mı? – Hayır, beş dakika." },
              { label: "Teşekkür", q: "Thank you very much!", a: "You're welcome.", tr: "Çok teşekkür ederim! – Rica ederim." }
            ]
          },

          {
            type: "table",
            title: "Haritaya bak: Nerede?",
            intro: "Kırmızı noktadan doğuya doğru yürüdüğünü düşün.",
            head: ["Soru", "Tarif"],
            wrap: true,
            rows: [
              ["Where's the <b>café</b>?", "Go straight on. It's <b>on the right</b>, <b>next to</b> the supermarket."],
              ["Where's the <b>bank</b>?", "Go straight on. It's <b>on the left</b>, <b>opposite</b> the café."],
              ["Where's the <b>station</b>?", "Go straight on. <b>Go past</b> the museum. It's <b>on the left</b>."],
              ["Where's the <b>hospital</b>?", "Go straight on. <b>Turn right</b> into Station Road. It's <b>on the left</b>."]
            ]
          },

          {
            type: "note",
            title: "Kibar ol",
            text: "Yabancı birine soru sormadan önce mutlaka <b>Excuse me</b> [ikskyuz mi] (Affedersiniz) de. " +
              "Teşekkür edilince cevap: <b>You're welcome.</b> (Rica ederim.) Anlamadıysan: <b>Sorry, can you say that again?</b> (Pardon, tekrar söyler misiniz?)"
          },

          {
            type: "dialogue",
            title: "Diyalog: Müze nerede?",
            left: "deniz",
            lines: [
              { who: "deniz", en: "Excuse me, Mr Brown. Can you help me?", tr: "Affedersiniz, Brown Bey. Bana yardım edebilir misiniz?" },
              { who: "mrbrown", en: "Of course, Deniz.", tr: "Tabii ki, Deniz." },
              { who: "deniz", en: "Where's the museum?", tr: "Müze nerede?" },
              { who: "mrbrown", en: "Go straight on, past the bank. It's on the left, opposite the park.", tr: "Düz git, bankayı geç. Solda, parkın karşısında." },
              { who: "deniz", en: "Sorry, can you say that again?", tr: "Pardon, tekrar söyler misiniz?" },
              { who: "mrbrown", en: "Straight on. It's on the left, opposite the park.", tr: "Düz. Solda, parkın karşısında." },
              { who: "deniz", en: "Is it far?", tr: "Uzak mı?" },
              { who: "mrbrown", en: "No, it's five minutes.", tr: "Hayır, beş dakika." },
              { who: "deniz", en: "Thank you very much!", tr: "Çok teşekkür ederim!" },
              { who: "mrbrown", en: "You're welcome. Enjoy the museum!", tr: "Rica ederim. Müzenin tadını çıkar!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Haritaya bak",
            intro: "Kırmızı noktadasın. Tarifi oku ve nereye vardığını bul.",
            items: [
              { q: "Go straight on. It's on the right, next to the supermarket.", options: ["the café", "the bank", "the park"], answer: "the café" },
              { q: "Go straight on. It's on the left, opposite the park.", options: ["the library", "the museum", "the station"], answer: "the museum" },
              { q: "Go straight on. Turn right into Station Road. It's on the left.", options: ["the hospital", "the park", "the station"], answer: "the hospital" },
              { q: "Sola dön.", options: ["Turn left.", "Turn right.", "Go straight on."], answer: "Turn left." },
              { q: "Thank you! – ___", options: ["You're welcome.", "Excuse me.", "I'm fine."], answer: "You're welcome." },
              { q: "karşısında", options: ["next to", "opposite", "on the left"], answer: "opposite" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım: Rol yapma",
            intro: "Öğretmenin turist, sen tarif veriyorsun. Haritaya bak.",
            items: [
              { q: "Excuse me, where's the bank?", tr: "Affedersiniz, banka nerede?", sample: "Go straight on. It's on the left, next to the library." },
              { q: "Where's the library?", tr: "Kütüphane nerede?", sample: "It's on the left. It's next to the bank." },
              { q: "Where's the park?", tr: "Park nerede?", sample: "Go straight on, past the café. It's on the right, opposite the museum." },
              { q: "Where's the supermarket in your town?", tr: "Senin şehrinde süpermarket nerede?", sample: "It's next to my house!" }
            ]
          }
        ]
      },

      /* ---------------- 14. Ders: Hava ve Kıyafetler ---------------- */
      {
        title: "Hava ve Kıyafetler",
        summary: "It's raining. I'm wearing a coat. What's the weather like?",
        intro: "İngilizler hava durumunu konuşmayı çok sever! Bu derste <strong>havayı</strong> anlatmayı ve " +
          "<strong>kıyafetleri</strong> öğreneceksin. Present continuous burada da çok işimize yarayacak: <b>It's raining. I'm wearing a coat.</b>",
        blocks: [
          {
            type: "objects",
            title: "Hava nasıl?",
            items: [
              { icon: "w-sunny", bg: "#fef9c3", en: "It's sunny.", say: "its sani", tr: "Güneşli." },
              { icon: "w-cloudy", bg: "#f1f5f9", en: "It's cloudy.", say: "its klaudi", tr: "Bulutlu." },
              { icon: "w-rain", bg: "#e0f2fe", en: "It's raining.", say: "its reyning", tr: "Yağmur yağıyor." },
              { icon: "w-snow", bg: "#dbeafe", en: "It's snowing.", say: "its snouing", tr: "Kar yağıyor." },
              { icon: "w-windy", bg: "#ecfeff", en: "It's windy.", say: "its windi", tr: "Rüzgârlı." },
              { icon: "w-hot", bg: "#fee2e2", en: "It's hot.", say: "its hat", tr: "Hava sıcak." },
              { icon: "w-cold", bg: "#e0e7ff", en: "It's cold.", say: "its kould", tr: "Hava soğuk." }
            ]
          },

          {
            type: "note",
            title: "Dikkat",
            text: "<b>raining</b> ve <b>snowing</b> şu anda olan bir şeydir; bu yüzden present continuous ile söylenir: <b>It's raining.</b> (Yağmur yağıyor.) " +
              "Hava için cümle hep <b>It's</b> ile başlar: <b>It's cold.</b> (<s>Weather is cold</s> ✗). Sıcaklık: <b>It's 20 degrees.</b> [digriz] (20 derece.)"
          },

          {
            type: "objects",
            title: "Kıyafetler",
            items: [
              { icon: "coat", bg: "#fef3c7", en: "coat", say: "kout", tr: "palto, mont" },
              { icon: "jumper", bg: "#fee2e2", en: "jumper", say: "campır", tr: "kazak" },
              { icon: "tshirt", bg: "#dcfce7", en: "T-shirt", say: "tişört", tr: "tişört" },
              { icon: "dress", bg: "#fce7f3", en: "dress", say: "dres", tr: "elbise" },
              { icon: "skirt", bg: "#ede9fe", en: "skirt", say: "skört", tr: "etek" },
              { icon: "trousers", bg: "#f1f5f9", en: "trousers", say: "trauzırz", tr: "pantolon" },
              { icon: "jeans", bg: "#dbeafe", en: "jeans", say: "cinz", tr: "kot pantolon" },
              { icon: "shorts", bg: "#ffedd5", en: "shorts", say: "şorts", tr: "şort" },
              { icon: "shoes", bg: "#f1f5f9", en: "shoes", say: "şuz", tr: "ayakkabı" },
              { icon: "boots", bg: "#fef3c7", en: "boots", say: "buts", tr: "bot, çizme" },
              { icon: "hat", bg: "#e0e7ff", en: "hat", say: "het", tr: "şapka, bere" },
              { icon: "scarf", bg: "#dcfce7", en: "scarf", say: "skarf", tr: "atkı" }
            ]
          },

          {
            type: "note",
            title: "Türkçeden farklı",
            text: "<b>trousers, jeans, shorts</b> ve <b>shoes, boots</b> İngilizcede her zaman çoğuldur (iki bacak, iki ayak!): " +
              "<b>I'm wearing jeans.</b> (<s>a jeans</s> ✗). Amerika'da kazağa <b>sweater</b>, pantolona <b>pants</b> denir."
          },

          {
            type: "phrases",
            title: "Kalıplar",
            ask: "mum",
            answer: "deniz",
            items: [
              { label: "Hava", q: "What's the weather like?", a: "It's cold and it's raining.", tr: "Hava nasıl? – Soğuk ve yağmur yağıyor." },
              { label: "Kıyafet", q: "What are you wearing?", a: "I'm wearing a coat and boots.", tr: "Ne giyiyorsun? – Palto ve bot giyiyorum." },
              { label: "Tavsiye", q: "It's cold! Wear a scarf!", a: "OK, Mum!", tr: "Hava soğuk! Atkı tak! – Tamam, anne!" },
              { label: "Tavsiye", q: "It's raining. Take an umbrella!", a: "Good idea!", tr: "Yağmur yağıyor. Şemsiye al! – İyi fikir!" }
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog: Annemle görüntülü konuşma",
            left: "deniz",
            lines: [
              { who: "mum", en: "Hi, Deniz! How's London?", tr: "Selam, Deniz! Londra nasıl?" },
              { who: "deniz", en: "Hi, Mum! It's great, but it's raining again!", tr: "Selam, anne! Harika, ama yine yağmur yağıyor!" },
              { who: "mum", en: "Again? Is it cold?", tr: "Yine mi? Hava soğuk mu?" },
              { who: "deniz", en: "Yes, it's eight degrees. I'm wearing a jumper and a scarf.", tr: "Evet, sekiz derece. Kazak giyiyorum, atkı da taktım." },
              { who: "mum", en: "Good girl! Here in Izmir it's sunny and hot.", tr: "Aferin kızıma! Burada İzmir'de hava güneşli ve sıcak." },
              { who: "deniz", en: "What are you wearing?", tr: "Sen ne giyiyorsun?" },
              { who: "mum", en: "A T-shirt and shorts! It's twenty-six degrees.", tr: "Tişört ve şort! Yirmi altı derece." },
              { who: "deniz", en: "Lucky you!", tr: "Ne şanslısın!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma",
            items: [
              { q: "Yağmur yağıyor.", options: ["It's raining.", "It's rain.", "It raining."], answer: "It's raining." },
              { q: "bulutlu", options: ["sunny", "cloudy", "windy"], answer: "cloudy" },
              { q: "It's very cold. Wear your ___!", options: ["shorts", "T-shirt", "coat"], answer: "coat" },
              { q: "I'm ___ a jumper.", options: ["wear", "wearing", "wears"], answer: "wearing" },
              { q: "kot pantolon", options: ["a jeans", "jeans"], answer: "jeans" },
              { q: "What's the weather like?", options: ["It's sunny.", "I'm fine.", "It's a coat."], answer: "It's sunny." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen cevap ver.",
            items: [
              { q: "What's the weather like today?", tr: "Bugün hava nasıl?", sample: "It's cloudy and windy." },
              { q: "What are you wearing now?", tr: "Şu anda ne giyiyorsun?", sample: "I'm wearing jeans and a blue jumper." },
              { q: "What's your favourite weather?", tr: "En sevdiğin hava hangisi?", sample: "Sunny and hot!" },
              { q: "It's snowing. What can you wear?", tr: "Kar yağıyor. Ne giyebilirsin?", sample: "I can wear a coat, a hat, a scarf and boots." }
            ]
          }
        ]
      },

      /* ---------------- 15. Ders: Genel Tekrar ---------------- */
      {
        title: "Genel Tekrar",
        summary: "A1'in bütün konuları: kelimeler, kalıplar, can / can't ve present continuous",
        intro: "Tebrikler, A1'in son dersindesin! Deniz Londra'da bir ayını doldurdu. " +
          "Bu derste bütün konuları <strong>tekrar ediyoruz</strong>: önce özet, sonra okuma, testler ve konuşma.",
        blocks: [
          {
            type: "lessonSummary",
            title: "A1'de neler öğrendin?",
            level: "a1",
            upTo: 14
          },

          {
            type: "table",
            title: "İki dilbilgisi konusu",
            head: ["", "<span lang=\"en\">can / can't</span>", "<span lang=\"en\">Present continuous</span>"],
            rows: [
              ["Ne zaman?", "Yetenek, rica, izin", "Şu anda olan şeyler"],
              ["Olumlu", "She <b>can</b> swim.", "She<b>'s</b> swimm<b>ing</b>."],
              ["Olumsuz", "She <b>can't</b> swim.", "She <b>isn't</b> swimm<b>ing</b>."],
              ["Soru", "<b>Can</b> she swim?", "<b>Is</b> she swimm<b>ing</b>?"],
              ["Kısa cevap", "Yes, she <b>can</b>. / No, she <b>can't</b>.", "Yes, she <b>is</b>. / No, she <b>isn't</b>."],
              ["Rica", "<b>Can I have</b> a tea, please?", "—"]
            ]
          },

          {
            type: "reading",
            title: "Okuma: Deniz'in blogu",
            intro: "Deniz, Londra'daki ilk ayını blogunda anlatıyor.",
            paragraphs: [
              { en: "<b>Hello from London!</b>", tr: "Londra'dan merhaba!" },
              {
                en: "My name is Deniz. I'm twenty-three and I'm from Izmir, Turkey. I'm in London for my English course. My class is at nine o'clock, Monday to Friday.",
                tr: "Benim adım Deniz. Yirmi üç yaşındayım ve Türkiye'den, İzmir'denim. İngilizce kursum için Londra'dayım. Dersim pazartesiden cumaya saat dokuzda."
              },
              {
                en: "My friends here are Tom, Emma and Marco. Marco is Italian. He can speak four languages! Tom can play football very well, but he can't cook. Ha ha!",
                tr: "Buradaki arkadaşlarım Tom, Emma ve Marco. Marco İtalyan. Dört dil konuşabiliyor! Tom çok iyi futbol oynayabiliyor ama yemek yapamıyor. Ha ha!"
              },
              {
                en: "Today is Saturday and it's sunny. It's eighteen degrees! I'm sitting in the park, opposite the museum. I'm wearing a T-shirt and jeans. Tom and Marco are playing football and Emma is reading a book.",
                tr: "Bugün cumartesi ve hava güneşli. On sekiz derece! Parkta, müzenin karşısında oturuyorum. Tişört ve kot pantolon giyiyorum. Tom ve Marco futbol oynuyor, Emma da kitap okuyor."
              },
              {
                en: "My mum and dad are in Izmir. I can't see them every day, but we can talk on the phone. I love London! See you soon!",
                tr: "Annem ve babam İzmir'de. Onları her gün göremiyorum ama telefonda konuşabiliyoruz. Londra'yı çok seviyorum! Yakında görüşürüz!"
              }
            ]
          },

          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Where is Deniz from?", options: ["London", "Izmir", "Italy"], answer: "Izmir" },
              { q: "What time is her class?", options: ["At nine o'clock.", "At ten thirty.", "At eight oh five."], answer: "At nine o'clock." },
              { q: "Can Tom cook?", options: ["Yes, he can.", "No, he can't."], answer: "No, he can't." },
              { q: "What's the weather like today?", options: ["It's raining.", "It's sunny.", "It's snowing."], answer: "It's sunny." },
              { q: "What is Emma doing?", options: ["She's playing football.", "She's reading a book.", "She's cooking."], answer: "She's reading a book." }
            ]
          },

          {
            type: "mcq",
            title: "Test 1: Kelimeler ve kalıplar",
            items: [
              { q: "Akşam 8'de bir restorana giriyorsun.", options: ["Good night!", "Good evening!", "Goodbye!"], answer: "Good evening!" },
              { q: "Nice to meet you.", options: ["Nice to meet you too.", "I'm fine.", "See you!"], answer: "Nice to meet you too." },
              { q: "40", options: ["fourteen", "forty", "fourty"], answer: "forty" },
              { q: "I'm from Spain. I'm ___.", options: ["Spain", "Spanish", "Spainish"], answer: "Spanish" },
              { q: "Babamın erkek kardeşi: my ___", options: ["cousin", "uncle", "aunt"], answer: "uncle" },
              { q: "___ umbrella", options: ["a", "an"], answer: "an" },
              { q: "See you ___ Monday!", options: ["in", "on", "at"], answer: "on" },
              { q: "14.15", options: ["It's two fifteen.", "It's fourteen fifteen o'clock.", "It's fifteen two."], answer: "It's two fifteen." }
            ]
          },

          {
            type: "mcq",
            title: "Test 2: can / can't",
            items: [
              { q: "He ___ swim very well.", options: ["can", "cans", "can to"], answer: "can" },
              { q: "Can you drive? – No, I ___.", options: ["can't", "don't", "not"], answer: "can't" },
              { q: "Kafede kibar sipariş:", options: ["I want a latte.", "Can I have a latte, please?", "Give me a latte."], answer: "Can I have a latte, please?" },
              { q: "Excuse me, ___ you help me?", options: ["do", "are", "can"], answer: "can" }
            ]
          },

          {
            type: "mcq",
            title: "Test 3: Present continuous",
            items: [
              { q: "Look! It ___ snowing!", options: ["is", "are", "am"], answer: "is" },
              { q: "We ___ watching TV.", options: ["is", "are", "am"], answer: "are" },
              { q: "run → ___", options: ["runing", "running", "runnning"], answer: "running" },
              { q: "What are you doing? – I ___ cooking.", options: ["am", "is", "are"], answer: "am" },
              { q: "Is Marco sleeping? – No, he ___.", options: ["isn't", "aren't", "can't"], answer: "isn't" },
              { q: "Where's Tom? – He's ___ the kitchen.", options: ["on", "in", "at"], answer: "in" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım: Kendini tanıt",
            intro: "Bu soruların hepsine cevap vererek kendini İngilizce tanıt. Sonra öğretmenine aynı soruları sor!",
            items: [
              { q: "What's your name? How do you spell it?", tr: "Adın ne? Nasıl yazılıyor?", sample: "My name is Elif. E-L-I-F." },
              { q: "How old are you? Where are you from?", tr: "Kaç yaşındasın? Nerelisin?", sample: "I'm thirty. I'm from Ankara, Turkey." },
              { q: "Do you have brothers or sisters?", tr: "Kardeşin var mı?", sample: "Yes, I have one sister." },
              { q: "What can you do? What can't you do?", tr: "Neler yapabilirsin? Neleri yapamazsın?", sample: "I can cook and swim. I can't drive." },
              { q: "What's the weather like today? What are you wearing?", tr: "Bugün hava nasıl? Ne giyiyorsun?", sample: "It's cloudy. I'm wearing a jumper and jeans." },
              { q: "What is your family doing now?", tr: "Ailen şu anda ne yapıyor?", sample: "My mum is working and my brother is sleeping." }
            ]
          },

          {
            type: "note",
            title: "Tebrikler! A1 tamamlandı",
            text: "Artık İngilizce selamlaşabiliyor, kendini ve aileni tanıtabiliyor, saat ve tarih söyleyebiliyor, kafede sipariş verip yol sorabiliyorsun. " +
              "<b>can</b> ve <b>present continuous</b>'ı da biliyorsun. Sırada A2 var!"
          }
        ]
      }

    ]
  };
})();
