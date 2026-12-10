/* A2 – Temel seviye dersleri
   Her ders: 10 yeni kelime, 5 deyim, dilbilgisi, diyalog, alıştırmalar ve cevaplı sorular.
   Kural: İngilizce metin "en", Türkçe çevirisi "tr" alanında. "say": okunuş ipucu. */
window.COURSE = window.COURSE || {};

(function () {
  window.COURSE.a2 = {
    lessons: [

      /* ---------------- 1. Ders: to be (am / is / are) ---------------- */
      {
        title: "Bugün Nasılsın? – to be",
        summary: "Grammar: am / is / are · I'm tired. Are you hungry? She isn't shy.",
        intro: "A1'de <b>I'm Deniz</b>, <b>Where are you from?</b>, <b>It's sunny</b> gibi cümleleri ezberledin. " +
          "Şimdi bu cümlelerin <strong>sırrını</strong> çözüyoruz: hepsinde <strong>to be</strong> fiili var! " +
          "Bugün pazartesi sabahı; sınıfta herkesin keyfi farklı…",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi bir <b>durumu</b> ya da <b>kişiliği</b> anlatır; bu yüzden <b>to be</b> ile çok kullanılır.",
            items: [
              { kind: "sıfat", en: "happy", say: "hepi", tr: "mutlu", ex: "I'm happy today.", exTr: "Bugün mutluyum." },
              { kind: "sıfat", en: "sad", say: "sed", tr: "üzgün", ex: "Why are you sad?", exTr: "Neden üzgünsün?" },
              { kind: "sıfat", en: "tired", say: "tayırd", tr: "yorgun", ex: "Deniz is very tired.", exTr: "Deniz çok yorgun." },
              { kind: "sıfat", en: "hungry", say: "hangri", tr: "aç", ex: "Are you hungry?", exTr: "Aç mısın?" },
              { kind: "sıfat", en: "thirsty", say: "törsti", tr: "susamış", ex: "I'm thirsty. Can I have some water?", exTr: "Susadım. Biraz su alabilir miyim?" },
              { kind: "sıfat", en: "angry", say: "engri", tr: "kızgın", ex: "The teacher isn't angry.", exTr: "Öğretmen kızgın değil." },
              { kind: "sıfat", en: "bored", say: "bord", tr: "sıkılmış", ex: "We're bored. Let's go out!", exTr: "Sıkıldık. Hadi dışarı çıkalım!" },
              { kind: "sıfat", en: "busy", say: "bizi", tr: "meşgul, yoğun", ex: "Sorry, I'm busy now.", exTr: "Üzgünüm, şu an meşgulüm." },
              { kind: "sıfat", en: "friendly", say: "frendli", tr: "cana yakın, güler yüzlü", ex: "Our neighbours are very friendly.", exTr: "Komşularımız çok cana yakın." },
              { kind: "sıfat", en: "shy", say: "şay", tr: "utangaç", ex: "Marco isn't shy at all!", exTr: "Marco hiç utangaç değil!" }
            ]
          },

          {
            type: "note",
            title: "Sırrı çözelim: Türkçede ek, İngilizcede kelime",
            text: "Türkçede “Ben yorgun<b>um</b>”, “O aç<b>tır</b>” derken durumu bir <b>ekle</b> söyleriz. " +
              "İngilizcede ek yoktur; onun yerine ayrı bir kelime gelir: <b>am, is, are</b>. Bu üç kelimenin ailesinin adı <b>to be</b>'dir. " +
              "<br>Ben yorgun<b>um</b> → I <b>am</b> tired. · O aç<b>tır</b> → She <b>is</b> hungry. · Biz meşgul<b>üz</b> → We <b>are</b> busy."
          },

          {
            type: "table",
            title: "Olumlu: <span lang=\"en\">am / is / are</span>",
            intro: "Konuşurken hep <b>kısa hâl</b> kullanılır. Uzun hâl daha çok yazıda görülür.",
            head: ["Kişi", "Uzun", "Kısa", "Anlamı"],
            rows: [
              ["I", "I <b>am</b> happy.", "<b>I'm</b> happy.", "Mutluyum."],
              ["you", "You <b>are</b> happy.", "<b>You're</b> happy.", "Mutlusun. / Mutlusunuz."],
              ["he", "He <b>is</b> happy.", "<b>He's</b> happy.", "(O) mutlu."],
              ["she", "She <b>is</b> happy.", "<b>She's</b> happy.", "(O) mutlu."],
              ["it", "It <b>is</b> happy.", "<b>It's</b> happy.", "(O) mutlu. – hayvan"],
              ["we", "We <b>are</b> happy.", "<b>We're</b> happy.", "Mutluyuz."],
              ["they", "They <b>are</b> happy.", "<b>They're</b> happy.", "Mutlular."]
            ]
          },

          {
            type: "note",
            title: "Yeni zamir: <span lang=\"en\">it</span>",
            text: "<b>it</b> [it] insanlar dışındaki her şey içindir: eşyalar, hayvanlar, hava, saat. " +
              "<b>The café is closed.</b> → <b>It's</b> closed. · <b>The dog is hungry.</b> → <b>It's</b> hungry. " +
              "A1'deki <b>It's sunny</b> ve <b>It's ten thirty</b> cümlelerini hatırladın mı? İşte o <b>it</b>!"
          },

          {
            type: "table",
            title: "Olumsuz: not",
            intro: "<b>am / is / are</b>'dan hemen sonra <b>not</b> gelir. Kısa hâli: <b>isn't</b>, <b>aren't</b>.",
            head: ["Kişi", "Olumsuz", "Anlamı"],
            rows: [
              ["I", "<b>I'm not</b> hungry.", "Aç değilim."],
              ["you / we / they", "They <b>aren't</b> hungry.", "Aç değiller."],
              ["he / she / it", "He <b>isn't</b> hungry.", "Aç değil."]
            ]
          },

          {
            type: "note",
            title: "Tuzak!",
            text: "<s>I amn't</s> diye bir kelime yoktur. Sadece <b>I'm not</b> denir. " +
              "Ayrıca İngilizcede bir cümle fiilsiz olamaz: <s>I tired.</s> ✗ → <b>I'm tired.</b> ✓ · <s>She hungry.</s> ✗ → <b>She's hungry.</b> ✓"
          },

          {
            type: "table",
            title: "Soru ve kısa cevap",
            intro: "Soru sormak için <b>am / is / are</b> öne geçer, yani kişiyle yer değiştirir. Tıpkı <b>can</b> gibi!",
            head: ["Cümle", "Soru", "Evet", "Hayır"],
            rows: [
              ["You are tired.", "<b>Are</b> you tired?", "Yes, I <b>am</b>.", "No, <b>I'm not</b>."],
              ["She is busy.", "<b>Is</b> she busy?", "Yes, she <b>is</b>.", "No, she <b>isn't</b>."],
              ["It is cold.", "<b>Is</b> it cold?", "Yes, it <b>is</b>.", "No, it <b>isn't</b>."],
              ["They are friendly.", "<b>Are</b> they friendly?", "Yes, they <b>are</b>.", "No, they <b>aren't</b>."]
            ]
          },

          {
            type: "note",
            title: "Kısa cevapta kısaltma yok",
            text: "Evet cevabında kısaltma kullanılmaz: <s>Yes, I'm.</s> ✗ → <b>Yes, I am.</b> ✓ · <s>Yes, she's.</s> ✗ → <b>Yes, she is.</b> ✓"
          },

          {
            type: "table",
            title: "Soru kelimeleriyle",
            intro: "A1'de ezberlediğin soruların hepsi aslında bu yapı: <b>soru kelimesi + am / is / are + kişi</b>.",
            head: ["Soru", "Cevap", "Anlamı"],
            rows: [
              ["How <b>are</b> you?", "I'm fine, thanks.", "Nasılsın? – İyiyim."],
              ["Where <b>are</b> you from?", "I'm from Turkey.", "Nerelisin? – Türkiye'denim."],
              ["How old <b>is</b> your brother?", "He's nineteen.", "Kardeşin kaç yaşında? – On dokuz."],
              ["Who <b>is</b> that?", "That's my teacher.", "Şu kim? – O benim öğretmenim."],
              ["Why <b>are</b> you sad?", "Because it's Monday!", "Neden üzgünsün? – Çünkü pazartesi!"]
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog: Pazartesi sabahı",
            left: "deniz",
            lines: [
              { who: "marco", en: "Good morning, Deniz! How are you?", tr: "Günaydın, Deniz! Nasılsın?" },
              { who: "deniz", en: "Oh, I'm so tired. It's Monday! And you?", tr: "Of, çok yorgunum. Pazartesi! Ya sen?" },
              { who: "marco", en: "I'm not tired, but I'm really hungry. Is the café open?", tr: "Yorgun değilim ama çok açım. Kafe açık mı?" },
              { who: "deniz", en: "No, it isn't. It's only eight thirty.", tr: "Hayır, değil. Saat daha sekiz otuz." },
              { who: "marco", en: "Look, Tom is here. Why is he so happy?", tr: "Bak, Tom geldi. Neden bu kadar mutlu?" },
              { who: "tom", en: "Hi, guys! I'm over the moon!", tr: "Selam, millet! Havalara uçuyorum!" },
              { who: "deniz", en: "Why? Are you in love?", tr: "Neden? Âşık mı oldun?" },
              { who: "tom", en: "No! My football team is number one!", tr: "Hayır! Futbol takımım bir numara!" },
              { who: "marco", en: "Great! But we're hungry and Deniz is tired…", tr: "Harika! Ama biz açız, Deniz de yorgun…" },
              { who: "tom", en: "No problem. Coffee and cake are on me!", tr: "Sorun değil. Kahve ve pasta benden!" },
              { who: "deniz", en: "You're the best, Tom!", tr: "Sen bir harikasın, Tom!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Bu deyimlerin hepsi <b>to be</b> ile kurulur. İngilizler günlük konuşmada bunları çok sık kullanır.",
            items: [
              { en: "be over the moon", say: "bi ouvır dı mun", tr: "çok mutlu olmak, havalara uçmak", ex: "Tom is over the moon. His team is number one!", exTr: "Tom havalara uçuyor. Takımı bir numara!" },
              { en: "be a piece of cake", say: "bi ı pis ıv keyk", tr: "çok kolay olmak, çocuk oyuncağı olmak", ex: "This exercise is a piece of cake!", exTr: "Bu alıştırma çocuk oyuncağı!" },
              { en: "be under the weather", say: "bi andır dı wedır", tr: "keyifsiz, biraz hasta olmak", ex: "I'm a bit under the weather today.", exTr: "Bugün biraz keyifsizim." },
              { en: "be all ears", say: "bi ol iırz", tr: "can kulağıyla dinlemek, “dinliyorum!”", ex: "Tell me your news! I'm all ears.", exTr: "Haberlerini anlat! Can kulağıyla dinliyorum." },
              { en: "be in hot water", say: "bi in hat wotır", tr: "başı dertte olmak", ex: "Marco is late again. He's in hot water!", exTr: "Marco yine geç kaldı. Başı dertte!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "My parents ___ in Izmir.", options: ["is", "are", "am"], answer: "are" },
              { q: "The dog ___ hungry.", options: ["is", "are", "am"], answer: "is" },
              { q: "I ___ busy now.", options: ["amn't", "am not", "isn't"], answer: "am not" },
              { q: "___ Tom happy today?", options: ["Are", "Is", "Am"], answer: "Is" },
              { q: "Are you thirsty? – Yes, ___.", options: ["I'm", "I am", "I is"], answer: "I am" },
              { q: "Hangisi doğru?", options: ["She tired.", "She's tired.", "She are tired."], answer: "She's tired." },
              { q: "This test is very easy! It's ___.", options: ["a piece of cake", "in hot water", "under the weather"], answer: "a piece of cake" },
              { q: "“I'm all ears.” ne demek?", options: ["Kulağım ağrıyor.", "Seni dinliyorum.", "Çok yorgunum."], answer: "Seni dinliyorum." }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "Olumsuz yap", q: "She is busy.", a: "She isn't busy." },
              { task: "Soru yap", q: "They are hungry.", a: "Are they hungry?" },
              { task: "Kısa cevap ver (✓)", q: "Is Tom happy?", a: "Yes, he is.", why: "Evet cevabında kısaltma yok: Yes, he's ✗" },
              { task: "Kısa cevap ver (✗)", q: "Are you bored?", a: "No, I'm not." },
              { task: "İngilizceye çevir", q: "Yorgun değilim ama çok açım.", a: "I'm not tired, but I'm very hungry." },
              { task: "İngilizceye çevir", q: "Komşuların cana yakın mı?", a: "Are your neighbours friendly?" },
              { task: "Hatayı düzelt", q: "I amn't sad.", a: "I'm not sad.", why: "“amn't” diye bir kelime yok." },
              { task: "Hatayı düzelt", q: "Marco shy?", a: "Is Marco shy?", why: "Soru için “is” başa gelir; cümle fiilsiz olamaz." },
              { task: "Deyimle söyle", q: "Bugün biraz keyifsizim.", a: "I'm a bit under the weather today." },
              { task: "Deyimle söyle", q: "Deniz çok mutlu, havalara uçuyor!", a: "Deniz is over the moon!" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen tam cümleyle cevap ver.",
            items: [
              { q: "How are you today? Are you tired?", tr: "Bugün nasılsın? Yorgun musun?", sample: "I'm fine, but I'm a bit tired." },
              { q: "Are you hungry or thirsty now?", tr: "Şu an aç ya da susamış mısın?", sample: "I'm not hungry, but I'm thirsty." },
              { q: "Who is your best friend? Is he/she friendly?", tr: "En iyi arkadaşın kim? Cana yakın mı?", sample: "My best friend is Selin. She's very friendly." },
              { q: "Are you shy?", tr: "Utangaç mısın?", sample: "Yes, I am, a little. / No, I'm not!" },
              { q: "Is English a piece of cake for you?", tr: "İngilizce senin için çocuk oyuncağı mı?", sample: "No, it isn't! But it's fun." },
              { q: "When are you over the moon?", tr: "Ne zaman havalara uçarsın?", sample: "I'm over the moon on my birthday!" }
            ]
          }
        ]
      },

      /* ---------------- 2. Ders: Present simple ---------------- */
      {
        title: "Her Günüm – Present Simple",
        summary: "Grammar: present simple · I get up at seven. She doesn't cook. Do you…?",
        intro: "A1'de <b>şu anda</b> olan şeyleri anlattın: <b>I'm drinking coffee.</b> Peki ya <strong>her gün</strong> yaptıkların? " +
          "Alarm çalar, kalkarsın, dişini fırçalarsın, otobüse yetişirsin… İşte bu <strong>alışkanlıkların</strong> zamanı: <strong>present simple</strong>. " +
          "Bu derste ayrıca sabahçı Emma ile gece kuşu Deniz'i tanıyacaksın!",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>günlük rutin</b> fiilleri. Sırayla okursan bir günün baştan sona hikâyesi çıkıyor!",
            items: [
              { kind: "fiil", en: "wake up", say: "weyk ap", tr: "uyanmak", ex: "I wake up at seven.", exTr: "Yedide uyanırım." },
              { kind: "fiil", en: "get up", say: "get ap", tr: "(yataktan) kalkmak", ex: "I get up at seven fifteen.", exTr: "Yedi on beşte kalkarım." },
              { kind: "fiil", en: "brush your teeth", say: "braş yor tiis", tr: "dişlerini fırçalamak", ex: "Brush your teeth, please!", exTr: "Dişlerini fırçala, lütfen!" },
              { kind: "fiil", en: "get dressed", say: "get drest", tr: "giyinmek", ex: "I get dressed and go.", exTr: "Giyinip çıkarım." },
              { kind: "fiil", en: "have breakfast", say: "hev brekfıst", tr: "kahvaltı yapmak", ex: "We have breakfast together.", exTr: "Birlikte kahvaltı yaparız." },
              { kind: "fiil", en: "leave", say: "liiv", tr: "(bir yerden) çıkmak, ayrılmak", ex: "I leave home at eight.", exTr: "Evden sekizde çıkarım." },
              { kind: "fiil", en: "catch", say: "keç", tr: "(otobüse) yetişmek, binmek", ex: "I catch the bus at eight ten.", exTr: "Sekiz onda otobüse binerim." },
              { kind: "fiil", en: "start", say: "start", tr: "başlamak", ex: "Our class starts at nine.", exTr: "Dersimiz dokuzda başlar." },
              { kind: "fiil", en: "finish", say: "finiş", tr: "bitirmek, bitmek", ex: "Dad finishes work at six.", exTr: "Babam işi altıda bitirir." },
              { kind: "fiil", en: "go to bed", say: "gou tu bed", tr: "yatmak, yatağa gitmek", ex: "I go to bed at eleven.", exTr: "On birde yatarım." }
            ]
          },

          {
            type: "note",
            title: "Ne zaman kullanılır?",
            text: "Present simple <b>tekrar eden</b> şeyler içindir: alışkanlıklar, rutinler, programlar ve hep doğru olan şeyler. " +
              "Türkçedeki geniş zamana benzer: <b>Her sabah kahve içer<u>im</u>.</b> → <b>I drink coffee every morning.</b> " +
              "<br>İyi haber: <b>I, you, we, they</b> ile fiil hiç değişmez! Ne ek var, ne <b>am/is/are</b>. Fiilin yalın hâli yeter."
          },

          {
            type: "table",
            title: "Olumlu cümle",
            intro: "Tek bir kural var, ona da dikkat: <b>he, she, it</b> gelince fiil sonuna bir <b>-s</b> takar. Bu <b>-s</b>'yi bir şapka gibi düşün: üç kişi bu şapkayı çok sever!",
            head: ["Kişi", "Cümle", "Anlamı"],
            rows: [
              ["I", "I <b>get</b> up at seven.", "Yedide kalkarım."],
              ["you", "You <b>get</b> up at seven.", "Yedide kalkarsın."],
              ["we", "We <b>get</b> up at seven.", "Yedide kalkarız."],
              ["they", "They <b>get</b> up at seven.", "Yedide kalkarlar."],
              ["he", "He <b>get<span class=\"hl\">s</span></b> up at seven.", "Yedide kalkar."],
              ["she", "She <b>get<span class=\"hl\">s</span></b> up at seven.", "Yedide kalkar."],
              ["it", "The café <b>open<span class=\"hl\">s</span></b> at seven.", "Kafe yedide açılır."]
            ]
          },

          {
            type: "table",
            title: "-s nasıl eklenir?",
            intro: "Okunuşu da üç türlü: <b>works</b> [vörks], <b>plays</b> [pleyz], <b>watches</b> [woçız].",
            head: ["Fiilin sonu", "Ne eklenir?", "Örnek"],
            wrap: true,
            rows: [
              ["Çoğu fiil", "-s", "work → work<b>s</b> · start → start<b>s</b> · leave → leave<b>s</b>"],
              ["-s, -sh, -ch, -x, -o", "-es", "finish → finish<b>es</b> · catch → catch<b>es</b> · watch → watch<b>es</b> · go → go<b>es</b> · do → do<b>es</b>"],
              ["sessiz harf + y", "y → -ies", "study → stud<b>ies</b> · fly → fl<b>ies</b>"],
              ["sesli harf + y", "-s", "play → play<b>s</b> · say → say<b>s</b>"],
              ["Kuralsız", "—", "have → <b>has</b>"]
            ]
          },

          {
            type: "table",
            title: "Olumsuz: don't / doesn't",
            intro: "Olumsuz için yardımcı kelime gelir: <b>don't</b> [dont] ya da <b>doesn't</b> [dazınt]. Arkasından fiilin <b>yalın</b> hâli.",
            head: ["Kişi", "Olumsuz", "Anlamı"],
            rows: [
              ["I / you / we / they", "I <b>don't</b> have breakfast.", "Kahvaltı yapmam."],
              ["he / she / it", "She <b>doesn't</b> have breakfast.", "Kahvaltı yapmaz."]
            ]
          },

          {
            type: "note",
            title: "Şapka kuralı!",
            text: "<b>-s</b> şapkası cümlede <b>bir kere</b> kullanılır. <b>doesn't</b> şapkayı aldıysa (do<b>es</b>), fiil şapkasız kalır: " +
              "<s>She doesn't works.</s> ✗ → <b>She doesn't work.</b> ✓ · <s>He doesn't has.</s> ✗ → <b>He doesn't have.</b> ✓"
          },

          {
            type: "table",
            title: "Soru ve kısa cevap",
            intro: "Soru için başa <b>Do</b> ya da <b>Does</b> gelir. Şapka kuralı burada da geçerli: <b>Does</b> varsa fiil yalın.",
            head: ["Soru", "Evet", "Hayır"],
            rows: [
              ["<b>Do</b> you get up early?", "Yes, I <b>do</b>.", "No, I <b>don't</b>."],
              ["<b>Do</b> they catch the bus?", "Yes, they <b>do</b>.", "No, they <b>don't</b>."],
              ["<b>Does</b> Emma have breakfast?", "Yes, she <b>does</b>.", "No, she <b>doesn't</b>."],
              ["<b>Does</b> the class start at nine?", "Yes, it <b>does</b>.", "No, it <b>doesn't</b>."]
            ]
          },

          {
            type: "table",
            title: "Soru kelimeleriyle",
            intro: "Sıralama: <b>soru kelimesi + do / does + kişi + fiil</b>.",
            head: ["Soru", "Cevap", "Anlamı"],
            rows: [
              ["What time <b>do</b> you get up?", "At seven.", "Kaçta kalkarsın? – Yedide."],
              ["Where <b>does</b> Tom live?", "He lives in London.", "Tom nerede yaşar? – Londra'da."],
              ["When <b>does</b> the shop close?", "At ten.", "Dükkân ne zaman kapanır? – Onda."],
              ["What <b>do</b> you <b>do</b>?", "I'm a teacher.", "Ne iş yapıyorsun? – Öğretmenim."]
            ]
          },

          {
            type: "note",
            title: "İlginç bir soru",
            text: "<b>What do you do?</b> ilk bakışta “Ne yaparsın?” gibi görünür, ama aslında <b>“Ne iş yapıyorsun?”</b> demektir. " +
              "Cevap: <b>I'm a doctor. / I'm a student. / I work in a bank.</b> Tanışırken çok sorulur!"
          },

          {
            type: "table",
            title: "Ne sıklıkla?",
            intro: "Rutin anlatırken bu kelimeler çok işe yarar.",
            head: ["Kelime", "Sıklık", "Örnek"],
            rows: [
              ["<b>always</b> [olweyz]", "%100 · her zaman", "I <b>always</b> brush my teeth."],
              ["<b>usually</b> [yujuıli]", "%90 · genellikle", "I <b>usually</b> get up at seven."],
              ["<b>often</b> [ofın]", "%70 · sık sık", "We <b>often</b> have breakfast together."],
              ["<b>sometimes</b> [samtaymz]", "%50 · bazen", "Tom <b>sometimes</b> cooks."],
              ["<b>never</b> [nevır]", "%0 · asla, hiç", "Marco <b>never</b> wakes up early."]
            ]
          },

          {
            type: "note",
            title: "Nereye koyalım?",
            text: "Bu kelimeler <b>normal fiilin önüne</b>, ama <b>am / is / are</b>'nın <b>arkasına</b> gelir: " +
              "<b>She <u>always</u> gets up early.</b> · <b>She is <u>always</u> tired.</b> " +
              "<br><s>She gets always up.</s> ✗ · <s>She always is tired.</s> ✗"
          },

          {
            type: "table",
            title: "Her gün mü, şu anda mı?",
            intro: "A1'de öğrendiğin present continuous ile karşılaştır. Tek soruyu sor: <b>Bu bir alışkanlık mı, yoksa şu anda mı oluyor?</b>",
            head: ["", "<span lang=\"en\">Present simple</span>", "<span lang=\"en\">Present continuous</span>"],
            wrap: true,
            rows: [
              ["Ne zaman?", "Her gün, genellikle, hep", "Şu anda, bugün, Look!"],
              ["Örnek", "I usually <b>drink</b> tea.", "But today I<b>'m drinking</b> coffee."],
              ["Örnek", "Marco <b>catches</b> the bus at 8.30.", "Look! He<b>'s running</b> for the bus!"]
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog: Sabahçı mı, gece kuşu mu?",
            left: "deniz",
            lines: [
              { who: "emma", en: "Morning, Deniz! You look tired.", tr: "Günaydın, Deniz! Yorgun görünüyorsun." },
              { who: "deniz", en: "I am! I never go to bed before one. I'm a night owl.", tr: "Öyleyim! Hiç saat birden önce yatmam. Ben bir gece kuşuyum." },
              { who: "emma", en: "Really? I'm an early bird. I always get up at six.", tr: "Gerçekten mi? Ben sabahçıyım. Her zaman altıda kalkarım." },
              { who: "deniz", en: "Six?! What do you do so early?", tr: "Altı mı?! Bu kadar erken ne yapıyorsun?" },
              { who: "emma", en: "I have a shower, I have breakfast and I walk to school.", tr: "Duş alırım, kahvaltı yaparım ve okula yürürüm." },
              { who: "deniz", en: "I don't have breakfast. I just drink coffee.", tr: "Ben kahvaltı yapmam. Sadece kahve içerim." },
              { who: "emma", en: "And Marco? Does he get up early?", tr: "Ya Marco? O erken kalkar mı?" },
              { who: "deniz", en: "No, he doesn't! He wakes up at eight thirty and catches the bus at the last minute.", tr: "Hayır, kalkmaz! Sekiz otuzda uyanır ve otobüse son dakikada yetişir." },
              { who: "emma", en: "Look! He's running now!", tr: "Bak! Şu an koşuyor!" },
              { who: "marco", en: "Morning! Am I late?", tr: "Günaydın! Geç mi kaldım?" },
              { who: "deniz", en: "No. The class starts at nine. It's eight fifty-nine!", tr: "Hayır. Ders dokuzda başlıyor. Saat sekiz elli dokuz!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsi <b>gün ve zaman</b> hakkında. Diyalogdaki ilk ikisini fark ettin mi?",
            items: [
              { en: "an early bird", say: "ın örli börd", tr: "sabahçı, erken kalkan kimse", ex: "Emma is an early bird. She gets up at six.", exTr: "Emma sabahçıdır. Altıda kalkar." },
              { en: "a night owl", say: "ı nayt aul", tr: "gece kuşu, geç yatan kimse", ex: "I'm a night owl. I never go to bed early.", exTr: "Ben gece kuşuyum. Asla erken yatmam." },
              { en: "hit the sack", say: "hit dı sek", tr: "yatmak, kafayı vurup yatmak", ex: "I'm an early bird. I usually hit the sack at ten.", exTr: "Ben sabahçıyım. Genellikle onda yatarım." },
              { en: "call it a day", say: "kol it ı dey", tr: "bugünlük bırakmak, paydos etmek", ex: "It's six o'clock. Let's call it a day!", exTr: "Saat altı. Bugünlük bu kadar, paydos!" },
              { en: "once in a blue moon", say: "wans in ı blu mun", tr: "kırk yılda bir", ex: "Tom cooks once in a blue moon.", exTr: "Tom kırk yılda bir yemek yapar." }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "My sister ___ in London.", options: ["live", "lives", "living"], answer: "lives" },
              { q: "They ___ to bed at eleven.", options: ["go", "goes", "going"], answer: "go" },
              { q: "He ___ breakfast.", options: ["doesn't have", "don't have", "doesn't has"], answer: "doesn't have" },
              { q: "___ you catch the bus every day?", options: ["Do", "Does", "Are"], answer: "Do" },
              { q: "Does Emma get up early? – Yes, ___.", options: ["she does", "she gets", "she is"], answer: "she does" },
              { q: "study → he ___", options: ["studys", "studies", "studyes"], answer: "studies" },
              { q: "Hangisi doğru?", options: ["I always am late.", "I am always late.", "Always I am late."], answer: "I am always late." },
              { q: "I usually drink tea, but today I ___ coffee.", options: ["drink", "'m drinking", "drinks"], answer: "'m drinking" },
              { q: "“Kırk yılda bir” hangisi?", options: ["once in a blue moon", "a night owl", "call it a day"], answer: "once in a blue moon" }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "Olumsuz yap", q: "Tom cooks every day.", a: "Tom doesn't cook every day.", why: "doesn't şapkayı aldı, fiil yalın kaldı: cook." },
              { task: "Soru yap", q: "You get up early.", a: "Do you get up early?" },
              { task: "Soru yap", q: "Emma finishes school at three.", a: "Does Emma finish school at three?", why: "Does varsa fiil -es almaz." },
              { task: "Kısa cevap ver (✗)", q: "Does Marco wake up early?", a: "No, he doesn't." },
              { task: "-s ekle", q: "go · study · have · catch", a: "goes · studies · has · catches" },
              { task: "İngilizceye çevir", q: "Ders saat kaçta başlıyor?", a: "What time does the class start?" },
              { task: "Hatayı düzelt", q: "She don't work on Sundays.", a: "She doesn't work on Sundays.", why: "he / she / it ile don't değil, doesn't." },
              { task: "Hatayı düzelt", q: "I go never to bed late.", a: "I never go to bed late.", why: "never, normal fiilin önüne gelir." },
              { task: "Hangi zaman?", q: "Look! Marco ___ (run) for the bus.", a: "Look! Marco is running for the bus.", why: "Look! → şu anda oluyor → present continuous." },
              { task: "Deyimle söyle", q: "Emma sabahçıdır; her zaman altıda kalkar.", a: "Emma is an early bird. She always gets up at six." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen tam cümleyle cevap ver. Sonra aynı soruları öğretmenine sor!",
            items: [
              { q: "What time do you usually get up?", tr: "Genellikle kaçta kalkarsın?", sample: "I usually get up at seven thirty." },
              { q: "Are you an early bird or a night owl?", tr: "Sabahçı mısın, gece kuşu mu?", sample: "I'm a night owl. I never go to bed before twelve." },
              { q: "Do you have breakfast every day?", tr: "Her gün kahvaltı yapar mısın?", sample: "Yes, I do. I always have tea and cheese." },
              { q: "What do you do?", tr: "Ne iş yapıyorsun?", sample: "I'm a student. / I work in a hospital." },
              { q: "What does your best friend do on Sundays?", tr: "En iyi arkadaşın pazar günleri ne yapar?", sample: "She usually sleeps late and watches TV." },
              { q: "What do you do once in a blue moon?", tr: "Kırk yılda bir ne yaparsın?", sample: "I cook once in a blue moon!" }
            ]
          }
        ]
      },

      /* ---------------- 3. Ders: Past simple ---------------- */
      {
        title: "Hafta Sonu Ne Yaptın? – Past Simple",
        summary: "Grammar: past simple · I was tired. I walked. I lost my phone! Did you…?",
        intro: "Pazartesi sabahı herkesin ilk sorusu: <b>What did you do at the weekend?</b> (Hafta sonu ne yaptın?) " +
          "Cevap verebilmek için geçmişi anlatmamız lazım: <strong>past simple</strong>. " +
          "Müjde: bu zamanda <b>he/she/it şapkası yok</b>, fiil herkes için aynı! Deniz'in hafta sonu da tam bir macera oldu…",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>kuralsız</b> fiil: geçmiş hâlleri farklıdır. Her kartta önce fiil, sonra geçmiş hâli var.",
            items: [
              { kind: "fiil", en: "buy – bought", say: "bay – bot", tr: "satın almak", ex: "I bought a new bag.", exTr: "Yeni bir çanta aldım." },
              { kind: "fiil", en: "find – found", say: "faynd – faund", tr: "bulmak", ex: "She found her keys.", exTr: "Anahtarlarını buldu." },
              { kind: "fiil", en: "lose – lost", say: "luuz – lost", tr: "kaybetmek", ex: "I lost my phone!", exTr: "Telefonumu kaybettim!" },
              { kind: "fiil", en: "meet – met", say: "miit – met", tr: "tanışmak, buluşmak", ex: "We met in London.", exTr: "Londra'da tanıştık." },
              { kind: "fiil", en: "take – took", say: "teyk – tuk", tr: "almak, götürmek; (fotoğraf) çekmek", ex: "He took a lot of photos.", exTr: "Bir sürü fotoğraf çekti." },
              { kind: "fiil", en: "forget – forgot", say: "fırget – fırgat", tr: "unutmak", ex: "I forgot my umbrella.", exTr: "Şemsiyemi unuttum." },
              { kind: "fiil", en: "send – sent", say: "send – sent", tr: "göndermek", ex: "Mum sent me a message.", exTr: "Annem bana mesaj gönderdi." },
              { kind: "fiil", en: "spend – spent", say: "spend – spent", tr: "(para, zaman) harcamak, geçirmek", ex: "We spent the day in the park.", exTr: "Günü parkta geçirdik." },
              { kind: "fiil", en: "break – broke", say: "breyk – brouk", tr: "kırmak, bozmak", ex: "Oh no, I broke a glass!", exTr: "Eyvah, bir bardak kırdım!" },
              { kind: "fiil", en: "win – won", say: "win – wan", tr: "kazanmak (yarış, maç)", ex: "Our team won the match.", exTr: "Takımımız maçı kazandı." }
            ]
          },

          {
            type: "note",
            title: "Ne zaman kullanılır?",
            text: "Past simple <b>bitmiş</b> olaylar içindir: dün, geçen hafta, iki yıl önce… Türkçedeki <b>-dı / -di</b>'ye benzer: " +
              "<b>Dün çalış<u>tım</u>.</b> → <b>I work<u>ed</u> yesterday.</b> " +
              "<br>En güzel tarafı: fiil <b>herkes için aynı</b>. I worked, she worked, they worked. Şapka yok, kişiye göre ek yok!"
          },

          {
            type: "table",
            title: "Önce to be: was / were",
            intro: "1. dersteki <b>am / is / are</b>'nın geçmişi sadece iki kelime: <b>am, is → was</b> [woz] · <b>are → were</b> [wör].",
            head: ["Kişi", "Olumlu", "Olumsuz", "Anlamı"],
            rows: [
              ["I / he / she / it", "I <b>was</b> tired.", "I <b>wasn't</b> tired.", "Yorgundum. / Yorgun değildim."],
              ["you / we / they", "They <b>were</b> happy.", "They <b>weren't</b> happy.", "Mutluydular. / Mutlu değildiler."],
              ["Soru", "<b>Was</b> it cold?", "Yes, it <b>was</b>. / No, it <b>wasn't</b>.", "Hava soğuk muydu?"]
            ]
          },

          {
            type: "table",
            title: "Kurallı fiiller: -ed",
            intro: "Çoğu fiil sonuna <b>-ed</b> alır. Yazarken dört küçük kurala dikkat:",
            head: ["Fiilin sonu", "Ne eklenir?", "Örnek"],
            wrap: true,
            rows: [
              ["Çoğu fiil", "-ed", "walk → walk<b>ed</b> · watch → watch<b>ed</b> · start → start<b>ed</b>"],
              ["-e ile biten", "-d", "dance → dance<b>d</b> · live → live<b>d</b>"],
              ["sessiz harf + y", "y → -ied", "study → stud<b>ied</b> · cry → cr<b>ied</b>"],
              ["kısa: sessiz + sesli + sessiz", "son harf ikiye katlanır", "stop → sto<b>pped</b> · plan → pla<b>nned</b>"]
            ]
          },

          {
            type: "table",
            title: "-ed nasıl okunur?",
            intro: "Yazılışı hep aynı, ama üç farklı okunur. Öğretmeninle sesli dene!",
            head: ["Ses", "Ne zaman?", "Örnek"],
            wrap: true,
            rows: [
              ["[t]", "p, k, s, ş, ç seslerinden sonra", "walk<b>ed</b> [wokt] · watch<b>ed</b> [woçt] · danc<b>ed</b> [denst]"],
              ["[d]", "diğer seslerden sonra", "play<b>ed</b> [pleyd] · liv<b>ed</b> [livd] · clean<b>ed</b> [kliind]"],
              ["[ıd]", "sadece t ve d'den sonra", "start<b>ed</b> [startıd] · need<b>ed</b> [niidıd]"]
            ]
          },

          {
            type: "table",
            title: "Kuralsız fiiller: bildiklerin",
            intro: "En çok kullanılan fiillerin çoğu kuralsızdır. Bunları zaten biliyorsun, şimdi geçmiş hâllerini öğren:",
            head: ["Fiil", "Geçmiş", "Örnek"],
            rows: [
              ["go", "<b>went</b> [went]", "I <b>went</b> to the cinema."],
              ["have", "<b>had</b> [hed]", "We <b>had</b> pizza."],
              ["get", "<b>got</b> [gat]", "She <b>got</b> up late."],
              ["eat / drink", "<b>ate</b> [eyt] / <b>drank</b> [drenk]", "He <b>ate</b> a cake and <b>drank</b> a tea."],
              ["see", "<b>saw</b> [so]", "I <b>saw</b> Tom in the park."],
              ["do / make", "<b>did</b> [did] / <b>made</b> [meyd]", "I <b>made</b> a cake."],
              ["come / say", "<b>came</b> [keym] / <b>said</b> [sed]", "Marco <b>came</b> and <b>said</b> hello."]
            ]
          },

          {
            type: "table",
            title: "Olumsuz: didn't",
            intro: "Herkes için tek kelime: <b>didn't</b> [didınt] + fiilin <b>yalın</b> hâli.",
            head: ["Olumlu", "Olumsuz", "Anlamı"],
            rows: [
              ["I <b>worked</b>.", "I <b>didn't work</b>.", "Çalışmadım."],
              ["She <b>went</b> out.", "She <b>didn't go</b> out.", "Dışarı çıkmadı."],
              ["They <b>bought</b> a car.", "They <b>didn't buy</b> a car.", "Araba almadılar."]
            ]
          },

          {
            type: "note",
            title: "Şapka kuralı geri döndü!",
            text: "2. dersteki şapkayı hatırla: cümlede <b>bir kere</b> kullanılır. Bu kez şapka <b>geçmiş şapkası</b>. " +
              "<b>did</b> onu aldıysa fiil yalın kalır: <s>I didn't went.</s> ✗ → <b>I didn't go.</b> ✓ · <s>Did you bought?</s> ✗ → <b>Did you buy?</b> ✓"
          },

          {
            type: "table",
            title: "Soru ve kısa cevap",
            intro: "Başa <b>Did</b> gelir, hem de herkes için. Kısa cevap: <b>Yes, I did. / No, I didn't.</b>",
            head: ["Soru", "Evet", "Hayır"],
            rows: [
              ["<b>Did</b> you find your phone?", "Yes, I <b>did</b>.", "No, I <b>didn't</b>."],
              ["<b>Did</b> Tom's team win?", "Yes, it <b>did</b>.", "No, it <b>didn't</b>."],
              ["<b>Did</b> they meet in London?", "Yes, they <b>did</b>.", "No, they <b>didn't</b>."]
            ]
          },

          {
            type: "table",
            title: "Soru kelimeleriyle",
            intro: "Sıralama yine aynı: <b>soru kelimesi + did + kişi + yalın fiil</b>.",
            head: ["Soru", "Cevap", "Anlamı"],
            rows: [
              ["What <b>did</b> you <b>do</b> at the weekend?", "I went to a market.", "Hafta sonu ne yaptın? – Bir pazara gittim."],
              ["Where <b>did</b> you <b>lose</b> it?", "In a café.", "Onu nerede kaybettin? – Bir kafede."],
              ["What <b>did</b> she <b>buy</b>?", "A red bag.", "Ne aldı? – Kırmızı bir çanta."],
              ["How <b>was</b> your weekend?", "It was great!", "Hafta sonun nasıldı? – Harikaydı!"]
            ]
          },

          {
            type: "table",
            title: "Geçmiş zaman kelimeleri",
            head: ["İngilizce", "Anlamı"],
            rows: [
              ["<b>yesterday</b> [yestırdey]", "dün"],
              ["<b>last</b> night / week / year", "dün gece / geçen hafta / geçen yıl"],
              ["<b>at the weekend</b>", "hafta sonu"],
              ["two days <b>ago</b> [ıgou]", "iki gün önce"],
              ["<b>in</b> 2020 [in twenti twenti]", "2020'de"]
            ]
          },

          {
            type: "note",
            title: "Türkçe gibi sonda",
            text: "<b>ago</b> tıpkı Türkçedeki <b>önce</b> gibi sona gelir: <b>iki gün önce</b> → <b>two days ago</b>. " +
              "Dikkat: <s>last day</s> değil <b>yesterday</b>, <s>the last week</s> değil <b>last week</b> (the yok!)."
          },

          {
            type: "dialogue",
            title: "Diyalog: Pazartesi sabahı, yine!",
            left: "deniz",
            lines: [
              { who: "tom", en: "Morning! How was your weekend?", tr: "Günaydın! Hafta sonun nasıldı?" },
              { who: "deniz", en: "Crazy! On Saturday I went to Camden Market and I bought a bag.", tr: "Çılgıncaydı! Cumartesi Camden Market'e gittim ve bir çanta aldım." },
              { who: "tom", en: "Nice! Did you take photos?", tr: "Güzel! Fotoğraf çektin mi?" },
              { who: "deniz", en: "No, I didn't, because I lost my phone!", tr: "Hayır, çekmedim, çünkü telefonumu kaybettim!" },
              { who: "tom", en: "Oh no! Did you find it?", tr: "Eyvah! Buldun mu?" },
              { who: "deniz", en: "Yes, I did. A woman in a café found it. She was very friendly, and we had a coffee together.", tr: "Evet, buldum. Bir kafedeki kadın bulmuş. Çok cana yakındı, birlikte kahve içtik." },
              { who: "tom", en: "So it was a blessing in disguise!", tr: "Yani her işte bir hayır varmış!" },
              { who: "deniz", en: "Exactly! We talked for three hours. We lost track of time! And you?", tr: "Aynen! Üç saat konuştuk. Zamanın nasıl geçtiğini anlamadık! Ya sen?" },
              { who: "tom", en: "I watched football. My team won! Oh, and Marco sent me a message. He's sick.", tr: "Futbol izledim. Takımım kazandı! Ha, bir de Marco bana mesaj attı. Hasta." },
              { who: "deniz", en: "Poor Marco! Wait… my homework! It slipped my mind!", tr: "Zavallı Marco! Dur… ödevim! Aklımdan çıkmış!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsi <b>olup bitmiş şeyleri</b> anlatırken çok kullanılır. Üçünü diyalogda gördün!",
            items: [
              { en: "it slipped my mind", say: "it slipt may maynd", tr: "aklımdan çıktı, unuttum", ex: "Sorry, your birthday slipped my mind!", exTr: "Kusura bakma, doğum günün aklımdan çıktı!" },
              { en: "lose track of time", say: "luuz trek ıv taym", tr: "zamanın nasıl geçtiğini anlamamak", ex: "We talked and lost track of time.", exTr: "Konuştuk ve zamanın nasıl geçtiğini anlamadık." },
              { en: "a blessing in disguise", say: "ı blesing in disgayz", tr: "her işte bir hayır var; kötü görünen ama iyi çıkan şey", ex: "I missed the bus, but I met Emma. It was a blessing in disguise!", exTr: "Otobüsü kaçırdım ama Emma'yla karşılaştım. Her işte bir hayır var!" },
              { en: "break the ice", say: "breyk dı ays", tr: "buzları eritmek, ilk sohbeti başlatmak", ex: "At the party, Marco told a joke and broke the ice.", exTr: "Partide Marco bir fıkra anlattı ve buzları eritti." },
              { en: "better late than never", say: "betır leyt den nevır", tr: "geç olsun, güç olmasın", ex: "You finished your homework? Better late than never!", exTr: "Ödevini bitirdin mi? Geç olsun, güç olmasın!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "I ___ tired yesterday.", options: ["was", "were", "am"], answer: "was" },
              { q: "We ___ in Paris last year.", options: ["was", "were", "did"], answer: "were" },
              { q: "study → ___", options: ["studyed", "studied", "studed"], answer: "studied" },
              { q: "stop → ___", options: ["stoped", "stopped", "stopt"], answer: "stopped" },
              { q: "She ___ a new phone last week.", options: ["buyed", "bought", "buys"], answer: "bought" },
              { q: "I didn't ___ to the party.", options: ["went", "go", "goes"], answer: "go" },
              { q: "___ you see Tom yesterday?", options: ["Do", "Did", "Was"], answer: "Did" },
              { q: "iki gün önce", options: ["two days ago", "ago two days", "before two days"], answer: "two days ago" },
              { q: "“Geç olsun, güç olmasın”", options: ["better late than never", "break the ice", "it slipped my mind"], answer: "better late than never" }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "Geçmişe çevir", q: "I walk to school.", a: "I walked to school." },
              { task: "Geçmişe çevir", q: "She meets her friends.", a: "She met her friends.", why: "meet kuralsız: met. Geçmişte -s şapkası da yok." },
              { task: "Olumsuz yap", q: "Marco won the match.", a: "Marco didn't win the match.", why: "didn't geçmiş şapkasını aldı, fiil yalın: win." },
              { task: "Soru yap", q: "They spent a lot of money.", a: "Did they spend a lot of money?" },
              { task: "Kısa cevap ver (✓)", q: "Did you find your keys?", a: "Yes, I did." },
              { task: "Geçmiş hâllerini yaz", q: "go · take · forget · send", a: "went · took · forgot · sent" },
              { task: "İngilizceye çevir", q: "Dün akşam ne yaptın?", a: "What did you do last night?", why: "“Dün akşam” için en doğalı last night." },
              { task: "Hatayı düzelt", q: "I didn't went to work.", a: "I didn't go to work.", why: "did varsa fiil yalın kalır." },
              { task: "Hatayı düzelt", q: "We met before two years.", a: "We met two years ago.", why: "“önce” = ago, sona gelir." },
              { task: "Deyimle söyle", q: "Pardon, aklımdan çıktı!", a: "Sorry, it slipped my mind!" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen tam cümleyle cevap ver. Sonra sen ona sor!",
            items: [
              { q: "How was your weekend?", tr: "Hafta sonun nasıldı?", sample: "It was great! I met my friends." },
              { q: "What did you do last night?", tr: "Dün akşam ne yaptın?", sample: "I cooked and watched a film." },
              { q: "What time did you get up this morning?", tr: "Bu sabah kaçta kalktın?", sample: "I got up at seven thirty." },
              { q: "What did you buy last week?", tr: "Geçen hafta ne aldın?", sample: "I bought a book and some shoes." },
              { q: "Did you forget anything this week?", tr: "Bu hafta bir şey unuttun mu?", sample: "Yes, I did. I forgot my umbrella on Monday." },
              { q: "Where did you meet your best friend?", tr: "En iyi arkadaşınla nerede tanıştın?", sample: "We met at school ten years ago." }
            ]
          }
        ]
      },

      /* ---------------- 4. Ders: Future – going to ---------------- */
      {
        title: "Yaz Planları – Going To",
        summary: "Grammar: be going to · I'm going to visit Izmir. It's going to rain!",
        intro: "Dönem bitiyor, herkesin aklında tek bir soru var: <b>What are you going to do in the summer?</b> (Yazın ne yapacaksın?) " +
          "Bu derste <strong>planlarını</strong> anlatmayı ve gözünün önündeki işaretlere bakarak <strong>tahmin yapmayı</strong> öğreneceksin. " +
          "İyi haber: yeni bir şey ezberlemiyorsun, 1. dersteki <b>am / is / are</b> yine sahnede!",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>tatil ve seyahat</b> kelimeleri. Yaz planı yapmak için ihtiyacın olan her şey!",
            items: [
              { kind: "isim", en: "holiday", say: "holıdey", tr: "tatil", ex: "We're going to have a holiday in July.", exTr: "Temmuzda tatil yapacağız." },
              { kind: "isim", en: "trip", say: "trip", tr: "gezi, yolculuk", ex: "It's a short trip to Paris.", exTr: "Paris'e kısa bir gezi." },
              { kind: "isim", en: "ticket", say: "tikıt", tr: "bilet", ex: "I bought two tickets.", exTr: "İki bilet aldım." },
              { kind: "isim", en: "suitcase", say: "sutkeys", tr: "bavul", ex: "My suitcase is very heavy!", exTr: "Bavulum çok ağır!" },
              { kind: "isim", en: "beach", say: "biiç", tr: "plaj, sahil", ex: "We spent the day on the beach.", exTr: "Günü plajda geçirdik." },
              { kind: "fiil", en: "pack", say: "pek", tr: "(bavul) hazırlamak", ex: "Don't forget to pack your suitcase!", exTr: "Bavulunu hazırlamayı unutma!" },
              { kind: "fiil", en: "book", say: "buk", tr: "rezervasyon yapmak, yer ayırtmak", ex: "I booked a hotel.", exTr: "Bir otel ayarladım." },
              { kind: "fiil", en: "visit", say: "vizit", tr: "ziyaret etmek, gezmek", ex: "She visits her grandma every Sunday.", exTr: "Her pazar büyükannesini ziyaret eder." },
              { kind: "fiil", en: "stay", say: "stey", tr: "kalmak", ex: "We stayed in a small hotel.", exTr: "Küçük bir otelde kaldık." },
              { kind: "zarf", en: "abroad", say: "ıbrod", tr: "yurt dışı(na), yurt dışında", ex: "Do you often travel abroad?", exTr: "Sık sık yurt dışına gider misin?" }
            ]
          },

          {
            type: "note",
            title: "Kelime ipucu",
            text: "<b>book</b>'u A1'de “kitap” diye öğrendin. Fiil olunca anlamı “rezervasyon yapmak”: <b>I booked a table.</b> (Masa ayırttım.) " +
              "<b>abroad</b>'dan önce <b>to</b> gelmez: <s>go to abroad</s> ✗ → <b>go abroad</b> ✓"
          },

          {
            type: "note",
            title: "Formül çok kolay",
            text: "<b>am / is / are + going to + yalın fiil</b> " +
              "<br>Türkçedeki <b>-ecek / -acak</b>'a benzer: <b>Yurt dışına gid<u>eceğim</u>.</b> → <b>I'm going to go abroad.</b> " +
              "<br>Fiil hiç değişmez: şapka yok, -ed yok. Bütün işi <b>am / is / are</b> yapıyor."
          },

          {
            type: "table",
            title: "Olumlu ve olumsuz",
            head: ["Kişi", "Olumlu", "Olumsuz"],
            rows: [
              ["I", "<b>I'm going to</b> pack.", "<b>I'm not going to</b> pack."],
              ["he / she / it", "<b>She's going to</b> visit Rome.", "<b>She isn't going to</b> visit Rome."],
              ["you / we / they", "<b>We're going to</b> stay here.", "<b>We aren't going to</b> stay here."]
            ]
          },

          {
            type: "table",
            title: "Soru ve kısa cevap",
            intro: "Tıpkı 1. dersteki gibi: <b>am / is / are</b> öne geçer. Kısa cevapta <b>going to</b> söylenmez.",
            head: ["Soru", "Evet", "Hayır"],
            rows: [
              ["<b>Are</b> you going to book a hotel?", "Yes, I <b>am</b>.", "No, I<b>'m not</b>."],
              ["<b>Is</b> Emma going to travel abroad?", "Yes, she <b>is</b>.", "No, she <b>isn't</b>."],
              ["<b>Are</b> they going to stay at home?", "Yes, they <b>are</b>.", "No, they <b>aren't</b>."]
            ]
          },

          {
            type: "table",
            title: "Soru kelimeleriyle",
            intro: "Sıralama: <b>soru kelimesi + am / is / are + kişi + going to + fiil</b>.",
            head: ["Soru", "Cevap", "Anlamı"],
            rows: [
              ["What <b>are</b> you <b>going to</b> do?", "I'm going to relax!", "Ne yapacaksın? – Dinleneceğim!"],
              ["Where <b>is</b> she <b>going to</b> stay?", "In a hotel.", "Nerede kalacak? – Bir otelde."],
              ["When <b>are</b> they <b>going to</b> leave?", "Next Monday.", "Ne zaman yola çıkacaklar? – Gelecek pazartesi."],
              ["How long <b>are</b> you <b>going to</b> stay?", "Two weeks.", "Ne kadar kalacaksın? – İki hafta."]
            ]
          },

          {
            type: "table",
            title: "İki kullanım",
            intro: "<b>going to</b>'nun iki görevi var. Kendine şunu sor: <b>Karar verdim mi?</b> ya da <b>Bir işaret görüyor muyum?</b>",
            head: ["Kullanım", "Örnek", "Anlamı"],
            wrap: true,
            rows: [
              ["1. Plan: kararı çoktan verdin", "I'm going to visit my grandma this weekend.", "Bu hafta sonu büyükannemi ziyaret edeceğim."],
              ["1. Plan", "We're going to book the tickets tonight.", "Biletleri bu akşam alacağız."],
              ["2. Tahmin: işareti görüyorsun", "Look at those clouds! It's going to rain.", "Şu bulutlara bak! Yağmur yağacak."],
              ["2. Tahmin", "Be careful! You're going to fall!", "Dikkat et! Düşeceksin!"]
            ]
          },

          {
            type: "note",
            title: "Gerçek hayatta: gonna",
            text: "Konuşurken <b>going to</b> çoğu zaman hızlıca <b>gonna</b> [gana] diye söylenir: <b>I'm gonna pack.</b> [aym gana pek] " +
              "Dizilerde, şarkılarda ve mesajlarda çok görürsün. Ama sınavda ya da resmî bir yazıda <b>going to</b> yaz."
          },

          {
            type: "note",
            title: "Tuzak: iki tane <span lang=\"en\">going</span>",
            text: "<b>I'm going to Paris.</b> → present continuous: “Paris'e <b>gidiyorum</b>.” (to + yer) " +
              "<br><b>I'm going to visit Paris.</b> → going to: “Paris'i <b>gezeceğim</b>.” (to + fiil) " +
              "<br><b>to</b>'dan sonra bir <b>yer</b> mi var, <b>fiil</b> mi? Farkı bu."
          },

          {
            type: "table",
            title: "Gelecek zaman kelimeleri",
            head: ["İngilizce", "Anlamı"],
            rows: [
              ["<b>tonight</b> [tınayt]", "bu gece, bu akşam"],
              ["<b>tomorrow</b> [tımorou]", "yarın"],
              ["<b>this</b> weekend / summer", "bu hafta sonu / bu yaz"],
              ["<b>next</b> week / month / year", "gelecek hafta / ay / yıl"],
              ["<b>in</b> two weeks", "iki hafta sonra"]
            ]
          },

          {
            type: "note",
            title: "Ayna gibi",
            text: "Geçmiş ile gelecek birbirinin aynası: <b>last week</b> ↔ <b>next week</b> · <b>two days ago</b> ↔ <b>in two days</b>. " +
              "Dikkat: <b>in</b> başa gelir, <b>ago</b> sona! <s>the next week</s> ✗ → <b>next week</b> ✓"
          },

          {
            type: "dialogue",
            title: "Diyalog: Yazın ne yapacaksın?",
            left: "deniz",
            lines: [
              { who: "emma", en: "Only two weeks! What are you going to do in the summer?", tr: "Sadece iki hafta kaldı! Yazın ne yapacaksın?" },
              { who: "deniz", en: "I'm going to visit my family in Izmir. I booked my ticket yesterday!", tr: "İzmir'de ailemi ziyaret edeceğim. Biletimi dün aldım!" },
              { who: "emma", en: "Lovely! Are you going to stay there all summer?", tr: "Ne güzel! Bütün yaz orada mı kalacaksın?" },
              { who: "deniz", en: "No, I'm not. I don't know yet. I'm going to play it by ear. And you?", tr: "Hayır. Henüz bilmiyorum. Duruma göre takılacağım. Ya sen?" },
              { who: "emma", en: "I'm going to go abroad for the first time. Spain!", tr: "İlk kez yurt dışına çıkacağım. İspanya!" },
              { who: "deniz", en: "Wow! Are you going to stay by the beach?", tr: "Vay! Sahile yakın mı kalacaksın?" },
              { who: "emma", en: "Yes, I am. But the hotel is expensive. I'm going to sleep on it.", tr: "Evet. Ama otel pahalı. Bir gece düşüneceğim." },
              { who: "marco", en: "Hi! Holiday plans? Lucky you. I'm not going to have a holiday. I'm going to work in my uncle's café.", tr: "Selam! Tatil planları mı? Şanslısınız. Ben tatil yapmayacağım. Amcamın kafesinde çalışacağım." },
              { who: "deniz", en: "Oh, Marco! Maybe he's going to give you a week off. Fingers crossed!", tr: "Ah, Marco! Belki sana bir hafta izin verir. Şans diliyorum!" },
              { who: "emma", en: "Look at the sky! It's going to rain. Let's go!", tr: "Gökyüzüne bak! Yağmur yağacak. Hadi gidelim!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsi <b>plan ve karar</b> hakkında. Üçünü diyalogda yakaladın mı?",
            items: [
              { en: "play it by ear", say: "pley it bay iır", tr: "plan yapmadan, duruma göre hareket etmek", ex: "We don't have a plan. We're going to play it by ear.", exTr: "Bir planımız yok. Duruma göre takılacağız." },
              { en: "sleep on it", say: "sliip on it", tr: "bir gece düşünmek, karar için zaman tanımak", ex: "It's a big decision. I'm going to sleep on it.", exTr: "Büyük bir karar. Bir gece düşüneceğim." },
              { en: "Fingers crossed!", say: "fingırz krost", tr: "Umarım! İnşallah! (şans dilerken)", ex: "My exam is tomorrow. Fingers crossed!", exTr: "Sınavım yarın. İnşallah iyi geçer!" },
              { en: "make up your mind", say: "meyk ap yor maynd", tr: "karar vermek", ex: "Tea or coffee? Make up your mind!", exTr: "Çay mı kahve mi? Karar ver artık!" },
              { en: "get cold feet", say: "get kould fiit", tr: "son anda korkup vazgeçmek, cesaretini kaybetmek", ex: "He's going to sing, but I think he's going to get cold feet.", exTr: "Şarkı söyleyecek ama bence son anda korkup vazgeçecek." }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "I ___ going to pack tonight.", options: ["am", "is", "are"], answer: "am" },
              { q: "They're going to ___ in a hotel.", options: ["stay", "stays", "stayed"], answer: "stay" },
              { q: "She ___ going to travel abroad.", options: ["isn't", "aren't", "doesn't"], answer: "isn't" },
              { q: "___ you going to book the tickets?", options: ["Do", "Are", "Did"], answer: "Are" },
              { q: "Is Tom going to come? – No, he ___.", options: ["isn't", "doesn't", "not"], answer: "isn't" },
              { q: "Look at those clouds! It ___ rain.", options: ["is going to", "goes to", "rains"], answer: "is going to" },
              { q: "Hangisi doğru?", options: ["I'm going to go to abroad.", "I'm going to go abroad.", "I go to abroad."], answer: "I'm going to go abroad." },
              { q: "iki hafta sonra", options: ["two weeks ago", "in two weeks", "next two weeks"], answer: "in two weeks" },
              { q: "“Bir gece düşüneceğim.”", options: ["I'm going to sleep on it.", "I'm going to get cold feet.", "Fingers crossed!"], answer: "I'm going to sleep on it." }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "<span lang=\"en\">going to</span> ile yaz", q: "I / visit / my grandma / tomorrow", a: "I'm going to visit my grandma tomorrow." },
              { task: "<span lang=\"en\">going to</span> ile yaz", q: "Emma / not / book / a hotel", a: "Emma isn't going to book a hotel." },
              { task: "Soru yap", q: "They're going to stay at the beach.", a: "Are they going to stay at the beach?" },
              { task: "Kısa cevap ver (✗)", q: "Are you going to travel abroad?", a: "No, I'm not.", why: "Kısa cevapta going to tekrar edilmez." },
              { task: "Soru kelimesiyle sor", q: "Cevap: “Two weeks.” (Ne kadar kalacaksın?)", a: "How long are you going to stay?" },
              { task: "İngilizceye çevir", q: "Bu yaz yurt dışına gideceğiz.", a: "We're going to go abroad this summer.", why: "abroad'dan önce to yok." },
              { task: "Tahmin yap", q: "Resim: kara bulutlar, şemsiyesi olmayan biri.", a: "It's going to rain! He's going to get wet.", why: "İşareti görüyoruz → going to ile tahmin." },
              { task: "Hatayı düzelt", q: "She going to pack her suitcase.", a: "She's going to pack her suitcase.", why: "is unutulmuş: am / is / are şart." },
              { task: "Hatayı düzelt", q: "We're going to visited Rome.", a: "We're going to visit Rome.", why: "going to'dan sonra fiil hep yalın." },
              { task: "Deyimle söyle", q: "Bilmiyorum, duruma göre takılacağım.", a: "I don't know. I'm going to play it by ear." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen tam cümleyle cevap ver. Sonra sen ona sor!",
            items: [
              { q: "What are you going to do this weekend?", tr: "Bu hafta sonu ne yapacaksın?", sample: "I'm going to meet my friends and watch a film." },
              { q: "What are you going to do tonight?", tr: "Bu akşam ne yapacaksın?", sample: "I'm going to cook and go to bed early." },
              { q: "Are you going to have a holiday this year?", tr: "Bu yıl tatil yapacak mısın?", sample: "Yes, I am. I'm going to go to Bodrum." },
              { q: "Where are you going to stay?", tr: "Nerede kalacaksın?", sample: "In a small hotel by the beach." },
              { q: "What are you going to pack in your suitcase?", tr: "Bavuluna ne koyacaksın?", sample: "Shorts, T-shirts, a hat and a good book!" },
              { q: "Look out of the window. What's the weather going to be like?", tr: "Pencereden bak. Hava nasıl olacak?", sample: "It's going to be sunny. / It's going to rain." }
            ]
          }
        ]
      },

      /* ---------------- 5. Ders: Future – will ---------------- */
      {
        title: "Sürpriz Parti – Will",
        summary: "Grammar: will / won't · I'll bring a cake! I won't tell anyone. Will you help me?",
        intro: "Cumartesi Tom'un doğum günü ve arkadaşları ona <strong>sürpriz parti</strong> hazırlıyor! " +
          "Herkes bir şey üstleniyor: <b>I'll bring the cake! I'll invite Sam!</b> İşte <strong>will</strong>: anında verilen kararların, " +
          "tekliflerin, sözlerin ve tahminlerin kelimesi. Üstelik İngilizcenin en kolay yapılarından biri!",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>parti hazırlığı</b> için. Bir parti düzenlerken bunların hepsine ihtiyacın olacak!",
            items: [
              { kind: "fiil", en: "invite", say: "invayt", tr: "davet etmek", ex: "I'll invite all my friends.", exTr: "Bütün arkadaşlarımı davet edeceğim." },
              { kind: "fiil", en: "bring", say: "bring", tr: "getirmek", ex: "Can you bring some music?", exTr: "Biraz müzik getirebilir misin?" },
              { kind: "fiil", en: "borrow", say: "borou", tr: "ödünç almak", ex: "Can I borrow your pen?", exTr: "Kalemini ödünç alabilir miyim?" },
              { kind: "fiil", en: "lend", say: "lend", tr: "ödünç vermek", ex: "I'll lend you my umbrella.", exTr: "Sana şemsiyemi ödünç vereyim." },
              { kind: "fiil", en: "carry", say: "keri", tr: "taşımak", ex: "This box is heavy. I'll carry it.", exTr: "Bu kutu ağır. Ben taşırım." },
              { kind: "fiil", en: "promise", say: "promis", tr: "söz vermek", ex: "I promise!", exTr: "Söz veriyorum!" },
              { kind: "fiil", en: "decide", say: "disayd", tr: "karar vermek", ex: "We decided to have a party.", exTr: "Parti vermeye karar verdik." },
              { kind: "isim", en: "guest", say: "gest", tr: "misafir, konuk", ex: "We'll have twenty guests!", exTr: "Yirmi misafirimiz olacak!" },
              { kind: "isim", en: "present", say: "prezınt", tr: "hediye", ex: "What's his birthday present?", exTr: "Doğum günü hediyesi ne?" },
              { kind: "isim", en: "surprise", say: "sırprayz", tr: "sürpriz", ex: "It's a surprise. Don't tell Tom!", exTr: "Bu bir sürpriz. Tom'a söyleme!" }
            ]
          },

          {
            type: "note",
            title: "Kelime ipucu: borrow mu, lend mi?",
            text: "Türkçede ikisi de “ödünç”, ama yön farklı! <b>borrow</b> = senden <b>bana</b> gelir (ödünç <b>almak</b>). " +
              "<b>lend</b> = benden <b>sana</b> gider (ödünç <b>vermek</b>). " +
              "<br><b>Can I borrow your pen?</b> = <b>Can you lend me your pen?</b> (İkisi de: Kalemini bana verir misin?)"
          },

          {
            type: "note",
            title: "Dünyanın en kolay formülü",
            text: "<b>will + yalın fiil</b>. Bu kadar! Herkes için aynı: <b>I will, she will, they will</b>. Şapka yok, -ed yok, am/is/are yok. " +
              "<br>Konuşurken hep kısaltılır: <b>I'll</b> [ayl] · <b>you'll</b> [yul] · <b>he'll</b> [hil] · <b>she'll</b> [şil] · <b>it'll</b> [itıl] · <b>we'll</b> [wil] · <b>they'll</b> [deyl]"
          },

          {
            type: "table",
            title: "Olumlu, olumsuz, soru",
            head: ["", "Örnek", "Anlamı"],
            rows: [
              ["Olumlu", "I<b>'ll</b> bring a cake.", "Bir pasta getiririm."],
              ["Olumsuz", "I <b>won't</b> tell anyone.", "Kimseye söylemem."],
              ["Soru", "<b>Will</b> you help me?", "Bana yardım eder misin?"],
              ["Kısa cevap", "Yes, I <b>will</b>. / No, I <b>won't</b>.", "Evet. / Hayır."]
            ]
          },

          {
            type: "note",
            title: "Tuzak: won't ≠ want",
            text: "<b>won't</b> = will not, okunuşu [wount]. <b>want</b> = istemek, okunuşu [wont]. " +
              "<br><b>I won't go.</b> [ay wount gou] = Gitmeyeceğim. · <b>I want to go.</b> [ay wont tu gou] = Gitmek istiyorum. " +
              "<br>Ağzını yuvarla ve “ou” de: <b>wount</b>! Yoksa tam tersini söylersin."
          },

          {
            type: "table",
            title: "will ne zaman kullanılır?",
            intro: "Beş durum var, hepsini parti hazırlığında göreceksin:",
            head: ["Durum", "Örnek", "Anlamı"],
            wrap: true,
            rows: [
              ["1. Anlık karar (şu an karar verdin)", "The phone's ringing. – I<b>'ll</b> get it!", "Telefon çalıyor. – Ben bakarım!"],
              ["2. Teklif", "Your bag looks heavy. I<b>'ll</b> carry it.", "Çantan ağır görünüyor. Ben taşıyayım."],
              ["3. Söz", "I<b>'ll</b> call you tonight. I promise!", "Bu akşam seni ararım. Söz!"],
              ["4. Rica", "<b>Will</b> you lend me your phone?", "Telefonunu bana ödünç verir misin?"],
              ["5. Tahmin (fikrin)", "I think it<b>'ll</b> be a great party.", "Bence harika bir parti olacak."]
            ]
          },

          {
            type: "note",
            title: "Fikir söylerken",
            text: "Tahminlerde <b>I think</b> (bence), <b>probably</b> [probıbli] (muhtemelen) ve <b>maybe</b> (belki) çok kullanılır: " +
              "<b>Maybe it'll rain.</b> · <b>He'll probably come.</b> " +
              "<br>Olumsuz fikirde İngilizler <b>think</b>'i olumsuz yapar: <b>I don't think he'll come.</b> ✓ (<s>I think he won't come</s> pek doğal değil.)"
          },

          {
            type: "table",
            title: "will mi, going to mu?",
            intro: "En kolay test: <b>Karar ne zaman verildi?</b> Önceden verildiyse <b>going to</b>, şu anda veriliyorsa <b>will</b>.",
            head: ["", "<span lang=\"en\">going to</span>", "<span lang=\"en\">will</span>"],
            wrap: true,
            rows: [
              ["Karar", "Önceden verildi: <b>We're going to have</b> a party on Saturday.", "Şimdi veriliyor: Great! <b>I'll bring</b> a cake!"],
              ["Tahmin", "İşaret var: Look at the sky! <b>It's going to rain.</b>", "Sadece fikrin: I think <b>it'll rain</b> tomorrow."]
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog: Pssst! Sürpriz parti",
            left: "deniz",
            lines: [
              { who: "emma", en: "Listen! It's Tom's birthday on Saturday. We're going to have a surprise party for him.", tr: "Dinleyin! Cumartesi Tom'un doğum günü. Ona sürpriz parti yapacağız." },
              { who: "deniz", en: "Great idea! I'll make a chocolate cake.", tr: "Harika fikir! Ben çikolatalı pasta yaparım." },
              { who: "marco", en: "And I'll bring the music. I'll borrow my uncle's speakers.", tr: "Ben de müziği getiririm. Amcamın hoparlörlerini ödünç alırım." },
              { who: "emma", en: "Perfect. Who will invite the guests?", tr: "Mükemmel. Misafirleri kim davet edecek?" },
              { who: "deniz", en: "I will. But Marco, it's a surprise. Keep it under your hat!", tr: "Ben ederim. Ama Marco, bu bir sürpriz. Sakın kimseye söyleme!" },
              { who: "marco", en: "Of course! I won't tell anyone. Cross my heart!", tr: "Tabii ki! Kimseye söylemem. Yemin ederim!" },
              { who: "deniz", en: "Hmm… Marco can't keep a secret. I'll believe it when I see it!", tr: "Hmm… Marco sır tutamaz. Görmeden inanmam!" },
              { who: "emma", en: "Ha ha! What about a present? I think he'll love a new football.", tr: "Ha ha! Peki ya hediye? Bence yeni bir futbol topuna bayılır." },
              { who: "marco", en: "Shh! Tom's coming!", tr: "Şşş! Tom geliyor!" },
              { who: "tom", en: "Hi, guys! What are you talking about?", tr: "Selam, millet! Ne konuşuyorsunuz?" },
              { who: "marco", en: "Nothing! We aren't talking about a party!", tr: "Hiçbir şey! Parti hakkında konuşmuyoruz!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Söz, sır ve gelecek hakkında. İkisinin içinde <b>will</b> saklı!",
            items: [
              { en: "Cross my heart!", say: "kros may hart", tr: "Yemin ederim! Söz!", ex: "I won't be late again. Cross my heart!", exTr: "Bir daha geç kalmayacağım. Söz!" },
              { en: "keep it under your hat", say: "kiip it andır yor het", tr: "bir şeyi sır olarak saklamak", ex: "It's a secret, so keep it under your hat.", exTr: "Bu bir sır, o yüzden kimseye söyleme." },
              { en: "I'll believe it when I see it.", say: "ayl biliiv it wen ay sii it", tr: "Görmeden inanmam.", ex: "Tom says he'll cook for us. I'll believe it when I see it!", exTr: "Tom bize yemek yapacağını söylüyor. Görmeden inanmam!" },
              { en: "Time will tell.", say: "taym wil tel", tr: "Zaman gösterecek.", ex: "Will they be happy together? Time will tell.", exTr: "Birlikte mutlu olacaklar mı? Zaman gösterecek." },
              { en: "give someone a hand", say: "giv samwan ı hend", tr: "birine yardım etmek, el vermek", ex: "That box looks heavy. I'll give you a hand.", exTr: "O kutu ağır görünüyor. Sana yardım edeyim." }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "I think she ___ like the present.", options: ["will", "wills", "is will"], answer: "will" },
              { q: "Don't worry. I ___ tell anyone.", options: ["want", "won't", "willn't"], answer: "won't" },
              { q: "It's cold in here. – I ___ close the window.", options: ["'ll", "'m going to", "will to"], answer: "'ll" },
              { q: "___ you lend me your bike?", options: ["Do", "Will", "Are"], answer: "Will" },
              { q: "Will you come to the party? – Yes, I ___.", options: ["will", "'ll", "do"], answer: "will" },
              { q: "Look at that man! He ___ fall!", options: ["will", "is going to", "won't"], answer: "is going to" },
              { q: "Can I ___ your umbrella?", options: ["borrow", "lend"], answer: "borrow" },
              { q: "Bence gelmeyecek.", options: ["I don't think he'll come.", "I think he don't come.", "I won't think he comes."], answer: "I don't think he'll come." },
              { q: "“Zaman gösterecek.”", options: ["Time will tell.", "Cross my heart!", "Give me a hand."], answer: "Time will tell." }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "Teklif et", q: "Arkadaşının bavulu çok ağır.", a: "I'll carry it for you. / I'll give you a hand." },
              { task: "Söz ver", q: "Annene her gün arayacağına söz ver.", a: "I'll call you every day. I promise!" },
              { task: "Anlık karar ver", q: "Kapı çalıyor!", a: "I'll get it! / I'll open it!" },
              { task: "Olumsuz yap", q: "She'll invite Sam.", a: "She won't invite Sam." },
              { task: "Soru yap", q: "They'll bring a present.", a: "Will they bring a present?" },
              { task: "Kısa cevap ver (✗)", q: "Will it rain tomorrow?", a: "No, it won't.", why: "won't [wount], want değil!" },
              { task: "İngilizceye çevir", q: "Bence harika bir parti olacak.", a: "I think it'll be a great party." },
              { task: "Hatayı düzelt", q: "I will to help you.", a: "I'll help you.", why: "will'den sonra to yok, fiil yalın." },
              { task: "Hatayı düzelt", q: "Can you borrow me your pen?", a: "Can you lend me your pen?", why: "Bana vermek = lend. Almak = borrow." },
              { task: "<span lang=\"en\">will</span> mı, <span lang=\"en\">going to</span> mu?", q: "A: We need milk! B: OK, I ___ (buy) some.", a: "OK, I'll buy some.", why: "B kararı o anda veriyor → will." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen tam cümleyle cevap ver. Sonra sen ona sor!",
            items: [
              { q: "We're going to have a class party. What will you bring?", tr: "Sınıf partisi yapacağız. Sen ne getirirsin?", sample: "I'll bring some cookies and drinks." },
              { q: "Who will you invite to your next birthday?", tr: "Bir sonraki doğum gününe kimi davet edeceksin?", sample: "I'll invite my family and my best friends." },
              { q: "Do you think it'll rain tomorrow?", tr: "Sence yarın yağmur yağacak mı?", sample: "I don't think it'll rain. It'll probably be sunny." },
              { q: "What will the world be like in 2050?", tr: "2050'de dünya nasıl olacak?", sample: "I think people will live on Mars. Cars will fly!" },
              { q: "Make a promise to your teacher!", tr: "Öğretmenine bir söz ver!", sample: "I'll do my homework every day. Cross my heart!" },
              { q: "Your friend can't find her keys. What do you say?", tr: "Arkadaşın anahtarlarını bulamıyor. Ne dersin?", sample: "Don't worry, I'll help you. I'll give you a hand!" }
            ]
          }
        ]
      },

      /* ---------------- 6. Ders: Present continuous (A2) ---------------- */
      {
        title: "Bu Aralar Neler Yapıyorsun? – Present Continuous",
        summary: "Grammar: present continuous+ · I'm looking for a flat these days. I'm meeting Sam on Friday.",
        intro: "<b>I'm drinking coffee</b>, <b>It's raining</b>… Present continuous'ı A1'den tanıyorsun: <b>şu anda</b> olan şeyler. " +
          "Ama bu zamanın <strong>üç gizli görevi</strong> daha var! Bu derste <b>bu aralar</b> süren durumları, " +
          "takvime yazılmış <b>gelecek randevuları</b> ve <b>değişen</b> şeyleri anlatmayı öğreneceksin. Bir de -ing'den hoşlanmayan fiiller var…",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>hayattaki değişiklikler</b> hakkında: yeni ev, yeni iş, yeni hedefler.",
            items: [
              { kind: "fiil", en: "learn", say: "lörn", tr: "öğrenmek", ex: "I'm learning to drive.", exTr: "Araba kullanmayı öğreniyorum." },
              { kind: "fiil", en: "practise", say: "praktis", tr: "pratik yapmak, çalışmak", ex: "I practise English every day.", exTr: "Her gün İngilizce pratik yaparım." },
              { kind: "fiil", en: "improve", say: "impruuv", tr: "gelişmek, geliştirmek", ex: "Your English is improving!", exTr: "İngilizcen gelişiyor!" },
              { kind: "fiil", en: "move", say: "muuv", tr: "taşınmak; hareket etmek", ex: "We're moving to a new flat.", exTr: "Yeni bir daireye taşınıyoruz." },
              { kind: "fiil", en: "share", say: "şeır", tr: "paylaşmak", ex: "I share a room with my sister.", exTr: "Kız kardeşimle aynı odayı paylaşıyorum." },
              { kind: "fiil", en: "look for", say: "luk for", tr: "aramak (bulmaya çalışmak)", ex: "What are you looking for?", exTr: "Ne arıyorsun?" },
              { kind: "fiil", en: "save", say: "seyv", tr: "(para) biriktirmek", ex: "She's saving money for a car.", exTr: "Araba için para biriktiriyor." },
              { kind: "fiil", en: "try", say: "tray", tr: "denemek, çalışmak", ex: "Try this cake!", exTr: "Bu pastayı dene!" },
              { kind: "isim", en: "flat", say: "flet", tr: "daire (apartman dairesi)", ex: "My flat is small but nice.", exTr: "Dairem küçük ama güzel." },
              { kind: "isim", en: "job", say: "cob", tr: "iş (meslek, çalışılan yer)", ex: "Sam has a new job.", exTr: "Sam'in yeni bir işi var." }
            ]
          },

          {
            type: "note",
            title: "Hatırla: A1'deki formül",
            text: "<b>am / is / are + fiil-ing</b> → <b>I'm reading.</b> · <b>She isn't sleeping.</b> · <b>Are they working?</b> " +
              "<br>Yazım: dance → danc<b>ing</b> · swim → swi<b>mming</b>. Hepsini biliyorsun; şimdi yeni görevlere geçelim!"
          },

          {
            type: "table",
            title: "Görev 1: Bu aralar (geçici durumlar)",
            intro: "Tam şu saniyede olmasa bile, <b>bu günlerde</b> süren ve <b>bir gün bitecek</b> şeyler. İpucu kelimeler: <b>these days, this week, this month, at the moment</b>.",
            head: ["Örnek", "Anlamı"],
            rows: [
              ["I<b>'m looking for</b> a new job <b>these days</b>.", "Bu aralar yeni bir iş arıyorum."],
              ["Tom <b>is learning</b> to drive <b>this month</b>.", "Tom bu ay araba kullanmayı öğreniyor."],
              ["We<b>'re saving</b> money for a holiday.", "Tatil için para biriktiriyoruz."],
              ["I<b>'m staying</b> with my aunt <b>at the moment</b>.", "Şu sıralar teyzemde kalıyorum."]
            ]
          },

          {
            type: "note",
            title: "Kalıcı mı, geçici mi?",
            text: "<b>I live in Izmir.</b> → Orada yaşıyorum, hayatım orada (kalıcı → present simple). " +
              "<br><b>I'm living in London this year.</b> → Bu yıl Londra'dayım, sonra döneceğim (geçici → present continuous). " +
              "<br>Aynı fiil, iki farklı his!"
          },

          {
            type: "table",
            title: "Görev 2: Gelecek randevular",
            intro: "Takvime yazdığın, <b>saati ve yeri belli</b>, genelde <b>başka biriyle</b> ayarladığın planlar. Cümlede mutlaka bir <b>gelecek zaman kelimesi</b> olur.",
            head: ["Örnek", "Anlamı"],
            rows: [
              ["I<b>'m meeting</b> Sam <b>at six tomorrow</b>.", "Yarın saat altıda Sam'le buluşuyorum."],
              ["We<b>'re moving</b> to a new flat <b>next week</b>.", "Gelecek hafta yeni bir daireye taşınıyoruz."],
              ["<b>What are you doing on Saturday</b>?", "Cumartesi ne yapıyorsun?"],
              ["She<b>'s flying</b> to Izmir <b>on Monday</b>.", "Pazartesi İzmir'e uçuyor."]
            ]
          },

          {
            type: "note",
            title: "Türkçede de aynısı var!",
            text: "Türkçede de “Yarın Sam'le buluşu<b>yorum</b>” deriz, “buluşacağım” demeyiz bile. İngilizce de aynı! " +
              "<br><b>going to</b> ile farkı: <b>I'm going to visit Rome</b> = niyetim, kararım. <b>I'm visiting Rome on Friday</b> = bilet alındı, otel ayarlandı, takvimde yazıyor!"
          },

          {
            type: "table",
            title: "Görev 3: Değişen şeyler",
            intro: "Yavaş yavaş değişen durumlar. En çok <b>get + sıfat</b> ile kullanılır: <b>get better</b> (iyileşmek), <b>get colder</b> (soğumak).",
            head: ["Örnek", "Anlamı"],
            rows: [
              ["Your English <b>is getting better</b>!", "İngilizcen gittikçe iyileşiyor!"],
              ["It<b>'s getting</b> cold. Winter is coming.", "Hava soğuyor. Kış geliyor."],
              ["London <b>is getting</b> more expensive.", "Londra gittikçe pahalılaşıyor."],
              ["My cooking <b>is improving</b>.", "Yemek yapmam gelişiyor."]
            ]
          },

          {
            type: "table",
            title: "-ing'den hoşlanmayan fiiller",
            intro: "Bazı fiiller bir <b>hareketi</b> değil, bir <b>duyguyu, isteği ya da bilgiyi</b> anlatır. Bunlar şu anda olsa bile <b>-ing almaz</b>!",
            head: ["Grup", "Fiiller", "Örnek"],
            wrap: true,
            rows: [
              ["Duygu", "like, love, hate", "I <b>love</b> this song! (<s>I'm loving</s>)"],
              ["İstek", "want, need", "I <b>need</b> help now. (<s>I'm needing</s>)"],
              ["Bilgi, düşünce", "know, understand, remember", "Sorry, I don't <b>understand</b>. (<s>I'm not understanding</s>)"]
            ]
          },

          {
            type: "note",
            title: "Kolay test",
            text: "Kendine sor: <b>Bunu bir video kamerayla çekebilir miyim?</b> Koşmak, pişirmek, okumak → evet, hareket var → <b>-ing</b> olur. " +
              "Bilmek, istemek, sevmek → kameraya çekilmez, kafanın içinde → <b>-ing almaz</b>."
          },

          {
            type: "table",
            title: "Hepsi bir arada: simple mı, continuous mı?",
            head: ["<span lang=\"en\">Present simple</span>", "<span lang=\"en\">Present continuous</span>"],
            wrap: true,
            rows: [
              ["Her zaman, alışkanlık: <b>I work</b> in a bank.", "Şu an / bu aralar: <b>I'm working</b> at home this week."],
              ["Kalıcı: <b>She lives</b> in Rome.", "Geçici: <b>She's staying</b> in a hotel."],
              ["Program, tarife: The train <b>leaves</b> at 8.", "Kişisel randevu: <b>I'm meeting</b> Tom at 8."],
              ["Duygu, bilgi: <b>I know. I like it.</b>", "—"]
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog: Kafede eski bir dost",
            left: "deniz",
            lines: [
              { who: "sam", en: "Deniz! Long time no see! What are you doing these days?", tr: "Deniz! Görüşmeyeli uzun zaman oldu! Bu aralar neler yapıyorsun?" },
              { who: "deniz", en: "Hi, Sam! I'm looking for a new flat. I'm sharing a flat with two girls, but it's really small.", tr: "Selam, Sam! Yeni bir daire arıyorum. İki kızla aynı daireyi paylaşıyorum ama çok küçük." },
              { who: "sam", en: "I know a nice flat near here. And guess what? I'm learning to drive!", tr: "Buralarda güzel bir daire biliyorum. Bil bakalım ne oldu? Araba kullanmayı öğreniyorum!" },
              { who: "deniz", en: "Really? Are you saving money for a car?", tr: "Gerçekten mi? Araba için para mı biriktiriyorsun?" },
              { who: "sam", en: "Yes, I am. I'm working here in the mornings and in a shop in the evenings. I'm burning the midnight oil!", tr: "Evet. Sabahları burada, akşamları bir dükkânda çalışıyorum. Gece yarılarına kadar çalışıyorum!" },
              { who: "deniz", en: "Wow! Are you free on Friday? Let's have dinner.", tr: "Vay! Cuma boş musun? Akşam yemeği yiyelim." },
              { who: "sam", en: "Sorry, I'm meeting my driving teacher on Friday. What about Sunday?", tr: "Kusura bakma, cuma direksiyon hocamla buluşuyorum. Pazara ne dersin?" },
              { who: "deniz", en: "Sunday's perfect. I'm not doing anything.", tr: "Pazar harika. Hiçbir şey yapmıyorum." },
              { who: "sam", en: "Great! Hey, your English is getting really good!", tr: "Süper! Hey, İngilizcen gerçekten iyileşiyor!" },
              { who: "deniz", en: "Thanks! I'm practising every day.", tr: "Teşekkürler! Her gün pratik yapıyorum." }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsi <b>yoğun ve değişen bir hayat</b> hakkında. Çoğu present continuous ile çok sık söylenir.",
            items: [
              { en: "burn the midnight oil", say: "börn dı midnayt oyl", tr: "gece yarılarına kadar çalışmak", ex: "I have exams. I'm burning the midnight oil.", exTr: "Sınavlarım var. Gece yarılarına kadar çalışıyorum." },
              { en: "be up to my ears", say: "bi ap tu may iırz", tr: "(işe) gömülmüş olmak, gırtlağına kadar batmak", ex: "Sorry, I'm up to my ears in work this week.", exTr: "Kusura bakma, bu hafta işe gömülmüş durumdayım." },
              { en: "learn the ropes", say: "lörn dı roups", tr: "işin inceliklerini öğrenmek", ex: "It's my first week. I'm still learning the ropes.", exTr: "İlk haftam. Hâlâ işi öğreniyorum." },
              { en: "go with the flow", say: "gou wid dı flou", tr: "akışına bırakmak", ex: "I don't make plans. I just go with the flow.", exTr: "Plan yapmam. Akışına bırakırım." },
              { en: "keep an eye on", say: "kiip ın ay on", tr: "göz kulak olmak", ex: "I'm keeping an eye on my neighbour's cat this week.", exTr: "Bu hafta komşumun kedisine göz kulak oluyorum." }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "I ___ for a new job these days.", options: ["look", "'m looking", "looks"], answer: "'m looking" },
              { q: "She usually ___ the bus, but this week she's walking.", options: ["catches", "is catching", "catch"], answer: "catches" },
              { q: "We ___ to a new flat next Saturday.", options: ["move", "'re moving", "moved"], answer: "'re moving" },
              { q: "What ___ you doing tomorrow evening?", options: ["do", "are", "will"], answer: "are" },
              { q: "Sorry, I ___ the question.", options: ["don't understand", "'m not understanding"], answer: "don't understand" },
              { q: "I ___ this song!", options: ["love", "'m loving"], answer: "love" },
              { q: "Winter is coming. It ___ colder.", options: ["gets", "'s getting", "get"], answer: "'s getting" },
              { q: "Hangisi geçici bir durum?", options: ["I live in Izmir.", "I'm living in London this year."], answer: "I'm living in London this year." },
              { q: "“Akışına bırakırım.”", options: ["I go with the flow.", "I learn the ropes.", "I keep an eye on it."], answer: "I go with the flow." }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "Bu aralar ne yapıyor?", q: "Tom / learn / to drive / this month", a: "Tom is learning to drive this month." },
              { task: "Randevu cümlesi yap", q: "I / meet / Emma / at five tomorrow", a: "I'm meeting Emma at five tomorrow." },
              { task: "Soru yap", q: "You're doing something on Saturday. (What…?)", a: "What are you doing on Saturday?" },
              { task: "Olumsuz yap", q: "We're moving next month.", a: "We aren't moving next month." },
              { task: "Doğru zamanı seç", q: "I usually ___ (work) at the office, but today I ___ (work) at home.", a: "I usually work at the office, but today I'm working at home.", why: "usually → alışkanlık; today → şu an, geçici." },
              { task: "Hatayı düzelt", q: "I'm knowing the answer.", a: "I know the answer.", why: "know bilgi fiili: -ing almaz." },
              { task: "Hatayı düzelt", q: "She's wanting a new flat.", a: "She wants a new flat.", why: "want istek fiili: -ing almaz." },
              { task: "İngilizceye çevir", q: "İngilizcem gittikçe iyileşiyor!", a: "My English is getting better! / My English is improving!" },
              { task: "İngilizceye çevir", q: "Bu aralar para biriktiriyorum.", a: "I'm saving money these days." },
              { task: "Deyimle söyle", q: "Bu hafta işe gömülmüş durumdayım.", a: "I'm up to my ears in work this week." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen tam cümleyle cevap ver. Sonra sen ona sor!",
            items: [
              { q: "What are you doing these days?", tr: "Bu aralar neler yapıyorsun?", sample: "I'm learning English and I'm looking for a new job." },
              { q: "What are you doing this weekend?", tr: "Bu hafta sonu ne yapıyorsun?", sample: "I'm meeting my friends on Saturday." },
              { q: "Are you saving money for something?", tr: "Bir şey için para biriktiriyor musun?", sample: "Yes, I am. I'm saving money for a holiday." },
              { q: "What is getting better in your life?", tr: "Hayatında neler iyiye gidiyor?", sample: "My English is getting better!" },
              { q: "What do you usually do on Sundays? And this Sunday?", tr: "Pazarları genellikle ne yaparsın? Peki bu pazar?", sample: "I usually sleep late, but this Sunday I'm visiting my grandma." },
              { q: "Are you up to your ears in work this week?", tr: "Bu hafta işe gömülmüş durumda mısın?", sample: "Yes, I am! I'm burning the midnight oil." }
            ]
          }
        ]
      },

      /* ---------------- 7. Ders: Present perfect ---------------- */
      {
        title: "Hiç… Yaptın Mı? – Present Perfect",
        summary: "Grammar: present perfect · Have you ever climbed a mountain? I've just finished. I haven't…yet.",
        intro: "<b>Hiç dağa tırmandın mı? Hiç suşi yedin mi?</b> İngilizler bu soruları sorarken özel bir zaman kullanır: <strong>present perfect</strong>. " +
          "Türkçede tam karşılığı yok, o yüzden ilk başta biraz garip gelebilir. Ama bir sırrı var: <b>ne zaman</b> olduğu önemli değil, " +
          "<b>şu an</b> için ne anlama geldiği önemli. Bugün Deniz ile Marco “hayatta yapılacaklar listesi” hazırlıyor!",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>macera ve deneyim</b> hakkında. Hayatta yapılacaklar listen için ihtiyacın olan kelimeler!",
            items: [
              { kind: "isim", en: "experience", say: "ikspiıriıns", tr: "deneyim, tecrübe", ex: "It was a great experience.", exTr: "Harika bir deneyimdi." },
              { kind: "isim", en: "adventure", say: "ıdvençır", tr: "macera", ex: "Our trip was a real adventure!", exTr: "Gezimiz tam bir maceraydı!" },
              { kind: "isim", en: "dream", say: "driim", tr: "hayal, rüya", ex: "My dream is to see Japan.", exTr: "Hayalim Japonya'yı görmek." },
              { kind: "isim", en: "mountain", say: "mauntın", tr: "dağ", ex: "We climbed a mountain.", exTr: "Bir dağa tırmandık." },
              { kind: "isim", en: "island", say: "aylınd", tr: "ada", ex: "Have you been to a Greek island?", exTr: "Hiç bir Yunan adasına gittin mi?" },
              { kind: "fiil", en: "climb", say: "klaym", tr: "tırmanmak", ex: "Can you climb that tree?", exTr: "O ağaca tırmanabilir misin?" },
              { kind: "fiil", en: "explore", say: "iksplor", tr: "keşfetmek, gezip görmek", ex: "We explored the old city.", exTr: "Eski şehri keşfettik." },
              { kind: "fiil", en: "fall – fell – fallen", say: "fol – fel – folın", tr: "düşmek", ex: "I fell off my bike.", exTr: "Bisikletten düştüm." },
              { kind: "sıfat", en: "famous", say: "feymıs", tr: "ünlü", ex: "He's a famous singer.", exTr: "O ünlü bir şarkıcı." },
              { kind: "sıfat", en: "scared", say: "skeırd", tr: "korkmuş", ex: "I'm scared of dogs.", exTr: "Köpeklerden korkarım." }
            ]
          },

          {
            type: "note",
            title: "Sihirli köprü",
            text: "Present perfect, <b>geçmiş</b> ile <b>şimdi</b> arasında bir köprüdür. Bir şey geçmişte oldu, ama biz onun <b>bugünkü sonucuyla</b> ilgileniyoruz. " +
              "<br><b>I've lost my keys.</b> → Anahtarlarımı kaybettim (ve şu an eve giremiyorum!). " +
              "<br><b>I've been to London.</b> → Londra'ya gittim (yani Londra'yı biliyorum, bu benim bir deneyimim)."
          },

          {
            type: "note",
            title: "Formül",
            text: "<b>have / has + fiilin 3. hâli</b> (past participle) " +
              "<br><b>I, you, we, they → have</b> ('ve) · <b>he, she, it → has</b> ('s) " +
              "<br><b>I've finished.</b> [ayv finişt] · <b>She's finished.</b> Dikkat: burada <b>she's</b> = she <b>has</b>, she is değil!"
          },

          {
            type: "table",
            title: "Fiilin 3. hâli",
            intro: "Kurallı fiillerde kolay: 3. hâl, geçmiş hâliyle <b>aynı</b> (-ed). Kuralsızlarda ise bazen yine aynı, bazen farklı. En önemlileri:",
            head: ["Fiil", "Geçmiş", "3. hâl", "Anlamı"],
            rows: [
              ["work", "worked", "<b>worked</b>", "çalışmak"],
              ["buy / meet / lose", "bought / met / lost", "<b>bought / met / lost</b>", "aynı kalanlar"],
              ["be", "was / were", "<b>been</b> [biin]", "olmak, bulunmak"],
              ["go", "went", "<b>gone</b> [gon]", "gitmek"],
              ["see", "saw", "<b>seen</b> [siin]", "görmek"],
              ["eat", "ate", "<b>eaten</b> [iitın]", "yemek"],
              ["do", "did", "<b>done</b> [dan]", "yapmak"],
              ["take", "took", "<b>taken</b> [teykın]", "almak"],
              ["break / forget", "broke / forgot", "<b>broken / forgotten</b>", "kırmak / unutmak"],
              ["fly / drink", "flew / drank", "<b>flown / drunk</b>", "uçmak / içmek"]
            ]
          },

          {
            type: "table",
            title: "Olumlu, olumsuz, soru",
            head: ["", "Örnek", "Anlamı"],
            rows: [
              ["Olumlu", "I<b>'ve seen</b> this film.", "Bu filmi gördüm."],
              ["Olumsuz", "She <b>hasn't seen</b> it.", "O görmedi."],
              ["Soru", "<b>Have</b> you <b>seen</b> it?", "Sen gördün mü?"],
              ["Kısa cevap", "Yes, I <b>have</b>. / No, I <b>haven't</b>.", "Evet. / Hayır."]
            ]
          },

          {
            type: "table",
            title: "Kullanım 1: Deneyimler – ever / never",
            intro: "Hayatın boyunca <b>bir kere bile</b> yaptın mı? Ne zaman olduğu önemli değil. <b>ever</b> [evır] = hiç (soruda), <b>never</b> = hiç, asla (olumsuz).",
            head: ["Örnek", "Anlamı"],
            rows: [
              ["<b>Have</b> you <b>ever climbed</b> a mountain?", "Hiç dağa tırmandın mı?"],
              ["I<b>'ve never eaten</b> sushi.", "Hiç suşi yemedim."],
              ["She<b>'s been</b> to Italy three times.", "İtalya'ya üç kez gitti."],
              ["Marco <b>has met</b> a famous footballer!", "Marco ünlü bir futbolcuyla tanıştı!"]
            ]
          },

          {
            type: "note",
            title: "been mi, gone mu?",
            text: "<b>She's been to Paris.</b> → Paris'e gitti ve <b>geri döndü</b>. (Deneyim) " +
              "<br><b>She's gone to Paris.</b> → Paris'e gitti, <b>hâlâ orada</b>! (Şu an burada yok) " +
              "<br>Deneyimden bahsederken hep <b>been</b> kullan: <b>Have you ever been to London?</b>"
          },

          {
            type: "table",
            title: "Kullanım 2: Yeni haberler – just, already, yet",
            intro: "Az önce olan ve <b>şu an</b> önemli olan şeyler. Bu üç kelime çok işe yarar:",
            head: ["Kelime", "Yeri", "Örnek"],
            wrap: true,
            rows: [
              ["<b>just</b> [cast] = az önce, yeni", "have ile fiilin arası", "I<b>'ve just</b> finished my homework!"],
              ["<b>already</b> [olredi] = çoktan, zaten", "have ile fiilin arası", "We<b>'ve already</b> eaten, thanks."],
              ["<b>yet</b> [yet] = henüz (olumsuz) / daha (soru)", "cümlenin sonu", "I <b>haven't</b> packed <b>yet</b>. · <b>Have</b> you finished <b>yet</b>?"]
            ]
          },

          {
            type: "table",
            title: "Present perfect mi, past simple mı?",
            intro: "Altın kural: Cümlede <b>ne zaman</b> olduğu belli mi (yesterday, last year, in 2020, two days ago)? O zaman <b>past simple</b>!",
            head: ["<span lang=\"en\">Present perfect</span>", "<span lang=\"en\">Past simple</span>"],
            wrap: true,
            rows: [
              ["Zaman yok, deneyim: I<b>'ve been</b> to Rome.", "Zaman belli: I <b>went</b> to Rome <b>in 2022</b>."],
              ["Sonuç şu an önemli: I<b>'ve lost</b> my phone!", "Hikâye anlatıyorum: I <b>lost</b> it <b>yesterday</b> in a café."],
              ["Soru: <b>Have</b> you ever <b>tried</b> sushi?", "Ayrıntı: <b>When did</b> you <b>try</b> it?"]
            ]
          },

          {
            type: "note",
            title: "Gerçek bir sohbet böyle akar",
            text: "Sohbet <b>present perfect</b> ile açılır, ayrıntılara geçince <b>past simple</b>'a döner: " +
              "<br>– <b>Have you ever been</b> to Scotland? – Yes, I <b>have</b>. " +
              "<br>– When <b>did</b> you <b>go</b>? – I <b>went</b> last summer. It <b>was</b> amazing! " +
              "<br>Tuzak: <s>I've seen him yesterday.</s> ✗ → <b>I saw him yesterday.</b> ✓"
          },

          {
            type: "dialogue",
            title: "Diyalog: Hayatta yapılacaklar listesi",
            left: "deniz",
            lines: [
              { who: "deniz", en: "Marco, I'm writing my bucket list. Have you ever climbed a mountain?", tr: "Marco, hayatta yapılacaklar listemi yazıyorum. Hiç dağa tırmandın mı?" },
              { who: "marco", en: "Yes, I have! I climbed Mount Etna two years ago. It was a real adventure.", tr: "Evet, tırmandım! İki yıl önce Etna Yanardağı'na tırmandım. Tam bir maceraydı." },
              { who: "deniz", en: "Wow! I've never climbed a mountain. I'm a bit scared.", tr: "Vay! Ben hiç dağa tırmanmadım. Biraz korkuyorum." },
              { who: "marco", en: "Don't be scared! It's a once-in-a-lifetime experience. What else is on your list?", tr: "Korkma! Hayatta bir kez yaşanacak bir deneyim. Listende başka ne var?" },
              { who: "deniz", en: "I want to explore a Scottish island. Have you been to Scotland?", tr: "Bir İskoç adasını keşfetmek istiyorum. İskoçya'ya gittin mi hiç?" },
              { who: "marco", en: "No, I haven't. But Emma has. She went last summer.", tr: "Hayır, gitmedim. Ama Emma gitti. Geçen yaz gitti." },
              { who: "emma", en: "Hi! Did someone say Scotland? Guess what? I've just bought tickets for a festival in Edinburgh!", tr: "Selam! Biri İskoçya mı dedi? Bilin bakalım ne oldu? Az önce Edinburgh'daki bir festival için bilet aldım!" },
              { who: "deniz", en: "No way! Have you booked a hotel yet?", tr: "Yok artık! Oteli ayarladın mı?" },
              { who: "emma", en: "Not yet. Do you want to come? It'll be the time of our lives!", tr: "Henüz değil. Gelmek ister misin? Hayatımızın en güzel zamanı olacak!" },
              { who: "deniz", en: "Yes! I've already started my list. Number one: Scotland!", tr: "Evet! Listeme çoktan başladım bile. Bir numara: İskoçya!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsi <b>deneyimler</b> hakkında. İkisinin içinde present perfect var!",
            items: [
              { en: "once in a lifetime", say: "wans in ı layftaym", tr: "hayatta bir kez (yaşanacak)", ex: "Seeing the Northern Lights is a once-in-a-lifetime experience.", exTr: "Kuzey Işıkları'nı görmek hayatta bir kez yaşanacak bir deneyim." },
              { en: "Been there, done that.", say: "biin deır, dan det", tr: "Onu zaten yaşadım/yaptım. (artık ilgimi çekmiyor)", ex: "A trip to Paris? Been there, done that!", exTr: "Paris gezisi mi? Onu zaten yaptım!" },
              { en: "the time of my life", say: "dı taym ıv may layf", tr: "hayatımın en güzel zamanı", ex: "The festival was amazing. I had the time of my life!", exTr: "Festival muhteşemdi. Hayatımın en güzel zamanını geçirdim!" },
              { en: "It's been ages!", say: "its biin eyciz", tr: "Görüşmeyeli asırlar oldu!", ex: "Sam! It's been ages! How are you?", exTr: "Sam! Görüşmeyeli asırlar oldu! Nasılsın?" },
              { en: "out of this world", say: "aut ıv dis wörld", tr: "harika, muhteşem, bu dünyadan değil", ex: "Have you tried this cake? It's out of this world!", exTr: "Bu pastayı denedin mi? Muhteşem!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "I ___ never been to Japan.", options: ["have", "has", "am"], answer: "have" },
              { q: "She ___ just finished her homework.", options: ["have", "has", "is"], answer: "has" },
              { q: "Have you ever ___ sushi?", options: ["ate", "eaten", "eat"], answer: "eaten" },
              { q: "Have you seen this film? – No, I ___.", options: ["haven't", "didn't", "don't"], answer: "haven't" },
              { q: "I ___ Tom yesterday.", options: ["saw", "'ve seen", "have saw"], answer: "saw" },
              { q: "I haven't packed ___.", options: ["already", "yet", "just"], answer: "yet" },
              { q: "Where's Emma? – She's ___ to the shop. She'll be back soon.", options: ["been", "gone"], answer: "gone" },
              { q: "go → went → ___", options: ["goed", "gone", "went"], answer: "gone" },
              { q: "“Görüşmeyeli asırlar oldu!”", options: ["It's been ages!", "Been there, done that.", "Out of this world!"], answer: "It's been ages!" }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "3. hâlini yaz", q: "see · eat · do · be · go", a: "seen · eaten · done · been · gone" },
              { task: "Present perfect ile yaz", q: "I / never / climb / a mountain", a: "I've never climbed a mountain." },
              { task: "Soru yap", q: "you / ever / be / to Scotland?", a: "Have you ever been to Scotland?" },
              { task: "Kısa cevap ver (✓)", q: "Has Marco met a famous person?", a: "Yes, he has." },
              { task: "just ile söyle", q: "Az önce biletleri aldım!", a: "I've just bought the tickets!" },
              { task: "yet ile söyle", q: "Henüz bavulumu hazırlamadım.", a: "I haven't packed my suitcase yet.", why: "yet olumsuz cümlede sona gelir." },
              { task: "Hatayı düzelt", q: "I've seen him last week.", a: "I saw him last week.", why: "Zaman belli (last week) → past simple." },
              { task: "Hatayı düzelt", q: "She has went to Paris.", a: "She has gone to Paris.", why: "have/has'ten sonra 3. hâl: gone." },
              { task: "Sohbeti tamamla", q: "A: Have you ever been to Rome? B: Yes, I have. A: When ___ you ___ (go)?", a: "When did you go?", why: "Ayrıntıya geçince past simple." },
              { task: "Deyimle söyle", q: "Bu pasta muhteşem!", a: "This cake is out of this world!" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım: Hiç… yaptın mı?",
            intro: "Öğretmeninle sırayla sorun. “Yes, I have” dersen, öğretmenin past simple ile ayrıntı sorsun: <b>When? Where? Was it fun?</b>",
            items: [
              { q: "Have you ever been abroad?", tr: "Hiç yurt dışına gittin mi?", sample: "Yes, I have. I went to Germany in 2019." },
              { q: "Have you ever climbed a mountain?", tr: "Hiç dağa tırmandın mı?", sample: "No, I haven't. But it's my dream!" },
              { q: "Have you ever met a famous person?", tr: "Hiç ünlü biriyle tanıştın mı?", sample: "Yes, I have! I met a famous singer at the airport." },
              { q: "Have you ever lost something important?", tr: "Hiç önemli bir şey kaybettin mi?", sample: "Yes, I have. I lost my passport last year." },
              { q: "Have you finished your homework yet?", tr: "Ödevini bitirdin mi?", sample: "Yes, I've just finished it! / No, not yet." },
              { q: "What's on your bucket list?", tr: "Hayatta yapılacaklar listende neler var?", sample: "I want to explore Japan. I've never been there." }
            ]
          }
        ]
      },

      /* ---------------- 8. Ders: Comparatives ---------------- */
      {
        title: "Londra mı, İzmir mi? – Comparatives",
        summary: "Grammar: comparatives · cheaper than, more expensive than, better, as … as",
        intro: "Tom yazın Deniz'le İzmir'e gitmeyi düşünüyor ve aklında bir sürü soru var: <b>Is Izmir hotter than London? Is it cheaper?</b> " +
          "Bu derste iki şeyi <strong>karşılaştırmayı</strong> öğreneceksin. Müjde: İngilizce karşılaştırma, Türkçeye çok benziyor. " +
          "<b>“İzmir Londra'dan daha sıcak”</b> → <b>“Izmir is hotter than London.”</b> Neredeyse kelimesi kelimesine!",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>şehirleri ve yerleri</b> anlatan sıfatlar. Çoğu bir <b>zıt çift</b>: ikisini birlikte öğren!",
            items: [
              { kind: "sıfat", en: "cheap", say: "çiip", tr: "ucuz", ex: "The bus is cheap.", exTr: "Otobüs ucuz." },
              { kind: "sıfat", en: "expensive", say: "ikspensiv", tr: "pahalı", ex: "London is very expensive.", exTr: "Londra çok pahalı." },
              { kind: "sıfat", en: "quiet", say: "kwayıt", tr: "sessiz, sakin", ex: "My street is quiet at night.", exTr: "Sokağım geceleri sessizdir." },
              { kind: "sıfat", en: "noisy", say: "noyzi", tr: "gürültülü", ex: "The café is too noisy.", exTr: "Kafe çok gürültülü." },
              { kind: "sıfat", en: "clean", say: "kliin", tr: "temiz", ex: "The beach is very clean.", exTr: "Plaj çok temiz." },
              { kind: "sıfat", en: "dirty", say: "dörti", tr: "kirli", ex: "My shoes are dirty.", exTr: "Ayakkabılarım kirli." },
              { kind: "sıfat", en: "safe", say: "seyf", tr: "güvenli", ex: "Is this area safe at night?", exTr: "Bu bölge geceleri güvenli mi?" },
              { kind: "sıfat", en: "dangerous", say: "deyncırıs", tr: "tehlikeli", ex: "This road is dangerous.", exTr: "Bu yol tehlikeli." },
              { kind: "sıfat", en: "crowded", say: "kraudıd", tr: "kalabalık", ex: "The train is always crowded.", exTr: "Tren her zaman kalabalık." },
              { kind: "sıfat", en: "modern", say: "modırn", tr: "modern, çağdaş", ex: "They live in a modern flat.", exTr: "Modern bir dairede yaşıyorlar." }
            ]
          },

          {
            type: "note",
            title: "Türkçeyle ikiz",
            text: "Türkçede: <b>İzmir</b> + <b>Londra'dan</b> + <b>daha sıcak</b>. İngilizcede: <b>Izmir is</b> + <b>hotter</b> + <b>than London</b>. " +
              "<br><b>than</b> [den] = Türkçedeki <b>-den / -dan</b>. <b>-er</b> = <b>daha</b>. Tek fark: sıralama biraz değişiyor, o kadar!"
          },

          {
            type: "table",
            title: "Kısa sıfatlar: -er",
            intro: "Tek heceli sıfatlar (ve <b>-y</b> ile biten iki heceliler) sonuna <b>-er</b> alır. Yazarken dört kurala dikkat:",
            head: ["Sıfatın sonu", "Kural", "Örnek"],
            wrap: true,
            rows: [
              ["Çoğu sıfat", "+ er", "cheap → cheap<b>er</b> · clean → clean<b>er</b> · quiet → quiet<b>er</b>"],
              ["-e ile biten", "+ r", "safe → safe<b>r</b> · nice → nice<b>r</b>"],
              ["-y ile biten", "y → ier", "noisy → nois<b>ier</b> · dirty → dirt<b>ier</b> · easy → eas<b>ier</b>"],
              ["kısa: sessiz + sesli + sessiz", "son harf ikiye katlanır", "big → bi<b>gger</b> · hot → ho<b>tter</b> · sad → sa<b>dder</b>"]
            ]
          },

          {
            type: "table",
            title: "Uzun sıfatlar: more",
            intro: "İki ya da daha fazla heceli sıfatlara <b>-er</b> eklenmez. Önüne <b>more</b> [mor] (daha) gelir. Tıpkı Türkçedeki <b>daha</b> gibi!",
            head: ["Sıfat", "Karşılaştırma", "Örnek"],
            rows: [
              ["expensive", "<b>more</b> expensive", "London is <b>more expensive than</b> Izmir."],
              ["dangerous", "<b>more</b> dangerous", "This road is <b>more dangerous</b>."],
              ["crowded", "<b>more</b> crowded", "The bus is <b>more crowded than</b> the train."],
              ["modern", "<b>more</b> modern", "My new flat is <b>more modern</b>."]
            ]
          },

          {
            type: "table",
            title: "Kuralsızlar: sadece üç tane!",
            head: ["Sıfat", "Karşılaştırma", "Örnek"],
            rows: [
              ["good (iyi)", "<b>better</b> [betır]", "Your English is <b>better than</b> my Turkish!"],
              ["bad (kötü)", "<b>worse</b> [wörs]", "The weather is <b>worse</b> today."],
              ["far (uzak)", "<b>further</b> [fördır]", "The station is <b>further</b> than the park."]
            ]
          },

          {
            type: "note",
            title: "Tuzak: çift daha olmaz!",
            text: "-er ve more aynı anda kullanılmaz. Türkçede “daha daha ucuz” demediğimiz gibi: " +
              "<s>more cheaper</s> ✗ → <b>cheaper</b> ✓ · <s>more better</s> ✗ → <b>better</b> ✓ · <s>expensiver</s> ✗ → <b>more expensive</b> ✓" +
              "<br>Bir de: <b>than</b> [den] ≠ <b>then</b> [den] (sonra) ≠ <b>that</b> [det] (şu). Yazarken karıştırma!"
          },

          {
            type: "table",
            title: "Ne kadar fark var?",
            intro: "Farkın büyük mü küçük mü olduğunu söylemek için karşılaştırmanın önüne bir kelime ekle:",
            head: ["Kelime", "Örnek", "Anlamı"],
            rows: [
              ["<b>much</b> [maç] = çok daha", "London is <b>much bigger</b> than Izmir.", "Londra İzmir'den çok daha büyük."],
              ["<b>a bit</b> [ı bit] = biraz daha", "The train is <b>a bit cheaper</b>.", "Tren biraz daha ucuz."],
              ["<b>a lot</b> = çok daha (günlük dil)", "It's <b>a lot hotter</b> in Izmir!", "İzmir'de hava çok daha sıcak!"]
            ]
          },

          {
            type: "table",
            title: "Eşit mi? as … as",
            intro: "İki şey <b>aynıysa</b>: <b>as + sıfat + as</b> (kadar). Aynı değilse: <b>not as … as</b> (… kadar … değil).",
            head: ["Örnek", "Anlamı"],
            rows: [
              ["Emma is <b>as tall as</b> Tom.", "Emma, Tom kadar uzun."],
              ["Izmir <b>isn't as crowded as</b> London.", "İzmir, Londra kadar kalabalık değil."],
              ["My flat <b>isn't as modern as</b> your flat.", "Benim dairem seninki kadar modern değil."]
            ]
          },

          {
            type: "note",
            title: "Kibar ipucu",
            text: "İngilizler doğrudan eleştirmeyi sevmez. <b>Your flat is smaller.</b> yerine <b>Your flat isn't as big as mine.</b> daha yumuşak duyulur. " +
              "Kötü bir şeyi kibarca söylemenin sihirli yolu: <b>not as … as</b>!"
          },

          {
            type: "dialogue",
            title: "Diyalog: Londra mı, İzmir mi?",
            left: "deniz",
            lines: [
              { who: "tom", en: "Deniz, I want to visit Izmir in the summer. Is it hotter than London?", tr: "Deniz, yazın İzmir'e gitmek istiyorum. Londra'dan daha sıcak mı?" },
              { who: "deniz", en: "Much hotter! It's about thirty-five degrees in July.", tr: "Çok daha sıcak! Temmuzda otuz beş derece civarı." },
              { who: "tom", en: "Wow! Is it more expensive?", tr: "Vay! Daha pahalı mı?" },
              { who: "deniz", en: "No, it's a lot cheaper. And it isn't as crowded as London.", tr: "Hayır, çok daha ucuz. Ve Londra kadar kalabalık değil." },
              { who: "tom", en: "So Izmir is better than London?", tr: "Yani İzmir Londra'dan daha mı iyi?" },
              { who: "deniz", en: "Well, London is bigger and more exciting. You can't compare apples and oranges!", tr: "Şey, Londra daha büyük ve daha heyecanlı. Elmayla armut karşılaştırılmaz!" },
              { who: "tom", en: "Ha ha! But you always say London is noisier and dirtier.", tr: "Ha ha! Ama hep Londra'nın daha gürültülü ve daha kirli olduğunu söylüyorsun." },
              { who: "deniz", en: "True. And in Izmir I miss London! The grass is always greener on the other side.", tr: "Doğru. İzmir'deyken de Londra'yı özlüyorum! Komşunun tavuğu komşuya kaz görünür." },
              { who: "tom", en: "Can Marco and Emma come too? The more, the merrier!", tr: "Marco ve Emma da gelebilir mi? Ne kadar kalabalık, o kadar eğlenceli!" },
              { who: "deniz", en: "Of course! But four people in my mum's house… that's easier said than done!", tr: "Tabii ki! Ama annemin evinde dört kişi… söylemesi kolay!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsi bir <b>karşılaştırma</b> içeriyor. İkisinin Türkçede neredeyse aynı karşılığı var!",
            items: [
              { en: "easier said than done", say: "iiziır sed den dan", tr: "söylemesi kolay (yapması zor)", ex: "Learn 100 words a day? Easier said than done!", exTr: "Günde 100 kelime öğrenmek mi? Söylemesi kolay!" },
              { en: "The more, the merrier!", say: "dı mor, dı meriır", tr: "Ne kadar çok, o kadar iyi/eğlenceli!", ex: "Can I bring my sister? – Sure, the more, the merrier!", exTr: "Kız kardeşimi getirebilir miyim? – Tabii, ne kadar çok o kadar iyi!" },
              { en: "compare apples and oranges", say: "kımpeır eplz end orıncız", tr: "elmayla armudu karşılaştırmak", ex: "A cat or a dog? You can't compare apples and oranges.", exTr: "Kedi mi köpek mi? Elmayla armut karşılaştırılmaz." },
              { en: "The grass is always greener on the other side.", say: "dı gras iz olweyz griinır on di adır sayd", tr: "Komşunun tavuğu komşuya kaz görünür.", ex: "He wants my job, I want his job. The grass is always greener!", exTr: "O benim işimi istiyor, ben onunkini. Komşunun tavuğu komşuya kaz görünür!" },
              { en: "have bigger fish to fry", say: "hev bigır fiş tu fray", tr: "daha önemli işleri olmak", ex: "Forget the party. We have bigger fish to fry: the exam is tomorrow!", exTr: "Partiyi unut. Daha önemli işlerimiz var: sınav yarın!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "cheap → ___", options: ["cheaper", "more cheap", "cheapper"], answer: "cheaper" },
              { q: "big → ___", options: ["biger", "bigger", "more big"], answer: "bigger" },
              { q: "noisy → ___", options: ["noisyer", "noisier", "more noisy"], answer: "noisier" },
              { q: "London is ___ than Izmir.", options: ["expensiver", "more expensive", "more expensiver"], answer: "more expensive" },
              { q: "Your English is ___ than my Turkish.", options: ["gooder", "better", "more good"], answer: "better" },
              { q: "The train is faster ___ the bus.", options: ["then", "than", "that"], answer: "than" },
              { q: "Izmir isn't as crowded ___ London.", options: ["than", "as", "like"], answer: "as" },
              { q: "London is ___ bigger than Izmir.", options: ["much", "very", "more"], answer: "much" },
              { q: "“Söylemesi kolay!”", options: ["Easier said than done!", "The more, the merrier!", "Bigger fish to fry!"], answer: "Easier said than done!" }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "Karşılaştırma hâlini yaz", q: "safe · dirty · hot · dangerous · bad", a: "safer · dirtier · hotter · more dangerous · worse" },
              { task: "Cümle kur", q: "a taxi / expensive / a bus", a: "A taxi is more expensive than a bus." },
              { task: "Cümle kur", q: "my street / quiet / your street", a: "My street is quieter than your street." },
              { task: "as … as ile söyle", q: "Tom ve Marco aynı boyda.", a: "Tom is as tall as Marco." },
              { task: "not as … as ile söyle", q: "Benim telefonum seninki kadar modern değil.", a: "My phone isn't as modern as your phone." },
              { task: "İngilizceye çevir", q: "İzmir Londra'dan çok daha sıcak.", a: "Izmir is much hotter than London." },
              { task: "Hatayı düzelt", q: "This café is more cheaper.", a: "This café is cheaper.", why: "-er ve more birlikte kullanılmaz." },
              { task: "Hatayı düzelt", q: "She is more tall than me.", a: "She is taller than me.", why: "tall kısa sıfat: -er alır." },
              { task: "Kibarca söyle", q: "Your cake is worse than my cake.", a: "Your cake isn't as good as my cake.", why: "not as … as daha yumuşak duyulur." },
              { task: "Deyimle söyle", q: "Komşunun tavuğu komşuya kaz görünür.", a: "The grass is always greener on the other side." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım: Karşılaştır!",
            intro: "Öğretmenin soruyor, sen karşılaştırarak cevap ver. Sonra sen ona sor!",
            items: [
              { q: "Compare your city and London.", tr: "Şehrini ve Londra'yı karşılaştır.", sample: "My city is smaller and cheaper, but London is more exciting." },
              { q: "Which is better: summer or winter?", tr: "Hangisi daha iyi: yaz mı kış mı?", sample: "Summer is better. It's hotter and the days are longer." },
              { q: "Is English easier than Turkish?", tr: "İngilizce Türkçeden daha mı kolay?", sample: "Yes, I think it's much easier!" },
              { q: "Which is more dangerous: a car or a bike?", tr: "Hangisi daha tehlikeli: araba mı bisiklet mi?", sample: "A bike is more dangerous, I think." },
              { q: "Compare yourself and your best friend.", tr: "Kendini ve en iyi arkadaşını karşılaştır.", sample: "She's taller than me, but I'm not as shy as her." },
              { q: "Is your street noisier than your teacher's street?", tr: "Senin sokağın öğretmeninin sokağından daha mı gürültülü?", sample: "No, it isn't. It's much quieter." }
            ]
          }
        ]
      },

      /* ---------------- 9. Ders: Superlatives ---------------- */
      {
        title: "Dünyanın En… – Superlatives",
        summary: "Grammar: superlatives · the cheapest, the most expensive, the best … I've ever …",
        intro: "Cuma akşamı İngiltere'de çok sevilen bir gelenek var: barda <strong>bilgi yarışması</strong> (pub quiz)! " +
          "Sorular hep aynı kalıpla başlar: <b>What's the longest river in the world? Which is the biggest ocean?</b> " +
          "Geçen derste <b>iki</b> şeyi karşılaştırdın. Şimdi bir grubun <strong>en</strong>'ini, yani şampiyonunu seçiyoruz!",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Bilgi yarışmasının vazgeçilmez kelimeleri: <b>coğrafya</b> ve <b>rekorlar</b>.",
            items: [
              { kind: "isim", en: "world", say: "wörld", tr: "dünya", ex: "I want to travel around the world.", exTr: "Dünyayı dolaşmak istiyorum." },
              { kind: "isim", en: "river", say: "rivır", tr: "nehir", ex: "The Thames is a river in London.", exTr: "Thames, Londra'da bir nehir." },
              { kind: "isim", en: "ocean", say: "ouşın", tr: "okyanus", ex: "The Pacific is an ocean.", exTr: "Pasifik bir okyanustur." },
              { kind: "isim", en: "desert", say: "dezırt", tr: "çöl", ex: "It's very hot in the desert.", exTr: "Çölde hava çok sıcak." },
              { kind: "isim", en: "building", say: "bilding", tr: "bina", ex: "My office is in a tall building.", exTr: "Ofisim yüksek bir binada." },
              { kind: "sıfat", en: "high", say: "hay", tr: "yüksek", ex: "This mountain is very high.", exTr: "Bu dağ çok yüksek." },
              { kind: "sıfat", en: "deep", say: "diip", tr: "derin", ex: "Is the lake deep?", exTr: "Göl derin mi?" },
              { kind: "sıfat", en: "heavy", say: "hevi", tr: "ağır", ex: "My bag is heavy.", exTr: "Çantam ağır." },
              { kind: "sıfat", en: "popular", say: "popyulır", tr: "popüler, sevilen", ex: "Football is very popular in Turkey.", exTr: "Futbol Türkiye'de çok popüler." },
              { kind: "sıfat", en: "delicious", say: "dilişıs", tr: "çok lezzetli", ex: "This soup is delicious!", exTr: "Bu çorba çok lezzetli!" }
            ]
          },

          {
            type: "note",
            title: "Kelime ipucu: <span lang=\"en\">tall</span> mı, <span lang=\"en\">high</span> mı?",
            text: "İkisi de “yüksek/uzun” ama: <b>tall</b> → insanlar, ağaçlar, binalar (dar ve uzun şeyler): <b>a tall man, a tall building</b>. " +
              "<b>high</b> → dağlar, duvarlar ve yerden uzaklık: <b>a high mountain, a high shelf</b>. İnsanlar için asla <s>high</s> deme!"
          },

          {
            type: "note",
            title: "Şampiyonluk kürsüsü",
            text: "Comparative <b>iki</b> şeyi karşılaştırır: <b>Tom is taller than Marco.</b> Superlative bir <b>grubun birincisini</b> seçer: <b>Tom is the tallest in the class.</b> " +
              "<br>Türkçede tek kelime: <b>en</b>. İngilizcede: <b>the … -est</b> ya da <b>the most …</b>. " +
              "<br>Şampiyonun başında hep bir taç vardır: <b>the</b>! Onu asla unutma."
          },

          {
            type: "table",
            title: "Nasıl yapılır?",
            intro: "Kurallar geçen dersle aynı! <b>-er</b> yerine <b>-est</b>, <b>more</b> yerine <b>the most</b>.",
            head: ["Sıfat", "<span lang=\"en\">Comparative</span>", "<span lang=\"en\">Superlative</span>"],
            rows: [
              ["cheap", "cheap<b>er</b>", "<b>the</b> cheap<b>est</b>"],
              ["safe", "safe<b>r</b>", "<b>the</b> safe<b>st</b>"],
              ["noisy", "nois<b>ier</b>", "<b>the</b> nois<b>iest</b>"],
              ["big", "bi<b>gger</b>", "<b>the</b> bi<b>ggest</b>"],
              ["popular", "<b>more</b> popular", "<b>the most</b> popular"],
              ["delicious", "<b>more</b> delicious", "<b>the most</b> delicious"],
              ["good", "<b>better</b>", "<b>the best</b>"],
              ["bad", "<b>worse</b>", "<b>the worst</b> [wörst]"],
              ["far", "<b>further</b>", "<b>the furthest</b>"]
            ]
          },

          {
            type: "table",
            title: "Nerenin en'i? in mi, of mu?",
            intro: "Superlative'den sonra grup bir <b>yer</b> ise <b>in</b>, bir <b>zaman ya da sayı</b> ise <b>of</b> gelir.",
            head: ["", "Örnek", "Anlamı"],
            rows: [
              ["in + yer / grup", "the longest river <b>in</b> the world", "dünyadaki en uzun nehir"],
              ["in + yer / grup", "the tallest student <b>in</b> my class", "sınıfımdaki en uzun öğrenci"],
              ["of + zaman", "the best day <b>of</b> my life", "hayatımın en güzel günü"],
              ["of + sayı", "the cheapest <b>of</b> the three", "üçünün en ucuzu"]
            ]
          },

          {
            type: "note",
            title: "Tuzak!",
            text: "<s>the tallest <u>of</u> the world</s> ✗ → <b>the tallest <u>in</u> the world</b> ✓ " +
              "<br><s>the most biggest</s> ✗ → <b>the biggest</b> ✓ (yine çift “en” olmaz!) " +
              "<br><s>He is tallest.</s> ✗ → <b>He is the tallest.</b> ✓ (tacı unutma!)"
          },

          {
            type: "table",
            title: "İki süper kalıp",
            intro: "Günlük konuşmada superlative en çok bu iki kalıpla kullanılır. İkincisinde 7. dersteki <b>present perfect</b> geri dönüyor!",
            head: ["Kalıp", "Örnek", "Anlamı"],
            wrap: true,
            rows: [
              ["<b>one of the</b> + en … + çoğul isim", "London is <b>one of the biggest cities</b> in the world.", "Londra dünyanın en büyük şehirlerinden biri."],
              ["<b>one of the</b> + en … + çoğul isim", "She's <b>one of the most popular singers</b> in Turkey.", "Türkiye'nin en sevilen şarkıcılarından biri."],
              ["en … + <b>I've ever</b> + 3. hâl", "It's <b>the best film I've ever seen</b>.", "Gördüğüm en iyi film."],
              ["en … + <b>I've ever</b> + 3. hâl", "This is <b>the most delicious cake I've ever eaten</b>!", "Yediğim en lezzetli pasta bu!"]
            ]
          },

          {
            type: "note",
            title: "Tersi de var: the least",
            text: "<b>the least</b> [dı liist] = <b>en az</b>. Kibarca bir şeyi küçültmek için harika: " +
              "<b>This is the least expensive hotel.</b> (En az pahalı otel = en ucuz otel.) " +
              "<br>Uzun sıfatlarla kullanılır; kısa olanlarda zaten zıt kelimeyi seçeriz: <b>the cheapest</b>."
          },

          {
            type: "dialogue",
            title: "Diyalog: Pub quiz gecesi",
            left: "deniz",
            lines: [
              { who: "mrbrown", en: "Welcome to quiz night! Question one: What's the longest river in the world?", tr: "Yarışma gecesine hoş geldiniz! Birinci soru: Dünyanın en uzun nehri hangisi?" },
              { who: "emma", en: "The Nile! I'm sure.", tr: "Nil! Eminim." },
              { who: "mrbrown", en: "Question two: Which is the biggest ocean?", tr: "İkinci soru: En büyük okyanus hangisi?" },
              { who: "marco", en: "The Pacific! That's the easiest question of the night.", tr: "Pasifik! Bu gecenin en kolay sorusu." },
              { who: "mrbrown", en: "Question three: What's the most popular sport in the world?", tr: "Üçüncü soru: Dünyanın en popüler sporu hangisi?" },
              { who: "tom", en: "Football, of course! It's the best sport in the world!", tr: "Futbol, tabii ki! Dünyanın en iyi sporu!" },
              { who: "mrbrown", en: "Last but not least: What's the biggest hot desert in the world?", tr: "Son ama en az onlar kadar önemli: Dünyanın en büyük sıcak çölü hangisi?" },
              { who: "deniz", en: "The Sahara! I saw it in a film.", tr: "Sahra! Bir filmde gördüm." },
              { who: "mrbrown", en: "And the winners are… Deniz's team! Your prize is a big chocolate cake!", tr: "Ve kazananlar… Deniz'in takımı! Ödülünüz büyük bir çikolatalı pasta!" },
              { who: "marco", en: "We won AND we have cake? That's the icing on the cake!", tr: "Hem kazandık HEM de pastamız var mı? Üstüne bir de bu!" },
              { who: "deniz", en: "This is the best night I've ever had in London!", tr: "Bu, Londra'da geçirdiğim en güzel gece!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsinde bir <b>en</b> saklı. İkisini yarışmada duydun!",
            items: [
              { en: "last but not least", say: "last bat not liist", tr: "son ama en az diğerleri kadar önemli", ex: "And last but not least, thank you, Mum!", exTr: "Ve son olarak ama en az onlar kadar önemli, teşekkürler anne!" },
              { en: "the icing on the cake", say: "di aysing on dı keyk", tr: "işin kaymağı, üstüne bir de, ikramiye gibi güzellik", ex: "We had a great holiday, and the sunny weather was the icing on the cake.", exTr: "Harika bir tatil yaptık, güneşli hava da işin kaymağıydı." },
              { en: "the best of both worlds", say: "dı best ıv bouts wörldz", tr: "iki dünyanın da en iyisi, iki tarafın avantajı birden", ex: "I live near the city and the sea. It's the best of both worlds!", exTr: "Hem şehre hem denize yakın oturuyorum. İki dünyanın da en iyisi!" },
              { en: "make the most of", say: "meyk dı moust ıv", tr: "en iyi şekilde değerlendirmek, tadını sonuna kadar çıkarmak", ex: "It's our last day in London. Let's make the most of it!", exTr: "Londra'da son günümüz. Tadını sonuna kadar çıkaralım!" },
              { en: "the best thing since sliced bread", say: "dı best ting sins slayst bred", tr: "harika bir icat, bulunmaz nimet", ex: "He thinks his new phone is the best thing since sliced bread.", exTr: "Yeni telefonunun icat edilmiş en harika şey olduğunu düşünüyor." }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "cheap → the ___", options: ["cheapest", "most cheap", "cheaper"], answer: "cheapest" },
              { q: "big → the ___", options: ["bigest", "biggest", "most big"], answer: "biggest" },
              { q: "popular → the ___", options: ["popularest", "most popular", "more popular"], answer: "most popular" },
              { q: "good → the ___", options: ["goodest", "best", "better"], answer: "best" },
              { q: "Everest is the highest mountain ___ the world.", options: ["of", "in", "than"], answer: "in" },
              { q: "It was the best day ___ my life.", options: ["of", "in", "than"], answer: "of" },
              { q: "Hangisi doğru?", options: ["She's tallest in the class.", "She's the tallest in the class.", "She's the most tallest in the class."], answer: "She's the tallest in the class." },
              { q: "It's the best film I've ever ___.", options: ["saw", "seen", "see"], answer: "seen" },
              { q: "“Tadını sonuna kadar çıkaralım!”", options: ["Let's make the most of it!", "Last but not least!", "The best of both worlds!"], answer: "Let's make the most of it!" }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "<span lang=\"en\">Superlative</span> hâlini yaz", q: "deep · heavy · hot · delicious · bad", a: "the deepest · the heaviest · the hottest · the most delicious · the worst" },
              { task: "Cümle kur", q: "the Nile / long / river / the world", a: "The Nile is the longest river in the world." },
              { task: "Cümle kur", q: "this / expensive / hotel / the city", a: "This is the most expensive hotel in the city." },
              { task: "<span lang=\"en\">one of the</span> ile söyle", q: "İstanbul dünyanın en büyük şehirlerinden biri.", a: "Istanbul is one of the biggest cities in the world.", why: "one of the'dan sonra isim çoğul: cities." },
              { task: "<span lang=\"en\">I've ever</span> ile söyle", q: "Bu, yediğim en lezzetli çorba!", a: "This is the most delicious soup I've ever eaten!" },
              { task: "Hatayı düzelt", q: "He's the most funniest person in my family.", a: "He's the funniest person in my family.", why: "-est ve most birlikte kullanılmaz." },
              { task: "Hatayı düzelt", q: "It's the highest building of the world.", a: "It's the tallest building in the world.", why: "Binalar için tall daha doğal; yerlerle in kullanılır." },
              { task: "<span lang=\"en\">Comparative</span> mi, <span lang=\"en\">superlative</span> mi?", q: "Tom is ___ (tall) than Marco, but Emma is ___ (tall) in the class.", a: "Tom is taller than Marco, but Emma is the tallest in the class.", why: "İki kişi → -er than. Grubun birincisi → the -est." },
              { task: "Bilgi yarışması", q: "What's the biggest country in the world?", a: "Russia is the biggest country in the world." },
              { task: "Deyimle söyle", q: "Hem şehirde hem doğada yaşıyorum. İki dünyanın da en iyisi!", a: "I live in the city and in nature. It's the best of both worlds!" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım: En'ler",
            intro: "Öğretmenin soruyor, sen tam cümleyle cevap ver. Sonra sen ona sor!",
            items: [
              { q: "What's the best film you've ever seen?", tr: "Gördüğün en iyi film hangisi?", sample: "The best film I've ever seen is Titanic." },
              { q: "What's the most delicious food in Turkey?", tr: "Türkiye'nin en lezzetli yemeği ne?", sample: "I think the most delicious food is mantı!" },
              { q: "Who is the funniest person in your family?", tr: "Ailendeki en komik kişi kim?", sample: "My uncle is the funniest. He always tells jokes." },
              { q: "What's the most beautiful city in your country?", tr: "Ülkendeki en güzel şehir hangisi?", sample: "I think Izmir is one of the most beautiful cities in Turkey." },
              { q: "What was the best day of your life?", tr: "Hayatının en güzel günü hangisiydi?", sample: "My wedding day was the best day of my life." },
              { q: "What's the worst thing about your city?", tr: "Şehrinin en kötü yanı ne?", sample: "The traffic! It's the worst thing about my city." }
            ]
          }
        ]
      },

      /* ---------------- 10. Ders: Modal fiiller ---------------- */
      {
        title: "Yeni Evin Kuralları – Modal Fiiller",
        summary: "Grammar: can, could, must, have to, should · You mustn't smoke. You don't have to… You should…",
        intro: "Müjde: Deniz sonunda yeni bir daire buldu ve Emma'yla birlikte taşınıyor! Ev sahibi Mr Brown'ın bir sürü <strong>kuralı</strong> var: " +
          "<b>You must pay the rent on time. You mustn't smoke.</b> Bu derste <strong>modal fiilleri</strong> öğreneceksin: " +
          "yetenek, izin, zorunluluk, yasak ve tavsiye bildiren küçük ama çok güçlü kelimeler. <b>can</b>'i A1'den zaten tanıyorsun!",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>ev tutmak ve komşuluk</b> hakkında. Kiralık ev arayan herkesin bilmesi gereken kelimeler!",
            items: [
              { kind: "isim", en: "rent", say: "rent", tr: "kira", ex: "The rent is very high in London.", exTr: "Londra'da kira çok yüksek." },
              { kind: "isim", en: "landlord", say: "lendlord", tr: "ev sahibi (kiraya veren)", ex: "Our landlord is very friendly.", exTr: "Ev sahibimiz çok cana yakın." },
              { kind: "isim", en: "rule", say: "ruul", tr: "kural", ex: "Rule number one: no pets!", exTr: "Birinci kural: evcil hayvan yok!" },
              { kind: "isim", en: "neighbour", say: "neybır", tr: "komşu", ex: "My neighbours are very noisy.", exTr: "Komşularım çok gürültücü." },
              { kind: "isim", en: "rubbish", say: "rabiş", tr: "çöp", ex: "Can you take out the rubbish?", exTr: "Çöpü çıkarabilir misin?" },
              { kind: "isim", en: "bill", say: "bil", tr: "fatura; hesap", ex: "The electricity bill is expensive.", exTr: "Elektrik faturası pahalı." },
              { kind: "isim", en: "pet", say: "pet", tr: "evcil hayvan", ex: "Do you have a pet?", exTr: "Evcil hayvanın var mı?" },
              { kind: "fiil", en: "pay – paid", say: "pey – peyd", tr: "ödemek", ex: "I paid the bill yesterday.", exTr: "Faturayı dün ödedim." },
              { kind: "fiil", en: "smoke", say: "smouk", tr: "sigara içmek", ex: "My dad doesn't smoke.", exTr: "Babam sigara içmez." },
              { kind: "fiil", en: "recycle", say: "riisaykıl", tr: "geri dönüştürmek", ex: "We recycle bottles and paper.", exTr: "Şişeleri ve kâğıtları geri dönüştürüyoruz." }
            ]
          },

          {
            type: "note",
            title: "Modallar krala benzer",
            text: "Modal fiiller (<b>can, could, must, should</b>) kral gibidir; kimseye boyun eğmez! Üç altın kural: " +
              "<br>1. <b>-s almazlar:</b> <s>She cans</s> ✗ → <b>She can</b> ✓ " +
              "<br>2. <b>to sevmezler:</b> <s>I must to go</s> ✗ → <b>I must go</b> ✓ (arkalarından fiil hep yalın) " +
              "<br>3. <b>do istemezler:</b> <s>Do you can…?</s> ✗ → <b>Can you…?</b> ✓ (soru için kendileri öne geçer)"
          },

          {
            type: "table",
            title: "can ve could: yetenek",
            intro: "<b>can</b> = şimdiki yetenek. <b>could</b> [kud] = <b>geçmişteki</b> yetenek (-ebiliyordum). Olumsuzu: <b>couldn't</b> [kudınt].",
            head: ["", "Örnek", "Anlamı"],
            rows: [
              ["Şimdi", "I <b>can</b> swim.", "Yüzebilirim."],
              ["Geçmişte", "I <b>could</b> swim when I was five.", "Beş yaşındayken yüzebiliyordum."],
              ["Geçmişte (olumsuz)", "I <b>couldn't</b> find the keys.", "Anahtarları bulamadım."]
            ]
          },

          {
            type: "table",
            title: "can, could, may: rica ve izin",
            intro: "Rica ederken <b>could</b>, <b>can</b>'den daha kibardır. <b>may</b> [mey] ise çok resmîdir.",
            head: ["Kibarlık", "Örnek", "Anlamı"],
            rows: [
              ["Normal", "<b>Can</b> I borrow your pen?", "Kalemini ödünç alabilir miyim?"],
              ["Kibar", "<b>Could</b> you help me, please?", "Bana yardım edebilir misiniz, lütfen?"],
              ["Çok resmî", "<b>May</b> I come in?", "Girebilir miyim?"],
              ["İzin var / yok", "You <b>can</b> have a cat, but you <b>can't</b> have a dog.", "Kedi besleyebilirsin ama köpek besleyemezsin."]
            ]
          },

          {
            type: "table",
            title: "must ve have to: zorunluluk",
            intro: "İkisi de “-mek zorunda / -meli” demek. Konuşmada <b>have to</b> [hef tu] çok daha sık kullanılır. <b>must</b> daha çok yazılı kurallarda ve kendi kararlarında görülür.",
            head: ["", "Örnek", "Anlamı"],
            wrap: true,
            rows: [
              ["must (kural, tabela)", "You <b>must</b> pay the rent on the first day of the month.", "Kirayı ayın ilk günü ödemelisiniz."],
              ["must (kendi kararım)", "I <b>must</b> call my mum tonight!", "Bu akşam annemi mutlaka aramalıyım!"],
              ["have to (dış zorunluluk)", "I <b>have to</b> get up at six for work.", "İş için altıda kalkmak zorundayım."],
              ["has to (he / she / it)", "Emma <b>has to</b> recycle the bottles.", "Emma şişeleri geri dönüştürmek zorunda."],
              ["had to (geçmiş)", "Yesterday I <b>had to</b> pay the bills.", "Dün faturaları ödemek zorundaydım."]
            ]
          },

          {
            type: "note",
            title: "have to bir modal değil!",
            text: "<b>have to</b> normal bir fiil gibi davranır, yani krallık kuralları ona işlemez: " +
              "<b>She has to</b> (-s alır) · <b>Do you have to…?</b> (do ister) · <b>I had to</b> (geçmişi var). " +
              "<br><b>must</b>'ün geçmişi yoktur; geçmiş için hep <b>had to</b> kullan."
          },

          {
            type: "table",
            title: "En büyük tuzak: mustn't ≠ don't have to",
            intro: "Olumlu hâlleri benzer, ama olumsuzları <b>bambaşka</b>! Bu farkı bilmek seni çok dertten kurtarır.",
            head: ["", "Anlamı", "Örnek"],
            wrap: true,
            rows: [
              ["<b>mustn't</b> [masınt]", "YASAK! Yapma! (‑memelisin)", "You <b>mustn't</b> smoke in the flat. 🚭"],
              ["<b>don't have to</b>", "Gerek yok, zorunda değilsin (istersen yap)", "You <b>don't have to</b> clean the windows. I'll do it."],
              ["<b>doesn't have to</b>", "Onun için gerek yok", "It's Sunday. Emma <b>doesn't have to</b> work."]
            ]
          },

          {
            type: "table",
            title: "should: tavsiye",
            intro: "<b>should</b> [şud] = <b>-meli / -malı</b> ama emir değil, <b>tavsiye</b>: “Bence şunu yapsan iyi olur.” Olumsuzu: <b>shouldn't</b> [şudınt].",
            head: ["", "Örnek", "Anlamı"],
            rows: [
              ["Tavsiye", "You look tired. You <b>should</b> go to bed.", "Yorgun görünüyorsun. Yatmalısın."],
              ["Olumsuz", "You <b>shouldn't</b> drink so much coffee.", "Bu kadar çok kahve içmemelisin."],
              ["Fikir sormak", "<b>Should</b> I call the landlord?", "Ev sahibini arasam mı?"],
              ["I think + should", "I think you <b>should</b> buy a plant.", "Bence bir bitki almalısın."]
            ]
          },

          {
            type: "table",
            title: "Güç sıralaması",
            intro: "Yukarıdan aşağıya oku: en güçlü zorunluluktan başlayıp serbestliğe, en sonda da yasağa iniyoruz.",
            head: ["Güç", "Modal", "Türkçe his"],
            rows: [
              ["🔴🔴🔴", "<b>must / have to</b>", "Zorundasın, başka yolu yok."],
              ["🟠🟠", "<b>should</b>", "Bence yapmalısın, iyi olur."],
              ["🟢", "<b>can / could</b>", "Yapabilirsin, izin var, olanak var."],
              ["⚪", "<b>don't have to</b>", "Gerek yok, sen bilirsin."],
              ["⛔", "<b>mustn't / can't</b>", "Yasak!"]
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog: Yeni dairede",
            left: "deniz",
            lines: [
              { who: "mrbrown", en: "Welcome to your new flat, girls! Here are the keys. Now, I have a few rules.", tr: "Yeni dairenize hoş geldiniz, kızlar! İşte anahtarlar. Şimdi, birkaç kuralım var." },
              { who: "deniz", en: "Of course, Mr Brown. We'll play by the rules!", tr: "Tabii ki, Brown Bey. Kurallara uyacağız!" },
              { who: "mrbrown", en: "You must pay the rent on the first day of the month. And you mustn't smoke in the flat.", tr: "Kirayı ayın ilk günü ödemelisiniz. Ve dairede sigara içmemelisiniz." },
              { who: "emma", en: "No problem. We don't smoke. Can we have a pet?", tr: "Sorun değil. Sigara içmiyoruz. Evcil hayvan besleyebilir miyiz?" },
              { who: "mrbrown", en: "You can have a cat, but you can't have a dog. The neighbours don't like noise.", tr: "Kedi besleyebilirsiniz ama köpek besleyemezsiniz. Komşular gürültüden hoşlanmaz." },
              { who: "deniz", en: "Do we have to pay the bills too?", tr: "Faturaları da biz mi ödemek zorundayız?" },
              { who: "mrbrown", en: "Yes, you do. Oh, and you have to recycle. The rubbish goes out on Tuesdays.", tr: "Evet. Ha, bir de geri dönüşüm yapmak zorundasınız. Çöpler salı günleri çıkar." },
              { who: "emma", en: "Do we have to clean the windows?", tr: "Camları da biz mi silmek zorundayız?" },
              { who: "mrbrown", en: "No, you don't have to. A man cleans them every month. Any questions?", tr: "Hayır, gerek yok. Her ay bir adam siliyor. Sorunuz var mı?" },
              { who: "deniz", en: "Just one. Could you give us your phone number? Better safe than sorry!", tr: "Sadece bir tane. Bize telefon numaranızı verebilir misiniz? Sonra üzülmektense önlem almak iyidir!" },
              { who: "mrbrown", en: "Of course. And you should buy some plants. This flat is very sunny!", tr: "Tabii. Bir de birkaç bitki almalısınız. Bu daire çok güneş alıyor!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsi <b>kurallar ve tavsiyeler</b> hakkında. Birinde <b>can</b> saklı!",
            items: [
              { en: "play by the rules", say: "pley bay dı ruulz", tr: "kurallara uymak", ex: "He's a good player. He always plays by the rules.", exTr: "İyi bir oyuncu. Her zaman kurallara uyar." },
              { en: "Rules are made to be broken.", say: "ruulz ar meyd tu bi broukın", tr: "Kurallar çiğnenmek içindir.", ex: "No phones in class? Rules are made to be broken!", exTr: "Derste telefon yasak mı? Kurallar çiğnenmek içindir!" },
              { en: "When in Rome, do as the Romans do.", say: "wen in roum, du ez dı roumınz du", tr: "Girdiğin yerin âdetine uy. (Ne olursan ol, bulunduğun yerin kurallarına uy.)", ex: "In England you should queue. When in Rome, do as the Romans do!", exTr: "İngiltere'de sıraya girmelisin. Girdiğin yerin âdetine uy!" },
              { en: "Better safe than sorry.", say: "betır seyf den sori", tr: "Sonra üzülmektense önlem almak iyidir.", ex: "Take an umbrella. Better safe than sorry!", exTr: "Şemsiye al. Tedbiri elden bırakma!" },
              { en: "You can't have your cake and eat it.", say: "yu kant hev yor keyk end iit it", tr: "Hem dağ gibi hem bağ gibi olmaz. (İkisini birden alamazsın.)", ex: "You want a big flat but cheap rent? You can't have your cake and eat it!", exTr: "Hem büyük daire hem ucuz kira mı? İkisi birden olmaz!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "She ___ speak three languages.", options: ["can", "cans", "can to"], answer: "can" },
              { q: "I ___ swim when I was six.", options: ["can", "could", "must"], answer: "could" },
              { q: "You ___ pay the rent on time.", options: ["must", "must to", "musts"], answer: "must" },
              { q: "Emma ___ get up early on Mondays.", options: ["have to", "has to", "must to"], answer: "has to" },
              { q: "Yesterday I ___ work late.", options: ["must", "had to", "have to"], answer: "had to" },
              { q: "Pazar günü. İşe gitmen gerekmiyor: You ___ go to work.", options: ["mustn't", "don't have to", "can't"], answer: "don't have to" },
              { q: "Yasak! You ___ smoke here.", options: ["mustn't", "don't have to", "shouldn't to"], answer: "mustn't" },
              { q: "You look ill. You ___ see a doctor.", options: ["should", "could", "don't have to"], answer: "should" },
              { q: "En kibar rica hangisi?", options: ["Give me the salt.", "Can I have the salt?", "Could you pass the salt, please?"], answer: "Could you pass the salt, please?" }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "Kibar rica yap", q: "Ev sahibinden telefon numarasını iste.", a: "Could you give me your phone number, please?" },
              { task: "Tavsiye ver", q: "Arkadaşın: “I'm always tired.”", a: "You should go to bed early. / You shouldn't drink coffee at night." },
              { task: "Kural yaz", q: "Dairede sigara yasak.", a: "You mustn't smoke in the flat." },
              { task: "Gerek yok de", q: "Camları silmek zorunda değilsin.", a: "You don't have to clean the windows." },
              { task: "Geçmişe çevir", q: "I have to pay the bills.", a: "I had to pay the bills.", why: "must ve have to'nun geçmişi: had to." },
              { task: "Soru yap", q: "We have to recycle the bottles.", a: "Do we have to recycle the bottles?", why: "have to normal fiil gibi: do ister." },
              { task: "Hatayı düzelt", q: "He musts to go now.", a: "He must go now.", why: "Modal -s almaz, to sevmez." },
              { task: "Hatayı düzelt", q: "Do you can help me?", a: "Can you help me?", why: "Modal do istemez; kendisi öne geçer." },
              { task: "Farkı açıkla", q: "You mustn't eat it. / You don't have to eat it.", a: "1. Yeme, yasak! 2. Yemek zorunda değilsin, istersen ye.", why: "mustn't = yasak · don't have to = gerek yok." },
              { task: "Deyimle söyle", q: "Şemsiye al. Sonra üzülmektense önlem almak iyidir!", a: "Take an umbrella. Better safe than sorry!" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım",
            intro: "Öğretmenin soruyor, sen tam cümleyle cevap ver. Sonra sen ona sor!",
            items: [
              { q: "What could you do when you were a child?", tr: "Çocukken neler yapabiliyordun?", sample: "I could ride a bike, but I couldn't swim." },
              { q: "What do you have to do every day?", tr: "Her gün ne yapmak zorundasın?", sample: "I have to get up early and cook dinner." },
              { q: "What don't you have to do at the weekend?", tr: "Hafta sonu ne yapmak zorunda değilsin?", sample: "I don't have to go to work!" },
              { q: "What are the rules in your house?", tr: "Evinizin kuralları neler?", sample: "We mustn't wear shoes in the house. We have to recycle." },
              { q: "I want to learn English quickly. What should I do?", tr: "Hızlıca İngilizce öğrenmek istiyorum. Ne yapmalıyım?", sample: "You should watch films in English and practise every day." },
              { q: "What should a tourist do in your city?", tr: "Bir turist senin şehrinde ne yapmalı?", sample: "You should eat boyoz and walk by the sea!" }
            ]
          }
        ]
      },

      /* ---------------- 11. Ders: might / olasılık ---------------- */
      {
        title: "Belki… – Might ve Olasılık",
        summary: "Grammar: might, may, could · I might get the job. It'll probably rain. It definitely won't…",
        intro: "Yarın Deniz'in hayatındaki ilk <strong>iş görüşmesi</strong>! Kafasında bir sürü soru var: İşi alacak mı? Heyecanlanacak mı? Yağmur yağacak mı? " +
          "Kimse geleceği kesin bilemez, o yüzden <strong>belki</strong>'li cümlelere ihtiyacımız var: <b>I might get the job!</b> " +
          "Bu derste olasılığı ve ne kadar emin olduğunu anlatmayı öğreneceksin.",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>iş başvurusu ve iş görüşmesi</b> hakkında.",
            items: [
              { kind: "isim", en: "interview", say: "intırvyu", tr: "(iş) görüşme(si), mülakat", ex: "I have a job interview tomorrow.", exTr: "Yarın bir iş görüşmem var." },
              { kind: "fiil", en: "apply (for)", say: "ıplay", tr: "başvurmak", ex: "I applied for a job in a bank.", exTr: "Bir bankadaki işe başvurdum." },
              { kind: "isim", en: "company", say: "kampıni", tr: "şirket", ex: "She works for a big company.", exTr: "Büyük bir şirkette çalışıyor." },
              { kind: "isim", en: "manager", say: "menıcır", tr: "müdür, yönetici", ex: "The manager is very nice.", exTr: "Müdür çok iyi biri." },
              { kind: "isim", en: "salary", say: "selıri", tr: "maaş", ex: "The salary is good.", exTr: "Maaş iyi." },
              { kind: "isim", en: "result", say: "rizalt", tr: "sonuç", ex: "When will we get the results?", exTr: "Sonuçları ne zaman alacağız?" },
              { kind: "isim", en: "chance", say: "çans", tr: "şans, olasılık, fırsat", ex: "I think I have a good chance.", exTr: "Bence iyi bir şansım var." },
              { kind: "fiil", en: "hope", say: "houp", tr: "ummak", ex: "I hope you get the job!", exTr: "Umarım işi alırsın!" },
              { kind: "sıfat", en: "nervous", say: "nörvıs", tr: "gergin, heyecanlı (endişeli)", ex: "I'm a bit nervous.", exTr: "Biraz gerginim." },
              { kind: "sıfat", en: "confident", say: "konfidınt", tr: "kendinden emin", ex: "Be confident! You can do it.", exTr: "Kendinden emin ol! Yapabilirsin." }
            ]
          },

          {
            type: "note",
            title: "Tanış: <span lang=\"en\">might</span>",
            text: "<b>might</b> [mayt] = <b>belki … -ebilir</b>. Olasılık yaklaşık <b>%50</b>: olabilir de, olmayabilir de. " +
              "<br><b>I might get the job.</b> → Belki işi alırım. (İşi alabilirim.) " +
              "<br>Geçen dersin modalı olduğu için aynı krallık kuralları geçerli: <b>-s yok, to yok, arkasından yalın fiil</b>."
          },

          {
            type: "table",
            title: "Olumlu ve olumsuz",
            head: ["", "Örnek", "Anlamı"],
            rows: [
              ["Olumlu", "I <b>might</b> be late.", "Geç kalabilirim. (Belki geç kalırım.)"],
              ["Olumlu", "She <b>might</b> call you tonight.", "Belki bu akşam seni arar."],
              ["Olumsuz", "It <b>might not</b> rain.", "Belki yağmur yağmaz."],
              ["Olumsuz", "They <b>might not</b> come to the party.", "Partiye gelmeyebilirler."]
            ]
          },

          {
            type: "table",
            title: "Üç kardeş: might, may, could",
            intro: "Üçü de olasılık anlatır ve anlamları çok yakındır. Günlük konuşmada en çok <b>might</b> kullanılır.",
            head: ["Kelime", "Örnek", "Not"],
            wrap: true,
            rows: [
              ["<b>might</b> [mayt]", "It <b>might</b> rain tomorrow.", "En yaygın, günlük dil"],
              ["<b>may</b> [mey]", "It <b>may</b> rain tomorrow.", "Biraz daha resmî (haberler, hava durumu)"],
              ["<b>could</b> [kud]", "It <b>could</b> rain tomorrow.", "Sadece olumlu cümlede olasılık anlatır"]
            ]
          },

          {
            type: "note",
            title: "Tuzak: couldn't olasılık değil!",
            text: "<b>It might not be true.</b> = Doğru olmayabilir (belki doğru değil). " +
              "<br><b>It couldn't be true!</b> = Doğru olamaz! İmkânsız! " +
              "<br>Yani olumsuz olasılık için <b>might not</b> ya da <b>may not</b> kullan, <s>couldn't</s> değil."
          },

          {
            type: "table",
            title: "maybe mi, might mı?",
            intro: "İkisi aynı anlamı taşır ama yerleri farklı. <b>maybe</b> [meybi] bir zarftır, genelde <b>cümlenin başına</b> gelir. <b>might</b> ise fiilin önüne.",
            head: ["<span lang=\"en\">maybe + will</span>", "<span lang=\"en\">might</span>", "Anlamı"],
            rows: [
              ["<b>Maybe</b> I'll go.", "I <b>might</b> go.", "Belki giderim."],
              ["<b>Maybe</b> she's at home.", "She <b>might</b> be at home.", "Belki evdedir."],
              ["<b>Maybe</b> it won't rain.", "It <b>might not</b> rain.", "Belki yağmur yağmaz."]
            ]
          },

          {
            type: "table",
            title: "Ne kadar eminsin? Olasılık termometresi",
            intro: "5. dersteki <b>will</b>'e <b>definitely</b> [defınıtli] (kesinlikle) ve <b>probably</b> (muhtemelen) ekleyerek ne kadar emin olduğunu gösterebilirsin.",
            head: ["Olasılık", "Örnek", "Anlamı"],
            rows: [
              ["%100 ✅", "I'll <b>definitely</b> get the job.", "İşi kesinlikle alacağım."],
              ["%80 👍", "I'll <b>probably</b> get the job.", "Muhtemelen işi alacağım."],
              ["%50 🤷", "I <b>might</b> get the job.", "Belki işi alırım."],
              ["%20 👎", "I <b>probably won't</b> get the job.", "Muhtemelen işi alamayacağım."],
              ["%0 ❌", "I <b>definitely won't</b> get the job.", "İşi kesinlikle alamayacağım."]
            ]
          },

          {
            type: "note",
            title: "Kelimelerin yeri",
            text: "Olumlu cümlede <b>will</b>'den <b>sonra</b>: <b>I'll probably come.</b> " +
              "<br>Olumsuz cümlede <b>won't</b>'tan <b>önce</b>: <b>I probably won't come.</b> " +
              "<br>Kısa bir hile: kelime hep <b>olumsuzluktan önce</b> gelir. <s>I won't probably come.</s> ✗"
          },

          {
            type: "table",
            title: "Tahmin yürütmek: It might be…",
            intro: "Bir şeyden emin değilken tahmin yürütmek için de <b>might</b> kullanılır. Soruya genellikle <b>might</b>'lı değil, <b>Do you think…?</b> ile başlanır.",
            head: ["Soru", "Cevap", "Anlamı"],
            rows: [
              ["Who's at the door?", "It <b>might be</b> Tom.", "Kapıdaki kim? – Tom olabilir."],
              ["Where are my keys?", "They <b>might be</b> in your bag.", "Anahtarlarım nerede? – Çantanda olabilir."],
              ["<b>Do you think</b> she'll come?", "I'm not sure. She <b>might</b>.", "Sence gelecek mi? – Emin değilim. Gelebilir."]
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog: Görüşmeden önceki akşam",
            left: "deniz",
            lines: [
              { who: "emma", en: "So, the big day is tomorrow! Are you nervous?", tr: "Eee, büyük gün yarın! Gergin misin?" },
              { who: "deniz", en: "Very! There might be ten people for one job. I might not get it.", tr: "Çok! Bir iş için on kişi olabilir. İşi alamayabilirim." },
              { who: "emma", en: "Come on, be confident! Your English is great. You'll probably get it.", tr: "Hadi ama, kendinden emin ol! İngilizcen harika. Muhtemelen alacaksın." },
              { who: "deniz", en: "I hope so. It's a big company and the salary is good.", tr: "Umarım. Büyük bir şirket ve maaşı iyi." },
              { who: "emma", en: "Who's the interview with?", tr: "Görüşme kiminle?" },
              { who: "deniz", en: "The manager. She might ask difficult questions. Oh, and it might rain tomorrow!", tr: "Müdürle. Zor sorular sorabilir. Ha, bir de yarın yağmur yağabilir!" },
              { who: "emma", en: "Take an umbrella, then. And stop worrying! Let's cross that bridge when we come to it.", tr: "O zaman şemsiye al. Ve endişelenmeyi bırak! Zamanı gelince düşünürüz." },
              { who: "deniz", en: "You're right. Anyway, I've also applied for a job in a café. I'm keeping my options open.", tr: "Haklısın. Zaten bir kafedeki işe de başvurdum. Seçeneklerimi açık tutuyorum." },
              { who: "emma", en: "Good idea. When will you get the result?", tr: "İyi fikir. Sonucu ne zaman öğreneceksin?" },
              { who: "deniz", en: "I don't know. It's still up in the air. They might call me on Friday.", tr: "Bilmiyorum. Henüz belli değil. Cuma günü arayabilirler." },
              { who: "emma", en: "You'll definitely get it. Touch wood!", tr: "Kesinlikle alacaksın. Şeytanın kulağına kurşun!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsi <b>belirsizlik ve şans</b> hakkında. Dördünü diyalogda gördün!",
            items: [
              { en: "up in the air", say: "ap in di eır", tr: "henüz belli değil, havada", ex: "Our holiday plans are still up in the air.", exTr: "Tatil planlarımız henüz belli değil." },
              { en: "fifty-fifty", say: "fifti fifti", tr: "yarı yarıya, %50 ihtimal", ex: "Will it rain? I think it's fifty-fifty.", exTr: "Yağmur yağacak mı? Bence yarı yarıya." },
              { en: "keep your options open", say: "kiip yor opşınz oupın", tr: "seçeneklerini açık tutmak", ex: "Don't say no yet. Keep your options open.", exTr: "Henüz hayır deme. Seçeneklerini açık tut." },
              { en: "cross that bridge when you come to it", say: "kros det bric wen yu kam tu it", tr: "zamanı gelince düşünmek, o köprüye gelince geçmek", ex: "What if it rains? We'll cross that bridge when we come to it.", exTr: "Ya yağmur yağarsa? Zamanı gelince düşünürüz." },
              { en: "Touch wood!", say: "taç wud", tr: "Şeytanın kulağına kurşun! (Tahtaya vur!)", ex: "I've never been ill this year, touch wood!", exTr: "Bu yıl hiç hasta olmadım, şeytanın kulağına kurşun!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "I ___ go to the cinema tonight. I'm not sure.", options: ["might", "will definitely", "must"], answer: "might" },
              { q: "She might ___ late.", options: ["be", "to be", "is"], answer: "be" },
              { q: "It ___ rain. The sky is blue!", options: ["might not", "couldn't not", "mights not"], answer: "might not" },
              { q: "Belki evdedir.", options: ["Maybe she's at home.", "She maybe at home.", "Might she is at home."], answer: "Maybe she's at home." },
              { q: "%80 emin: I'll ___ come.", options: ["probably", "definitely", "might"], answer: "probably" },
              { q: "Hangisi doğru?", options: ["I won't probably come.", "I probably won't come.", "I probably not come."], answer: "I probably won't come." },
              { q: "Who's calling? – It ___ be my mum.", options: ["might", "mights", "might to"], answer: "might" },
              { q: "It's impossible! It ___ be true!", options: ["might not", "couldn't", "may not"], answer: "couldn't" },
              { q: "“Şeytanın kulağına kurşun!”", options: ["Touch wood!", "Fifty-fifty!", "Up in the air!"], answer: "Touch wood!" }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "<span lang=\"en\">might</span> ile söyle", q: "Belki yarın kar yağar.", a: "It might snow tomorrow." },
              { task: "<span lang=\"en\">might not</span> ile söyle", q: "Tom partiye gelmeyebilir.", a: "Tom might not come to the party." },
              { task: "maybe ile yeniden yaz", q: "I might buy a new phone.", a: "Maybe I'll buy a new phone." },
              { task: "<span lang=\"en\">might</span> ile yeniden yaz", q: "Maybe she's tired.", a: "She might be tired.", why: "might'tan sonra is değil, yalın be." },
              { task: "Olasılığı göster (%80)", q: "We / win / the match", a: "We'll probably win the match." },
              { task: "Olasılığı göster (%0)", q: "I / eat / that cake", a: "I definitely won't eat that cake." },
              { task: "Tahmin yürüt", q: "Where's Marco? (Belki mutfaktadır.)", a: "He might be in the kitchen." },
              { task: "Hatayı düzelt", q: "She mights to come.", a: "She might come.", why: "Modal: -s yok, to yok." },
              { task: "Hatayı düzelt", q: "I won't definitely go.", a: "I definitely won't go.", why: "definitely olumsuzluktan önce gelir." },
              { task: "Deyimle söyle", q: "Planlarımız henüz belli değil.", a: "Our plans are still up in the air." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım: Belki…",
            intro: "Öğretmenin soruyor, sen ne kadar emin olduğunu göstererek cevap ver. Sonra sen ona sor!",
            items: [
              { q: "What are you doing this weekend?", tr: "Bu hafta sonu ne yapıyorsun?", sample: "I'm not sure. I might visit my friends, or I might stay at home." },
              { q: "Do you think it'll rain tomorrow?", tr: "Sence yarın yağmur yağacak mı?", sample: "It might. It's fifty-fifty." },
              { q: "Will you travel abroad next year?", tr: "Gelecek yıl yurt dışına gidecek misin?", sample: "I'll probably go to Italy. Touch wood!" },
              { q: "Will you speak perfect English in five years?", tr: "Beş yıl sonra mükemmel İngilizce konuşacak mısın?", sample: "I'll definitely speak better English!" },
              { q: "Where might your phone be? (You can't find it.)", tr: "Telefonun nerede olabilir? (Bulamıyorsun.)", sample: "It might be in my bag, or it might be in the car." },
              { q: "Imagine a job interview. How do you feel?", tr: "Bir iş görüşmesi düşün. Nasıl hissedersin?", sample: "I might be nervous, but I'll try to be confident." }
            ]
          }
        ]
      },

      /* ---------------- 12. Ders: First conditional ---------------- */
      {
        title: "Ya Şöyle Olursa? – First Conditional",
        summary: "Grammar: if + present simple, will · If it rains, we'll stay at home. unless, when",
        intro: "Harika haber: Deniz işi aldı! 🎉 Ama ilk iş günü… <b>13 Ocak, cuma</b>! Batıl inançlı Marco çok endişeli: " +
          "<b>“If you walk under a ladder, you'll have bad luck!”</b> Bu derste <strong>“-rsa / -rse”</strong>li cümleleri, yani " +
          "<strong>first conditional</strong>'ı öğreneceksin: gerçekten olabilecek bir durum ve onun sonucu.",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>şans ve batıl inançlar</b> hakkında. Türklerin ve İngilizlerin batıl inançları sandığından çok benzer!",
            items: [
              { kind: "isim", en: "superstition", say: "supırstişın", tr: "batıl inanç", ex: "Do you believe in superstitions?", exTr: "Batıl inançlara inanır mısın?" },
              { kind: "isim", en: "luck", say: "lak", tr: "şans (talih)", ex: "Good luck with your exam!", exTr: "Sınavında bol şans!" },
              { kind: "sıfat", en: "unlucky", say: "anlaki", tr: "şanssız, uğursuz", ex: "Thirteen is an unlucky number.", exTr: "On üç uğursuz bir sayıdır." },
              { kind: "isim", en: "ladder", say: "ledır", tr: "(seyyar) merdiven", ex: "Don't walk under the ladder!", exTr: "Merdivenin altından geçme!" },
              { kind: "isim", en: "salt", say: "solt", tr: "tuz", ex: "Can you pass the salt, please?", exTr: "Tuzu uzatır mısın, lütfen?" },
              { kind: "isim", en: "palm", say: "paam", tr: "avuç içi", ex: "My palm is itchy.", exTr: "Avucum kaşınıyor." },
              { kind: "fiil", en: "spill", say: "spil", tr: "dökmek (sıvı, tuz vb.)", ex: "Oh no, I spilled my coffee!", exTr: "Eyvah, kahvemi döktüm!" },
              { kind: "fiil", en: "wish", say: "wiş", tr: "dilemek; dilek", ex: "Make a wish!", exTr: "Bir dilek tut!" },
              { kind: "fiil", en: "believe (in)", say: "biliiv", tr: "inanmak", ex: "I don't believe in luck.", exTr: "Şansa inanmam." },
              { kind: "fiil", en: "itch", say: "iç", tr: "kaşınmak", ex: "My nose itches.", exTr: "Burnum kaşınıyor." }
            ]
          },

          {
            type: "note",
            title: "Gerçek ihtimal, gerçek sonuç",
            text: "First conditional, <b>gerçekten olabilecek</b> bir şeyi ve onun <b>gelecekteki sonucunu</b> anlatır. " +
              "<br>Türkçede: <b>Yağmur yağ<u>arsa</u>, evde kal<u>ırız</u>.</b> " +
              "<br>İngilizcede: <b>If it <u>rains</u>, we<u>'ll</u> stay at home.</b> " +
              "<br><b>if</b> [if] = <b>-sa / -se</b> (eğer). İki parça var: <b>şart</b> (if…) ve <b>sonuç</b> (will…)."
          },

          {
            type: "table",
            title: "Formül",
            intro: "<b>if</b> tarafında <b>present simple</b>, sonuç tarafında <b>will</b>. Hepsi zaten bildiğin zamanlar!",
            head: ["Şart: <span lang=\"en\">if + present simple</span>", "Sonuç: <span lang=\"en\">will</span> + yalın fiil", "Anlamı"],
            wrap: true,
            rows: [
              ["If it <b>rains</b>,", "we<b>'ll stay</b> at home.", "Yağmur yağarsa evde kalırız."],
              ["If you <b>study</b>,", "you<b>'ll pass</b> the exam.", "Çalışırsan sınavı geçersin."],
              ["If she <b>doesn't hurry</b>,", "she<b>'ll miss</b> the bus.", "Acele etmezse otobüsü kaçırır."],
              ["If I <b>get</b> the job,", "I <b>won't need</b> money from my parents.", "İşi alırsam ailemden paraya ihtiyacım olmaz."]
            ]
          },

          {
            type: "note",
            title: "En büyük tuzak: <span lang=\"en\">if</span>'ten sonra <span lang=\"en\">will</span> yok!",
            text: "Türkçede “yağarsa” gelecek gibi hissettirir, o yüzden <b>will</b> eklemek isteriz. Ama İngilizcede <b>if</b> tarafı hep <b>present simple</b>: " +
              "<br><s>If it will rain, we'll stay at home.</s> ✗ → <b>If it rains, we'll stay at home.</b> ✓ " +
              "<br>Kural: <b>will</b> sadece <b>sonuç</b> tarafında oturur. If'le aynı odada olamaz!"
          },

          {
            type: "note",
            title: "Sıra değişebilir",
            text: "İki parçanın yerini değiştirebilirsin, anlam aynı kalır. Tek fark <b>virgül</b>: " +
              "<br><b>If</b> başta → virgül var: <b>If it rains, we'll stay at home.</b> " +
              "<br><b>If</b> ortada → virgül yok: <b>We'll stay at home if it rains.</b>"
          },

          {
            type: "table",
            title: "Sonuç tarafında başka neler olabilir?",
            intro: "Sonuç her zaman <b>will</b> olmak zorunda değil. Geçen derslerdeki modallar ve emir cümleleri de gelebilir:",
            head: ["Sonuç", "Örnek", "Anlamı"],
            wrap: true,
            rows: [
              ["might (belki)", "If it's sunny, we <b>might</b> go to the beach.", "Hava güneşli olursa belki plaja gideriz."],
              ["can (izin, olanak)", "If you finish early, you <b>can</b> go home.", "Erken bitirirsen eve gidebilirsin."],
              ["should (tavsiye)", "If you feel ill, you <b>should</b> see a doctor.", "Kendini hasta hissedersen doktora gitmelisin."],
              ["Emir cümlesi", "If you see Tom, <b>tell</b> him to call me.", "Tom'u görürsen beni aramasını söyle."]
            ]
          },

          {
            type: "table",
            title: "unless = if … not",
            intro: "<b>unless</b> [ınles] = <b>-madıkça, -mazsa</b>. Kendisi olumsuz anlam taşır; arkasına <b>not</b> gelmez.",
            head: ["<span lang=\"en\">if … not</span>", "<span lang=\"en\">unless</span>", "Anlamı"],
            rows: [
              ["If you <b>don't</b> hurry, you'll be late.", "<b>Unless</b> you hurry, you'll be late.", "Acele etmezsen geç kalırsın."],
              ["I won't go if it <b>doesn't</b> stop raining.", "I won't go <b>unless</b> it stops raining.", "Yağmur durmazsa gitmem."]
            ]
          },

          {
            type: "note",
            title: "<span lang=\"en\">if</span> mi, <span lang=\"en\">when</span> mi?",
            text: "<b>if</b> = <b>belki</b> olacak (emin değilim). <b>when</b> = <b>kesin</b> olacak, sadece zamanı söylüyorum. " +
              "<br><b>If I see Tom, I'll tell him.</b> → Belki görürüm, belki görmem. " +
              "<br><b>When I get home, I'll call you.</b> → Eve kesin gideceğim; gidince ararım. " +
              "<br>Dikkat: <b>when</b>'den sonra da <b>will</b> yok! <s>When I will get home</s> ✗"
          },

          {
            type: "table",
            title: "Batıl inançlar: Türkiye ve İngiltere",
            intro: "Batıl inançlar first conditional'ın en eğlenceli örnekleri! Bazıları iki ülkede de aynı.",
            head: ["Batıl inanç", "Nerede?", "Anlamı"],
            wrap: true,
            rows: [
              ["If you walk under a ladder, you'll have bad luck.", "🇬🇧", "Merdiven altından geçersen şansın kötü gider."],
              ["If you spill salt, you'll have an argument.", "🇬🇧 🇹🇷", "Tuz dökersen kavga çıkar."],
              ["If you break a mirror, you'll have seven years of bad luck.", "🇬🇧 🇹🇷", "Ayna kırarsan yedi yıl şanssızlık getirir."],
              ["If your right palm itches, you'll get money.", "🇹🇷", "Sağ avucun kaşınırsa para gelir."],
              ["If you cut your nails at night, you'll have bad luck.", "🇹🇷", "Gece tırnak kesersen uğursuzluk getirir."],
              ["If a black cat walks in front of you, you'll be lucky!", "🇬🇧", "Önünden kara kedi geçerse şanslı olursun! (Türkiye'nin tersi!)"]
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog: 13 Ocak, cuma",
            left: "deniz",
            lines: [
              { who: "marco", en: "Deniz, wait! It's Friday the thirteenth! If you go to work today, something bad will happen!", tr: "Deniz, dur! Bugün 13'ü, cuma! Bugün işe gidersen kötü bir şey olacak!" },
              { who: "deniz", en: "Marco, it's my first day! If I don't go, they'll fire me!", tr: "Marco, bugün ilk günüm! Gitmezsem beni kovarlar!" },
              { who: "marco", en: "OK, but be careful. Look, there's a ladder! If you walk under it, you'll have bad luck.", tr: "Tamam, ama dikkatli ol. Bak, bir merdiven var! Altından geçersen şansın kötü gider." },
              { who: "deniz", en: "I don't believe in superstitions. Oh no! I've just spilled the salt!", tr: "Ben batıl inançlara inanmam. Eyvah! Az önce tuzu döktüm!" },
              { who: "marco", en: "Quick! Throw some salt over your left shoulder. If you do that, the bad luck will go away.", tr: "Çabuk! Sol omzunun üstünden biraz tuz at. Bunu yaparsan uğursuzluk gider." },
              { who: "emma", en: "Marco, stop it! Deniz, unless you leave now, you'll miss the bus!", tr: "Marco, kes şunu! Deniz, hemen çıkmazsan otobüsü kaçıracaksın!" },
              { who: "deniz", en: "You're right. Wish me luck!", tr: "Haklısın. Bana şans dileyin!" },
              { who: "emma", en: "Break a leg! When you get home, tell us everything.", tr: "Bol şans! Eve gelince bize her şeyi anlat." },
              { who: "marco", en: "And if you see a black cat, call me!", tr: "Bir de kara kedi görürsen beni ara!" },
              { who: "deniz", en: "Ha ha! In England a black cat is lucky, Marco!", tr: "Ha ha! İngiltere'de kara kedi şans getirir, Marco!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsi <b>şans</b> ve <b>ihtimaller</b> hakkında. İkisinin içinde <b>if</b> saklı!",
            items: [
              { en: "Break a leg!", say: "breyk ı leg", tr: "Bol şans! (özellikle sahneye ya da önemli bir işe çıkan birine)", ex: "Your interview is today? Break a leg!", exTr: "Görüşmen bugün mü? Bol şans!" },
              { en: "beginner's luck", say: "biginırz lak", tr: "acemi şansı", ex: "I won my first game. It was beginner's luck!", exTr: "İlk oyunumu kazandım. Acemi şansıydı!" },
              { en: "Better luck next time!", say: "betır lak nekst taym", tr: "Bir dahaki sefere!", ex: "You didn't win? Never mind. Better luck next time!", exTr: "Kazanamadın mı? Boş ver. Bir dahaki sefere!" },
              { en: "if worst comes to worst", say: "if wörst kamz tu wörst", tr: "en kötü ihtimalle, iş işten geçerse", ex: "If worst comes to worst, we'll take a taxi.", exTr: "En kötü ihtimalle taksiye bineriz." },
              { en: "If at first you don't succeed, try, try again.", say: "if et först yu dont sıksiid, tray tray ıgen", tr: "İlk seferde başaramazsan tekrar tekrar dene. (Pes etme!)", ex: "You failed your driving test? If at first you don't succeed, try, try again!", exTr: "Ehliyet sınavını geçemedin mi? Pes etme, tekrar dene!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "If it ___ tomorrow, we'll stay at home.", options: ["rains", "will rain", "rain"], answer: "rains" },
              { q: "If you study, you ___ the exam.", options: ["pass", "'ll pass", "passed"], answer: "'ll pass" },
              { q: "If she ___ hurry, she'll miss the bus.", options: ["doesn't", "won't", "don't"], answer: "doesn't" },
              { q: "I'll call you when I ___ home.", options: ["get", "will get", "got"], answer: "get" },
              { q: "___ you hurry, you'll be late.", options: ["If", "Unless", "When"], answer: "Unless" },
              { q: "If you see Emma, ___ her to call me.", options: ["tell", "will tell", "tells"], answer: "tell" },
              { q: "Hangisinde virgül doğru?", options: ["If it's sunny, we'll go out.", "We'll go out, if it's sunny.", "If it's sunny we'll, go out."], answer: "If it's sunny, we'll go out." },
              { q: "Belki olacak (emin değilim): ___ I see Tom, I'll tell him.", options: ["If", "When"], answer: "If" },
              { q: "“Bol şans!” (sahneye çıkan birine)", options: ["Break a leg!", "Beginner's luck!", "Better luck next time!"], answer: "Break a leg!" }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "Cümleyi tamamla", q: "If it's sunny tomorrow, …", a: "If it's sunny tomorrow, we'll go to the beach.", why: "Sonuç tarafında will." },
              { task: "Cümle kur", q: "you / eat too much cake / feel ill", a: "If you eat too much cake, you'll feel ill." },
              { task: "Olumsuz şart", q: "Tom / not / call / I / be / angry", a: "If Tom doesn't call, I'll be angry." },
              { task: "Sırayı değiştir", q: "If I'm tired, I'll go to bed early.", a: "I'll go to bed early if I'm tired.", why: "if ortadaysa virgül yok." },
              { task: "unless ile yaz", q: "If you don't practise, you won't improve.", a: "Unless you practise, you won't improve.", why: "unless zaten olumsuz: don't yok." },
              { task: "İngilizceye çevir", q: "İşi alırsam bir parti vereceğim.", a: "If I get the job, I'll have a party." },
              { task: "Hatayı düzelt", q: "If it will snow, we'll make a snowman.", a: "If it snows, we'll make a snowman.", why: "if tarafında will yok." },
              { task: "Hatayı düzelt", q: "When I will arrive, I'll text you.", a: "When I arrive, I'll text you.", why: "when tarafında da will yok." },
              { task: "Batıl inancı İngilizce söyle", q: "Ayna kırarsan yedi yıl şanssızlık getirir.", a: "If you break a mirror, you'll have seven years of bad luck." },
              { task: "Deyimle söyle", q: "En kötü ihtimalle otobüse bineriz.", a: "If worst comes to worst, we'll take the bus." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım: Ya şöyle olursa?",
            intro: "Öğretmenin soruyor, sen first conditional ile cevap ver. Sonra sen ona sor!",
            items: [
              { q: "What will you do if it rains this weekend?", tr: "Bu hafta sonu yağmur yağarsa ne yapacaksın?", sample: "If it rains, I'll stay at home and watch a film." },
              { q: "What will you do if you get some free time tonight?", tr: "Bu akşam boş vaktin olursa ne yapacaksın?", sample: "If I have free time, I'll call my best friend." },
              { q: "What will happen if you don't sleep tonight?", tr: "Bu gece uyumazsan ne olur?", sample: "If I don't sleep, I'll be very tired tomorrow." },
              { q: "What will you buy if you get a lot of money?", tr: "Çok para kazanırsan ne alacaksın?", sample: "If I get a lot of money, I'll buy a house by the sea." },
              { q: "Tell me a Turkish superstition.", tr: "Bana bir Türk batıl inancı anlat.", sample: "If your left palm itches, you'll spend money!" },
              { q: "Do you believe in superstitions?", tr: "Batıl inançlara inanır mısın?", sample: "No, I don't. But if I spill salt, I'm a bit scared!" }
            ]
          }
        ]
      },

      /* ---------------- 13. Ders: there is / there are ---------------- */
      {
        title: "Mahallemde Neler Var? – There is / There are",
        summary: "Grammar: there is / there are · There's a bakery. There are two cafés. Is there a gym?",
        intro: "Deniz yeni dairesine yerleşti ve annesi merak ediyor: <b>“Mahallen nasıl? Yakında market var mı?”</b> " +
          "Türkçede bunu tek kelimeyle söyleriz: <strong>var / yok</strong>. İngilizcede de çok kolay bir kalıbı var: <strong>there is / there are</strong>. " +
          "Bu ders kısa ve rahat: bir kalıp, bir harita ve bol bol konuşma!",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>mahallede</b> bulunan yerler. A1'de station, bank, library gibi yerleri öğrenmiştin; bunlar yeni!",
            items: [
              { kind: "isim", en: "bakery", say: "beykıri", tr: "fırın, pastane", ex: "The bakery opens at seven.", exTr: "Fırın yedide açılır." },
              { kind: "isim", en: "pharmacy", say: "farmısi", tr: "eczane", ex: "I need some medicine from the pharmacy.", exTr: "Eczaneden biraz ilaç lazım." },
              { kind: "isim", en: "post office", say: "poust ofis", tr: "postane", ex: "The post office is closed on Sundays.", exTr: "Postane pazar günleri kapalı." },
              { kind: "isim", en: "gym", say: "cim", tr: "spor salonu", ex: "I go to the gym on Mondays.", exTr: "Pazartesileri spor salonuna giderim." },
              { kind: "isim", en: "cinema", say: "sinıma", tr: "sinema", ex: "Let's go to the cinema tonight!", exTr: "Bu akşam sinemaya gidelim!" },
              { kind: "isim", en: "restaurant", say: "restront", tr: "restoran, lokanta", ex: "It's a small Italian restaurant.", exTr: "Küçük bir İtalyan restoranı." },
              { kind: "isim", en: "square", say: "skweır", tr: "meydan", ex: "We met in the main square.", exTr: "Ana meydanda buluştuk." },
              { kind: "isim", en: "bridge", say: "bric", tr: "köprü", ex: "Walk over the bridge.", exTr: "Köprünün üstünden yürü." },
              { kind: "isim", en: "playground", say: "pleygraund", tr: "çocuk parkı, oyun alanı", ex: "The children are in the playground.", exTr: "Çocuklar oyun alanında." },
              { kind: "isim", en: "shopping centre", say: "şoping sentır", tr: "alışveriş merkezi, AVM", ex: "The shopping centre is very crowded.", exTr: "AVM çok kalabalık." }
            ]
          },

          {
            type: "note",
            title: "var = <span lang=\"en\">there is</span>",
            text: "Türkçede bir yerde bir şeyin olduğunu <b>var</b> ile söyleriz: <b>Mahallemde bir fırın var.</b> " +
              "<br>İngilizcede: <b>There's a bakery in my street.</b> " +
              "<br>Burada <b>there</b> “orada” demek değil; sadece cümleyi başlatan küçük bir kelime. <b>There is</b> = <b>var</b>, o kadar!"
          },

          {
            type: "table",
            title: "Tek mi, çok mu?",
            intro: "Tek bir şey için <b>there is</b> (kısaca <b>there's</b> [deırz]), birden fazla şey için <b>there are</b> [deır ar].",
            head: ["", "Örnek", "Anlamı"],
            rows: [
              ["Tek", "<b>There's</b> a bakery near my flat.", "Dairemin yakınında bir fırın var."],
              ["Tek", "<b>There's</b> an Italian restaurant in the square.", "Meydanda bir İtalyan restoranı var."],
              ["Çok", "<b>There are</b> two cafés in my street.", "Sokağımda iki kafe var."],
              ["Çok", "<b>There are</b> lots of shops in the shopping centre.", "AVM'de bir sürü dükkân var."]
            ]
          },

          {
            type: "table",
            title: "yok ve var mı?",
            intro: "Olumsuz ve soru, 1. dersteki <b>is / are</b> gibi çalışır. Çoğulda <b>any</b> [eni] eklenir; şimdilik onu kalıbın bir parçası gibi ezberle.",
            head: ["", "Tek", "Çok"],
            wrap: true,
            rows: [
              ["Yok", "<b>There isn't</b> a gym.", "<b>There aren't any</b> cinemas."],
              ["Var mı?", "<b>Is there</b> a pharmacy near here?", "<b>Are there any</b> restaurants?"],
              ["Evet", "Yes, <b>there is</b>.", "Yes, <b>there are</b>."],
              ["Hayır", "No, <b>there isn't</b>.", "No, <b>there aren't</b>."]
            ]
          },

          {
            type: "note",
            title: "Türklerin en sık hatası",
            text: "“Sokağımda fırın var” cümlesini kelime kelime çevirince <b>have</b> kullanmak isteriz. Ama yer anlatırken <b>have</b> olmaz: " +
              "<br><s>My street has a bakery.</s> pek doğal değil · <s>In my street have a bakery.</s> ✗ " +
              "<br>→ <b>There's a bakery in my street.</b> ✓ " +
              "<br>Kısa cevapta da kısaltma yok: <s>Yes, there's.</s> ✗ → <b>Yes, there is.</b> ✓"
          },

          {
            type: "cityMap",
            caption: "A1'deki haritayı hatırladın mı? Şimdi ona there is / there are ile bak."
          },

          {
            type: "mcq",
            title: "Haritaya bak: Var mı, yok mu?",
            items: [
              { q: "Is there a museum in High Street?", options: ["Yes, there is.", "No, there isn't."], answer: "Yes, there is." },
              { q: "Is there a cinema on the map?", options: ["Yes, there is.", "No, there isn't."], answer: "No, there isn't." },
              { q: "How many cafés are there?", options: ["There's one café.", "There are two cafés."], answer: "There's one café." },
              { q: "Is there a hospital?", options: ["Yes, there is. It's in Station Road.", "No, there isn't."], answer: "Yes, there is. It's in Station Road." }
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog: Annemle görüntülü konuşma",
            left: "deniz",
            lines: [
              { who: "mum", en: "So, tell me about your new flat. Is it nice?", tr: "Eee, anlat bakalım yeni daireni. Güzel mi?" },
              { who: "deniz", en: "It's lovely, Mum! There are two bedrooms and there's a small balcony.", tr: "Çok güzel, anne! İki yatak odası var, küçük bir balkon da var." },
              { who: "mum", en: "And the neighbourhood? Are there any shops?", tr: "Ya mahalle? Dükkân var mı?" },
              { who: "deniz", en: "Yes, there are. There's a bakery next to my flat. The bread is delicious!", tr: "Evet, var. Dairemin yanında bir fırın var. Ekmekleri çok lezzetli!" },
              { who: "mum", en: "Is there a pharmacy? In case you get ill.", tr: "Eczane var mı? Belki hasta olursun diye." },
              { who: "deniz", en: "Yes, there is. It's just around the corner.", tr: "Evet, var. Hemen köşede." },
              { who: "mum", en: "Good. Is it a quiet street?", tr: "Güzel. Sakin bir sokak mı?" },
              { who: "deniz", en: "Very quiet. There aren't any bars, but there's a playground, so there are lots of children.", tr: "Çok sakin. Hiç bar yok ama bir çocuk parkı var, o yüzden bir sürü çocuk var." },
              { who: "mum", en: "It sounds perfect. But you know… there's no place like home!", tr: "Harika görünüyor. Ama bilirsin… hiçbir yer ev gibi değildir!" },
              { who: "deniz", en: "I know, Mum. I miss you too!", tr: "Biliyorum, anne. Ben de seni özledim!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsi <b>yer ve ev</b> hakkında. İkisinin içinde <b>there's</b> saklı!",
            items: [
              { en: "There's no place like home.", say: "deırz nou pleys layk houm", tr: "Hiçbir yer ev gibi değildir.", ex: "Holidays are great, but there's no place like home.", exTr: "Tatiller harika ama hiçbir yer ev gibi değil." },
              { en: "Home sweet home!", say: "houm swiit houm", tr: "Evim güzel evim!", ex: "After two weeks away: home sweet home!", exTr: "İki hafta uzakta kaldıktan sonra: evim güzel evim!" },
              { en: "just around the corner", say: "cast ıraund dı kornır", tr: "hemen köşede, çok yakın(da)", ex: "The bakery is just around the corner.", exTr: "Fırın hemen köşede." },
              { en: "in the middle of nowhere", say: "in dı midıl ıv nouweır", tr: "kuş uçmaz kervan geçmez bir yerde, ıssız bir yerde", ex: "Their house is in the middle of nowhere. There aren't any shops!", exTr: "Evleri kuş uçmaz kervan geçmez bir yerde. Hiç dükkân yok!" },
              { en: "There's no such thing as a free lunch.", say: "deırz nou saç ting ez ı frii lanç", tr: "Bedava peynir fare kapanında olur.", ex: "A free phone? There's no such thing as a free lunch!", exTr: "Bedava telefon mu? Bedava peynir fare kapanında olur!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "___ a gym near my flat.", options: ["There's", "There are", "It has"], answer: "There's" },
              { q: "___ three restaurants in the square.", options: ["There is", "There are", "They are"], answer: "There are" },
              { q: "There ___ any cinemas in my town.", options: ["isn't", "aren't", "don't"], answer: "aren't" },
              { q: "___ there a pharmacy near here?", options: ["Is", "Are", "Has"], answer: "Is" },
              { q: "Are there any shops? – Yes, ___.", options: ["there are", "there're", "they are"], answer: "there are" },
              { q: "Hangisi doğru?", options: ["In my street has a bakery.", "There's a bakery in my street.", "My street there is a bakery."], answer: "There's a bakery in my street." },
              { q: "“Hiçbir yer ev gibi değildir.”", options: ["There's no place like home.", "Home sweet home!", "Just around the corner."], answer: "There's no place like home." }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "İngilizceye çevir", q: "Sokağımda bir fırın var.", a: "There's a bakery in my street." },
              { task: "İngilizceye çevir", q: "Meydanda iki restoran var.", a: "There are two restaurants in the square." },
              { task: "Olumsuz yap", q: "There's a cinema in my town.", a: "There isn't a cinema in my town." },
              { task: "Olumsuz yap", q: "There are some parks here.", a: "There aren't any parks here.", why: "Çoğul olumsuzda any." },
              { task: "Soru yap", q: "There's a post office near here.", a: "Is there a post office near here?" },
              { task: "Soru yap", q: "There are restaurants in the shopping centre.", a: "Are there any restaurants in the shopping centre?" },
              { task: "Kısa cevap ver (✓)", q: "Is there a bridge in your city?", a: "Yes, there is.", why: "Kısa cevapta kısaltma yok: Yes, there's ✗" },
              { task: "Hatayı düzelt", q: "In my street have a playground.", a: "There's a playground in my street.", why: "Yer anlatırken have değil, there is." },
              { task: "Hatayı düzelt", q: "There is three cafés.", a: "There are three cafés.", why: "Çoğul → there are." },
              { task: "Deyimle söyle", q: "Eczane hemen köşede.", a: "The pharmacy is just around the corner." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım: Senin mahallen",
            intro: "Öğretmenin soruyor, sen kendi mahalleni anlat. Sonra sen ona sor!",
            items: [
              { q: "What's in your street?", tr: "Sokağında neler var?", sample: "There's a bakery, a pharmacy and two cafés." },
              { q: "Is there a gym near your home?", tr: "Evinin yakınında spor salonu var mı?", sample: "Yes, there is. It's just around the corner." },
              { q: "Are there any good restaurants in your neighbourhood?", tr: "Mahallende iyi restoranlar var mı?", sample: "Yes, there are. There's a great kebab restaurant!" },
              { q: "What isn't there in your neighbourhood?", tr: "Mahallende ne yok?", sample: "There isn't a cinema and there aren't any parks." },
              { q: "How many rooms are there in your home?", tr: "Evinde kaç oda var?", sample: "There are three bedrooms, a living room and a kitchen." },
              { q: "Describe your dream neighbourhood.", tr: "Hayalindeki mahalleyi anlat.", sample: "There's a beach, there are lots of trees and there aren't any cars!" }
            ]
          }
        ]
      },

      /* ---------------- 14. Ders: some / any, much / many ---------------- */
      {
        title: "Alışveriş Listesi – some / any, much / many",
        summary: "Grammar: some / any · much / many / a lot of · How much milk? How many eggs?",
        intro: "Deniz bu akşam Emma'ya bir Türk kahvaltısı yemeği yapacak: <strong>menemen</strong>! Önce bir alışveriş listesi lazım: " +
          "<b>Do we have any eggs? How many tomatoes do we need?</b> Bu derste <strong>sayılabilen</strong> ve <strong>sayılamayan</strong> " +
          "şeyleri ve onlarla kullanılan küçük kelimeleri öğreneceksin. Kısa ve lezzetli bir ders!",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>mutfak ve market</b> kelimeleri. Her kartta sayılabilir mi, sayılamaz mı yazıyor: bu dersin anahtarı bu!",
            items: [
              { kind: "isim", en: "egg", say: "eg", tr: "yumurta · sayılabilir", ex: "I need six eggs.", exTr: "Altı yumurtaya ihtiyacım var." },
              { kind: "isim", en: "tomato", say: "tımatou", tr: "domates · sayılabilir", ex: "These tomatoes are very red.", exTr: "Bu domatesler çok kırmızı." },
              { kind: "isim", en: "onion", say: "anyın", tr: "soğan · sayılabilir", ex: "Cut the onion, please.", exTr: "Soğanı doğra, lütfen." },
              { kind: "isim", en: "apple", say: "epıl", tr: "elma · sayılabilir", ex: "I eat an apple every day.", exTr: "Her gün bir elma yerim." },
              { kind: "isim", en: "bread", say: "bred", tr: "ekmek · sayılamaz", ex: "The bread is still warm.", exTr: "Ekmek hâlâ sıcak." },
              { kind: "isim", en: "milk", say: "milk", tr: "süt · sayılamaz", ex: "Do you take milk in your tea?", exTr: "Çayına süt koyar mısın?" },
              { kind: "isim", en: "cheese", say: "çiiz", tr: "peynir · sayılamaz", ex: "Turkish white cheese is delicious.", exTr: "Türk beyaz peyniri çok lezzetli." },
              { kind: "isim", en: "butter", say: "batır", tr: "tereyağı · sayılamaz", ex: "Fry the eggs in butter.", exTr: "Yumurtaları tereyağında kızart." },
              { kind: "isim", en: "rice", say: "rays", tr: "pirinç, pilav · sayılamaz", ex: "We need some rice for dinner.", exTr: "Akşam yemeği için biraz pirince ihtiyacımız var." },
              { kind: "isim", en: "sugar", say: "şugır", tr: "şeker (toz şeker) · sayılamaz", ex: "No sugar for me, thanks.", exTr: "Bana şeker yok, teşekkürler." }
            ]
          },

          {
            type: "note",
            title: "Sayabiliyor musun?",
            text: "<b>Sayılabilir</b> şeyleri tek tek sayarsın: <b>one egg, two eggs, three eggs</b>. Önüne <b>a / an</b> gelir, çoğulu <b>-s</b> alır. " +
              "<br><b>Sayılamaz</b> şeyler sıvılar, tozlar ya da bölünebilen şeylerdir: <b>milk, sugar, bread, cheese</b>. " +
              "<b>a</b> almazlar, <b>-s</b> almazlar: <s>a milk</s> ✗ · <s>two breads</s> ✗ " +
              "<br>Sayılamaz bir şeyi saymak için kap ya da miktar kullan: <b>a bottle of milk</b> (bir şişe süt) · <b>a loaf of bread</b> (bir somun ekmek) · <b>a kilo of rice</b> (bir kilo pirinç)."
          },

          {
            type: "table",
            title: "some ve any",
            intro: "İkisi de <b>biraz, birkaç</b> demek ve hem sayılabilir hem sayılamaz isimlerle kullanılır. Fark sadece cümlenin türünde:",
            head: ["Cümle", "Örnek", "Anlamı"],
            wrap: true,
            rows: [
              ["Olumlu → <b>some</b> [sam]", "We need <b>some</b> eggs and <b>some</b> milk.", "Biraz yumurta ve süte ihtiyacımız var."],
              ["Olumsuz → <b>any</b> [eni]", "We don't have <b>any</b> cheese.", "Hiç peynirimiz yok."],
              ["Soru → <b>any</b>", "Do we have <b>any</b> tomatoes?", "Domatesimiz var mı?"],
              ["Rica, teklif → <b>some</b>", "Can I have <b>some</b> water? · Would you like <b>some</b> tea?", "Biraz su alabilir miyim? · Biraz çay ister misin?"]
            ]
          },

          {
            type: "note",
            title: "Kolay hatırla",
            text: "<b>some</b> = <b>evet</b> cümlelerinin kelimesi. <b>any</b> = <b>hayır</b> ve <b>soru</b> cümlelerinin kelimesi. " +
              "<br>Tek istisna: bir şey <b>isterken ya da ikram ederken</b> soru olsa bile <b>some</b> kullanılır, çünkü cevabın “evet” olmasını bekliyorsun!"
          },

          {
            type: "table",
            title: "much, many, a lot of",
            intro: "<b>Çok</b> demenin üç yolu var. Hangisini seçeceğin ismin türüne bağlı:",
            head: ["Kelime", "Ne ile?", "Örnek"],
            wrap: true,
            rows: [
              ["<b>many</b> [meni]", "Sayılabilir (çoğul)", "We don't have <b>many</b> eggs."],
              ["<b>much</b> [maç]", "Sayılamaz", "There isn't <b>much</b> milk."],
              ["<b>a lot of</b> [ı lot ıv]", "İkisi de", "I eat <b>a lot of</b> apples. · She drinks <b>a lot of</b> tea."]
            ]
          },

          {
            type: "note",
            title: "Günlük konuşmanın sırrı",
            text: "İngilizler <b>much</b> ve <b>many</b>'yi en çok <b>olumsuz</b> ve <b>soru</b> cümlelerinde kullanır. " +
              "Olumlu cümlede ise neredeyse hep <b>a lot of</b> der: <b>I drink a lot of coffee.</b> (<s>I drink much coffee</s> çok resmî ve garip duyulur.)"
          },

          {
            type: "table",
            title: "How much? How many?",
            head: ["Soru", "Ne ile?", "Cevap"],
            rows: [
              ["<b>How many</b> eggs do we need?", "Sayılabilir", "Four."],
              ["<b>How much</b> milk is there?", "Sayılamaz", "Not much. Half a bottle."],
              ["<b>How much</b> is it?", "Fiyat (A1'den!)", "Three pounds."]
            ]
          },

          {
            type: "dialogue",
            title: "Diyalog: Menemen için alışveriş listesi",
            left: "deniz",
            lines: [
              { who: "deniz", en: "Emma, tonight I'm making menemen! It's a Turkish dish with eggs and tomatoes.", tr: "Emma, bu akşam menemen yapıyorum! Yumurta ve domatesle yapılan bir Türk yemeği." },
              { who: "emma", en: "Yum! What do we need? Let's make a shopping list.", tr: "Nefis! Neye ihtiyacımız var? Bir alışveriş listesi yapalım." },
              { who: "deniz", en: "First, eggs. Do we have any eggs?", tr: "Önce yumurta. Hiç yumurtamız var mı?" },
              { who: "emma", en: "Yes, but not many. Only two.", tr: "Evet ama çok değil. Sadece iki tane." },
              { who: "deniz", en: "We need six. And some tomatoes, some peppers and some butter.", tr: "Altı tane lazım. Bir de biraz domates, biraz biber ve biraz tereyağı." },
              { who: "emma", en: "How many tomatoes?", tr: "Kaç domates?" },
              { who: "deniz", en: "Four big tomatoes. And some white cheese.", tr: "Dört büyük domates. Bir de biraz beyaz peynir." },
              { who: "emma", en: "What about onions?", tr: "Peki soğan?" },
              { who: "deniz", en: "Onions in menemen? Shh! In Turkey that's a big question. Some people love it, some people hate it!", tr: "Menemende soğan mı? Şşş! Türkiye'de bu büyük bir mesele. Bazıları bayılır, bazıları nefret eder!" },
              { who: "emma", en: "Ha ha! Then no onions. We don't want any problems!", tr: "Ha ha! O zaman soğan yok. Hiç sorun istemeyiz!" },
              { who: "deniz", en: "Good idea. And a loaf of bread. You can't eat menemen without a lot of bread!", tr: "İyi fikir. Bir de bir somun ekmek. Menemen bol ekmeksiz yenmez!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsinde bu dersin <b>yiyecek</b> kelimelerinden biri saklı!",
            items: [
              { en: "Don't cry over spilt milk.", say: "dont kray ouvır spilt milk", tr: "Olan oldu, artık üzülmenin faydası yok.", ex: "You failed the test? Don't cry over spilt milk. Try again!", exTr: "Sınavı geçemedin mi? Olan oldu, üzülme. Tekrar dene!" },
              { en: "walk on eggshells", say: "wok on egşelz", tr: "diken üstünde olmak, birini kızdırmamak için çok dikkatli davranmak", ex: "My boss is angry today. We're all walking on eggshells.", exTr: "Patronum bugün kızgın. Hepimiz diken üstündeyiz." },
              { en: "the apple of my eye", say: "di epıl ıv may ay", tr: "gözümün nuru, en çok sevdiğim kişi", ex: "My granddaughter is the apple of my eye.", exTr: "Torunum gözümün nuru." },
              { en: "bread and butter", say: "bred end batır", tr: "ekmek kapısı, asıl geçim kaynağı", ex: "Teaching is my bread and butter.", exTr: "Öğretmenlik benim ekmek kapım." },
              { en: "full of beans", say: "ful ıv biinz", tr: "enerji dolu, cıvıl cıvıl", ex: "The children are full of beans this morning!", exTr: "Çocuklar bu sabah enerji dolu!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "Hangisi sayılamaz?", options: ["egg", "milk", "apple"], answer: "milk" },
              { q: "Hangisi doğru?", options: ["two breads", "two loaves of bread", "two bread"], answer: "two loaves of bread" },
              { q: "We need ___ butter.", options: ["some", "any", "many"], answer: "some" },
              { q: "Do you have ___ eggs?", options: ["some", "any", "much"], answer: "any" },
              { q: "Would you like ___ tea?", options: ["some", "any"], answer: "some" },
              { q: "There isn't ___ sugar.", options: ["many", "much", "a"], answer: "much" },
              { q: "How ___ tomatoes do we need?", options: ["much", "many"], answer: "many" },
              { q: "Hangisi en doğal?", options: ["I drink much coffee.", "I drink a lot of coffee.", "I drink many coffee."], answer: "I drink a lot of coffee." }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "Sayılabilir mi, sayılamaz mı?", q: "rice · onion · cheese · egg · sugar", a: "Sayılamaz: rice, cheese, sugar · Sayılabilir: onion, egg" },
              { task: "Boşluğu doldur (some / any)", q: "There's ___ milk in the fridge, but there isn't ___ butter.", a: "There's some milk in the fridge, but there isn't any butter." },
              { task: "Soru yap", q: "We have some apples.", a: "Do we have any apples?", why: "Soruda some → any." },
              { task: "Olumsuz yap", q: "I bought some bread.", a: "I didn't buy any bread." },
              { task: "Kibarca iste", q: "Biraz su alabilir miyim?", a: "Can I have some water, please?", why: "Rica ederken soru olsa da some." },
              { task: "How much mı, How many mi?", q: "___ cheese do we need? / ___ eggs are there?", a: "How much cheese do we need? / How many eggs are there?" },
              { task: "İngilizceye çevir", q: "Çok fazla yumurtamız yok.", a: "We don't have many eggs." },
              { task: "Hatayı düzelt", q: "Can I have a milk, please?", a: "Can I have some milk, please? / Can I have a glass of milk, please?", why: "milk sayılamaz: a almaz." },
              { task: "Hatayı düzelt", q: "How many sugar do you want?", a: "How much sugar do you want?", why: "sugar sayılamaz → much." },
              { task: "Deyimle söyle", q: "Olan oldu, üzülme!", a: "Don't cry over spilt milk!" }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım: Mutfağın",
            intro: "Öğretmenin soruyor, sen kendi mutfağını anlat. Sonra sen ona sor!",
            items: [
              { q: "What's in your fridge now?", tr: "Şu an buzdolabında neler var?", sample: "There's some milk, some cheese and a lot of tomatoes." },
              { q: "Is there any bread at home?", tr: "Evde ekmek var mı?", sample: "Yes, there's some. / No, there isn't any." },
              { q: "How much tea do you drink every day?", tr: "Her gün ne kadar çay içersin?", sample: "A lot! Maybe six or seven glasses." },
              { q: "How many eggs do you eat in a week?", tr: "Haftada kaç yumurta yersin?", sample: "About five or six." },
              { q: "Tell me how to make your favourite dish.", tr: "En sevdiğin yemeğin tarifini anlat.", sample: "For menemen, you need some eggs, some tomatoes and some peppers." },
              { q: "Onions in menemen: yes or no?", tr: "Menemende soğan: evet mi hayır mı?", sample: "Yes, of course! / No way!" }
            ]
          }
        ]
      },

      /* ---------------- 15. Ders: Past continuous ---------------- */
      {
        title: "Pastayı Kim Yedi? – Past Continuous",
        summary: "Grammar: was / were + -ing · At three o'clock I was sleeping. I was cooking when the phone rang.",
        intro: "Apartmanda büyük bir gizem var! 🕵️ Mr Brown cumartesi bir çikolatalı pasta yaptı ve onu mutfakta bıraktı. " +
          "Saat 3 ile 4 arasında pasta <strong>kayboldu</strong>! Polisiye romanlara bayılan Emma dedektif oluyor ve herkese aynı soruyu soruyor: " +
          "<b>“What were you doing at three o'clock?”</b> (Saat üçte ne yapıyordun?) İşte bu dersin konusu: <strong>past continuous</strong>.",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi bir <b>polisiye hikâye</b> için. Dedektif olmaya hazır mısın?",
            items: [
              { kind: "isim", en: "detective", say: "ditektiv", tr: "dedektif", ex: "Sherlock Holmes is a famous detective.", exTr: "Sherlock Holmes ünlü bir dedektiftir." },
              { kind: "isim", en: "thief", say: "tiif", tr: "hırsız", ex: "The police caught the thief.", exTr: "Polis hırsızı yakaladı." },
              { kind: "fiil", en: "steal – stole", say: "stiil – stoul", tr: "çalmak (hırsızlık)", ex: "Someone stole my bike!", exTr: "Biri bisikletimi çaldı!" },
              { kind: "isim", en: "clue", say: "kluu", tr: "ipucu", ex: "The detective found a clue.", exTr: "Dedektif bir ipucu buldu." },
              { kind: "sıfat", en: "missing", say: "mising", tr: "kayıp", ex: "My keys are missing.", exTr: "Anahtarlarım kayıp." },
              { kind: "isim", en: "noise", say: "noyz", tr: "ses, gürültü", ex: "Did you hear that noise?", exTr: "O sesi duydun mu?" },
              { kind: "fiil", en: "hear – heard", say: "hiır – hörd", tr: "duymak", ex: "I heard a noise in the kitchen.", exTr: "Mutfakta bir ses duydum." },
              { kind: "fiil", en: "happen", say: "hepın", tr: "olmak (olay)", ex: "What happened?", exTr: "Ne oldu?" },
              { kind: "fiil", en: "lie", say: "lay", tr: "yalan söylemek; yalan", ex: "Don't lie to me!", exTr: "Bana yalan söyleme!" },
              { kind: "zarf", en: "suddenly", say: "sadınli", tr: "aniden, birden", ex: "Suddenly, the lights went out.", exTr: "Birden ışıklar söndü." }
            ]
          },

          {
            type: "note",
            title: "Müjde: yeni bir şey yok!",
            text: "Past continuous'ın formülünü zaten biliyorsun: 3. dersteki <b>was / were</b> + A1'deki <b>-ing</b>. " +
              "<br>Türkçedeki <b>-yordum</b>'un tam karşılığı: <b>Saat üçte uyu<u>yordum</u>.</b> → <b>At three o'clock I <u>was sleeping</u>.</b> " +
              "<br>Yani geçmişteki bir anda <b>devam etmekte olan</b> bir şeyi anlatır."
          },

          {
            type: "table",
            title: "Formül: was / were + -ing",
            head: ["", "Örnek", "Anlamı"],
            rows: [
              ["I / he / she / it", "She <b>was reading</b>.", "Kitap okuyordu."],
              ["you / we / they", "They <b>were watching</b> TV.", "Televizyon izliyorlardı."],
              ["Olumsuz", "I <b>wasn't sleeping</b>. · We <b>weren't talking</b>.", "Uyumuyordum. · Konuşmuyorduk."],
              ["Soru", "<b>Were</b> you <b>cooking</b>?", "Yemek mi yapıyordun?"],
              ["Kısa cevap", "Yes, I <b>was</b>. / No, I <b>wasn't</b>.", "Evet. / Hayır."]
            ]
          },

          {
            type: "table",
            title: "Kullanım 1: Geçmişte belli bir anda",
            intro: "Bir dedektif gibi düşün: <b>Saat tam üçte neredeydin, ne yapıyordun?</b>",
            head: ["Soru", "Cevap", "Anlamı"],
            rows: [
              ["What <b>were</b> you <b>doing</b> at 3 pm?", "I <b>was sleeping</b>.", "Öğleden sonra üçte ne yapıyordun? – Uyuyordum."],
              ["What <b>was</b> Tom <b>doing</b> at 3 pm?", "He <b>was watching</b> football.", "Tom üçte ne yapıyordu? – Futbol izliyordu."],
              ["<b>Were</b> they <b>working</b> yesterday at ten?", "No, they <b>weren't</b>.", "Dün onda çalışıyorlar mıydı? – Hayır."]
            ]
          },

          {
            type: "table",
            title: "Kullanım 2: Bir şey olurken birden…",
            intro: "Uzun süren bir şey devam ederken <b>kısa</b> bir şey araya girer. Uzun olan → <b>past continuous</b>, kısa olan → <b>past simple</b>. " +
              "Uzun olanı bir <b>film şeridi</b> 🎞️, kısa olanı bir <b>şimşek</b> ⚡ gibi düşün.",
            head: ["🎞️ Uzun (devam ediyordu)", "⚡ Kısa (birden oldu)", "Anlamı"],
            wrap: true,
            rows: [
              ["I <b>was cooking</b>", "<b>when</b> the phone <b>rang</b>.", "Telefon çaldığında yemek yapıyordum."],
              ["We <b>were walking</b> in the park", "<b>when</b> it <b>started</b> to rain.", "Yağmur başladığında parkta yürüyorduk."],
              ["She <b>was sleeping</b>", "<b>when</b> she <b>heard</b> a noise.", "Bir ses duyduğunda uyuyordu."]
            ]
          },

          {
            type: "note",
            title: "<span lang=\"en\">when</span> ve <span lang=\"en\">while</span>",
            text: "<b>when</b> [wen] genelde <b>kısa</b> olayın (⚡) önüne gelir: <b>I was cooking <u>when</u> the phone rang.</b> " +
              "<br><b>while</b> [wayl] (-ken) ise <b>uzun</b> olayın (🎞️) önüne gelir: <b><u>While</u> I was cooking, the phone rang.</b> " +
              "<br>İki uzun olay aynı anda oluyorsa ikisi de past continuous: <b>While I was cooking, Emma was reading.</b> (Ben yemek yaparken Emma kitap okuyordu.) " +
              "<br>Virgül kuralı first conditional'daki gibi: <b>while / when</b> başta → virgül var."
          },

          {
            type: "note",
            title: "Tuzak!",
            text: "Kısa, bir anda biten olaylar <b>-ing</b> almaz: <s>when the phone was ringing</s> → <b>when the phone rang</b> ✓ " +
              "<br>6. dersteki <b>-ing'den hoşlanmayan fiiller</b> burada da -ing almaz: <s>I was knowing</s> ✗ → <b>I knew</b> ✓"
          },

          {
            type: "dialogue",
            title: "Diyalog: Dedektif Emma iş başında",
            left: "deniz",
            lines: [
              { who: "mrbrown", en: "My chocolate cake is missing! It was in the kitchen at two o'clock.", tr: "Çikolatalı pastam kayıp! Saat ikide mutfaktaydı." },
              { who: "emma", en: "Don't worry, Mr Brown. I'll find the thief. Marco, what were you doing at three o'clock?", tr: "Merak etmeyin, Brown Bey. Hırsızı bulacağım. Marco, saat üçte ne yapıyordun?" },
              { who: "marco", en: "Me? I was sleeping! I always sleep on Saturday afternoons.", tr: "Ben mi? Uyuyordum! Cumartesi öğleden sonraları hep uyurum." },
              { who: "emma", en: "Hmm. And why is there chocolate on your T-shirt?", tr: "Hmm. Peki tişörtünde neden çikolata var?" },
              { who: "marco", en: "Er… I was eating a chocolate bar in bed!", tr: "Şey… Yatakta çikolata yiyordum!" },
              { who: "emma", en: "Tom, where were you?", tr: "Tom, sen neredeydin?" },
              { who: "tom", en: "I was watching football in the living room. Suddenly, I heard a noise in the kitchen!", tr: "Salonda futbol izliyordum. Birden mutfaktan bir ses duydum!" },
              { who: "deniz", en: "Me too! I was talking to my mum on the phone when I heard it.", tr: "Ben de! Duyduğumda annemle telefonda konuşuyordum." },
              { who: "emma", en: "A noise… and look! A clue! There are dog hairs on the kitchen floor.", tr: "Bir ses… ve bakın! Bir ipucu! Mutfak zemininde köpek tüyleri var." },
              { who: "mrbrown", en: "Dog hairs? Oh no… Biscuit! Where are you?", tr: "Köpek tüyü mü? Eyvah… Bisküvi! Neredesin?" },
              { who: "deniz", en: "Look! He's under the table, and his face is all chocolate! We caught him red-handed!", tr: "Bakın! Masanın altında, suratı çikolata içinde! Onu suçüstü yakaladık!" },
              { who: "marco", en: "See? I wasn't lying!", tr: "Gördünüz mü? Yalan söylemiyordum!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsi <b>sırlar, yalanlar ve sürprizler</b> hakkında. Biri Türkçede neredeyse aynı!",
            items: [
              { en: "catch someone red-handed", say: "keç samwan red hendıd", tr: "birini suçüstü yakalamak", ex: "The police caught the thief red-handed.", exTr: "Polis hırsızı suçüstü yakaladı." },
              { en: "spill the beans", say: "spil dı biinz", tr: "baklayı ağzından çıkarmak, sırrı açık etmek", ex: "It's a surprise party. Don't spill the beans!", exTr: "Bu bir sürpriz parti. Baklayı ağzından çıkarma!" },
              { en: "out of the blue", say: "aut ıv dı bluu", tr: "durup dururken, hiç beklenmedik bir anda", ex: "I was cooking when, out of the blue, my old friend called.", exTr: "Yemek yapıyordum, durup dururken eski arkadaşım aradı." },
              { en: "a white lie", say: "ı wayt lay", tr: "masum yalan, kimseyi incitmemek için söylenen yalan", ex: "“I love your hat!” It was a white lie.", exTr: "“Şapkana bayıldım!” Masum bir yalandı." },
              { en: "in the nick of time", say: "in dı nik ıv taym", tr: "tam zamanında, son anda", ex: "We were running for the train and arrived in the nick of time.", exTr: "Trene koşuyorduk ve tam son anda yetiştik." }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "At eight o'clock I ___ dinner.", options: ["was having", "were having", "am having"], answer: "was having" },
              { q: "They ___ football at three.", options: ["was playing", "were playing", "played to"], answer: "were playing" },
              { q: "What ___ you doing yesterday at ten?", options: ["was", "were", "did"], answer: "were" },
              { q: "Were you sleeping? – No, I ___.", options: ["wasn't", "weren't", "didn't"], answer: "wasn't" },
              { q: "I was walking home when it ___ to rain.", options: ["started", "was starting", "starts"], answer: "started" },
              { q: "___ I was cooking, Emma was reading.", options: ["While", "When", "During"], answer: "While" },
              { q: "Saat üçte ne yapıyordun?", options: ["What did you do at three?", "What were you doing at three?", "What are you doing at three?"], answer: "What were you doing at three?" },
              { q: "“Baklayı ağzından çıkarma!”", options: ["Don't spill the beans!", "Out of the blue!", "In the nick of time!"], answer: "Don't spill the beans!" }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "<span lang=\"en\">Past continuous</span> ile yaz", q: "I / read / a book / at nine o'clock", a: "I was reading a book at nine o'clock." },
              { task: "<span lang=\"en\">Past continuous</span> ile yaz", q: "we / not / watch / TV", a: "We weren't watching TV." },
              { task: "Soru yap", q: "Tom was working at six.", a: "Was Tom working at six?" },
              { task: "Kısa cevap ver (✓)", q: "Were they playing in the garden?", a: "Yes, they were." },
              { task: "Birleştir (when)", q: "I was having a shower. / The doorbell rang.", a: "I was having a shower when the doorbell rang.", why: "Uzun olay 🎞️ past continuous, kısa olay ⚡ past simple." },
              { task: "Birleştir (<span lang=\"en\">while</span>)", q: "Deniz was cooking. / Emma was reading.", a: "While Deniz was cooking, Emma was reading." },
              { task: "İngilizceye çevir", q: "Telefon çaldığında uyuyordum.", a: "I was sleeping when the phone rang." },
              { task: "Hatayı düzelt", q: "I was walk in the park.", a: "I was walking in the park.", why: "was/were'den sonra fiil -ing alır." },
              { task: "Hatayı düzelt", q: "We was watching a film when the lights went out.", a: "We were watching a film when the lights went out.", why: "we ile were." },
              { task: "Deyimle söyle", q: "Polis hırsızı suçüstü yakaladı.", a: "The police caught the thief red-handed." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım: Dedektif sorgusu",
            intro: "Öğretmenin dedektif, sen şüphelisin! Sorulara past continuous ile cevap ver. Sonra rolleri değiştirin.",
            items: [
              { q: "What were you doing yesterday at 8 pm?", tr: "Dün akşam saat sekizde ne yapıyordun?", sample: "I was having dinner with my family." },
              { q: "What were you doing at this time last Sunday?", tr: "Geçen pazar bu saatte ne yapıyordun?", sample: "I was sleeping, I think!" },
              { q: "Who were you talking to on the phone last night?", tr: "Dün gece telefonda kiminle konuşuyordun?", sample: "I was talking to my sister." },
              { q: "Were you sleeping at midnight?", tr: "Gece yarısı uyuyor muydun?", sample: "No, I wasn't. I was watching a series." },
              { q: "What was happening in your street this morning?", tr: "Bu sabah sokağında neler oluyordu?", sample: "Children were walking to school and it was raining." },
              { q: "Tell me a story: “I was walking home when suddenly…”", tr: "Bir hikâye anlat: “Eve yürüyordum ki birden…”", sample: "I was walking home when suddenly I saw my old teacher!" }
            ]
          }
        ]
      },

      /* ---------------- 16. Ders: used to ---------------- */
      {
        title: "Eskiden… – Used To",
        summary: "Grammar: used to · I used to live in a village. I didn't use to like fish. Did you use to…?",
        intro: "Deniz'in babaannesi ve dedesi Londra'ya geldi! 👵👴 Akşam hep birlikte eski fotoğraflara bakıyorlar ve dede anlatmaya başlıyor: " +
          "<b>“When I was young, I used to live in a village…”</b> Türkçede bunu <strong>“eskiden …-rdım”</strong> diye söyleriz. " +
          "İngilizcede ise çok kolay bir kalıp var: <strong>used to</strong>. Kısa ve tatlı bir ders!",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>çocukluk ve geçmiş</b> hakkında. Eski fotoğraflara bakarken çok lazım olacak!",
            items: [
              { kind: "isim", en: "childhood", say: "çayldhud", tr: "çocukluk", ex: "I had a happy childhood.", exTr: "Mutlu bir çocukluğum oldu." },
              { kind: "fiil", en: "grow up – grew up", say: "grou ap – gruu ap", tr: "büyümek (yetişmek)", ex: "I grew up in Izmir.", exTr: "İzmir'de büyüdüm." },
              { kind: "isim", en: "toy", say: "toy", tr: "oyuncak", ex: "This was my favourite toy.", exTr: "Bu benim en sevdiğim oyuncaktı." },
              { kind: "isim", en: "doll", say: "dol", tr: "oyuncak bebek", ex: "She had a lot of dolls.", exTr: "Bir sürü oyuncak bebeği vardı." },
              { kind: "isim", en: "village", say: "vilic", tr: "köy", ex: "My grandparents live in a village.", exTr: "Büyükannemle büyükbabam bir köyde yaşıyor." },
              { kind: "sıfat", en: "naughty", say: "noti", tr: "yaramaz", ex: "He was a very naughty boy!", exTr: "Çok yaramaz bir çocuktu!" },
              { kind: "isim", en: "teenager", say: "tiineycır", tr: "ergen, genç (13–19 yaş)", ex: "When I was a teenager, I loved rock music.", exTr: "Ergenken rock müziğe bayılırdım." },
              { kind: "fiil", en: "hide – hid", say: "hayd – hid", tr: "saklanmak, saklamak", ex: "The children hid under the bed.", exTr: "Çocuklar yatağın altına saklandı." },
              { kind: "fiil", en: "change", say: "çeync", tr: "değişmek, değiştirmek", ex: "London has changed a lot.", exTr: "Londra çok değişti." },
              { kind: "fiil", en: "miss", say: "mis", tr: "özlemek; kaçırmak", ex: "I miss my childhood.", exTr: "Çocukluğumu özlüyorum." }
            ]
          },

          {
            type: "note",
            title: "Eskiden öyleydi, artık değil",
            text: "<b>used to</b> [yustu] geçmişteki <b>alışkanlıkları</b> ve <b>durumları</b> anlatır, ama bir şartla: <b>artık doğru değiller!</b> " +
              "<br><b>I used to live in a village.</b> → Eskiden köyde yaşardım (artık yaşamıyorum). " +
              "<br><b>She used to have long hair.</b> → Eskiden saçı uzundu (artık kısa)."
          },

          {
            type: "table",
            title: "Formül: used to + yalın fiil",
            intro: "Herkes için aynı! Şapka yok, ek yok. Arkasından fiilin yalın hâli gelir.",
            head: ["", "Örnek", "Anlamı"],
            rows: [
              ["Olumlu", "I <b>used to play</b> with dolls.", "Eskiden bebeklerle oynardım."],
              ["Olumlu", "Grandpa <b>used to work</b> on a farm.", "Dedem eskiden bir çiftlikte çalışırdı."],
              ["Olumsuz", "I <b>didn't use to like</b> fish.", "Eskiden balık sevmezdim."],
              ["Soru", "<b>Did</b> you <b>use to</b> be naughty?", "Eskiden yaramaz mıydın?"],
              ["Kısa cevap", "Yes, I <b>did</b>. / No, I <b>didn't</b>.", "Evet. / Hayır."]
            ]
          },

          {
            type: "note",
            title: "Şapka kuralı yine geldi!",
            text: "3. dersteki geçmiş şapkasını hatırla: <b>did</b> varsa şapka ona geçer, fiil yalın kalır. " +
              "<b>used</b> da burada şapkasını <b>did</b>'e verir ve <b>use</b> olur: " +
              "<br><s>I didn't used to</s> ✗ → <b>I didn't use to</b> ✓ · <s>Did you used to</s> ✗ → <b>Did you use to</b> ✓ " +
              "<br>Okunuşu hep aynı: [yustu]. Fark sadece yazıda!"
          },

          {
            type: "table",
            title: "Şimdi ve eskiden",
            intro: "<b>used to</b> çoğu zaman bugünle karşılaştırma yapmak için kullanılır. Bugün için <b>present simple</b>, eskisi için <b>used to</b>:",
            head: ["Eskiden (<span lang=\"en\">used to</span>)", "Şimdi (<span lang=\"en\">present simple</span>)"],
            wrap: true,
            rows: [
              ["I <b>used to</b> hate vegetables.", "Now I <b>love</b> them!"],
              ["People <b>used to</b> write letters.", "Now they <b>send</b> messages."],
              ["We <b>used to</b> play in the street.", "Now children <b>play</b> on their phones."],
              ["I <b>didn't use to</b> drink coffee.", "Now I <b>drink</b> three cups a day!"]
            ]
          },

          {
            type: "note",
            title: "Tuzak: bugün için used to yok!",
            text: "<b>used to</b> sadece <b>geçmiş</b> içindir. Bugünkü alışkanlıklar için <b>usually</b> + present simple kullan: " +
              "<br><s>I use to get up at seven.</s> ✗ → <b>I usually get up at seven.</b> ✓ " +
              "<br>Bir de: tek bir olay için <b>used to</b> değil, <b>past simple</b>: <s>I used to go to Paris in 2019.</s> ✗ → <b>I went to Paris in 2019.</b> ✓"
          },

          {
            type: "dialogue",
            title: "Diyalog: Eski fotoğraflar",
            left: "deniz",
            lines: [
              { who: "grandma", en: "Look, Deniz! This is you. You were three years old.", tr: "Bak, Deniz! Bu sensin. Üç yaşındaydın." },
              { who: "deniz", en: "Oh, my curly hair! I used to have so much hair!", tr: "Ay, kıvırcık saçlarım! Eskiden ne kadar çok saçım vardı!" },
              { who: "grandpa", en: "And you used to be very naughty. You used to hide my glasses every day!", tr: "Bir de çok yaramazdın. Her gün gözlüklerimi saklardın!" },
              { who: "deniz", en: "Ha ha! I don't remember that. Grandpa, where did you grow up?", tr: "Ha ha! Hiç hatırlamıyorum. Dede, sen nerede büyüdün?" },
              { who: "grandpa", en: "In a small village near Izmir. We didn't use to have a TV or a phone.", tr: "İzmir yakınlarında küçük bir köyde. Eskiden televizyonumuz da telefonumuz da yoktu." },
              { who: "deniz", en: "Really? What did you use to do in the evenings?", tr: "Gerçekten mi? Akşamları ne yapardınız?" },
              { who: "grandpa", en: "We used to play in the street, and my mother used to tell us stories.", tr: "Sokakta oynardık, annem de bize masallar anlatırdı." },
              { who: "grandma", en: "And he used to write me letters every week! Those were the days…", tr: "Bir de bana her hafta mektup yazardı! Ah, nerede o günler…" },
              { who: "deniz", en: "Aww! Things have changed a lot. Now people just send emojis!", tr: "Ayy! Her şey çok değişmiş. Şimdi insanlar sadece emoji gönderiyor!" },
              { who: "grandpa", en: "Ha! When I was young, a heart emoji was a real letter!", tr: "Ha! Benim gençliğimde kalp emojisi gerçek bir mektuptu!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsi <b>geçmiş ve anılar</b> hakkında. Biri diyalogda geçti!",
            items: [
              { en: "Those were the days!", say: "douz wör dı deyz", tr: "Nerede o günler! Ah, ne günlerdi!", ex: "No phones, no stress… those were the days!", exTr: "Telefon yok, stres yok… nerede o günler!" },
              { en: "back in the day", say: "bek in dı dey", tr: "eskiden, zamanında", ex: "Back in the day, a cinema ticket was very cheap.", exTr: "Eskiden sinema bileti çok ucuzdu." },
              { en: "a trip down memory lane", say: "ı trip daun memıri leyn", tr: "anılarda bir yolculuk, eski günleri anmak", ex: "Looking at old photos is a trip down memory lane.", exTr: "Eski fotoğraflara bakmak anılarda bir yolculuktur." },
              { en: "old habits die hard", say: "ould hebits day hard", tr: "huylu huyundan vazgeçmez, eski alışkanlıklar kolay bırakılmaz", ex: "He still gets up at five. Old habits die hard!", exTr: "Hâlâ beşte kalkıyor. Huylu huyundan vazgeçmez!" },
              { en: "in the old days", say: "in di ould deyz", tr: "eski günlerde, eskiden", ex: "In the old days, people used to write letters.", exTr: "Eski günlerde insanlar mektup yazardı." }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "I ___ play with dolls when I was a child.", options: ["used to", "use to", "was used to"], answer: "used to" },
              { q: "She used to ___ long hair.", options: ["have", "had", "having"], answer: "have" },
              { q: "We didn't ___ have a car.", options: ["use to", "used to", "using to"], answer: "use to" },
              { q: "___ you use to be shy?", options: ["Did", "Were", "Do"], answer: "Did" },
              { q: "Did he use to smoke? – Yes, he ___.", options: ["did", "used", "was"], answer: "did" },
              { q: "Bugünkü alışkanlık: I ___ get up at seven.", options: ["usually", "use to", "used to"], answer: "usually" },
              { q: "Tek olay: I ___ to Rome in 2020.", options: ["went", "used to go"], answer: "went" },
              { q: "“Nerede o günler!”", options: ["Those were the days!", "Old habits die hard!", "Back in the day!"], answer: "Those were the days!" }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "İngilizceye çevir", q: "Eskiden köyde yaşardım.", a: "I used to live in a village." },
              { task: "İngilizceye çevir", q: "Eskiden çay sevmezdim.", a: "I didn't use to like tea." },
              { task: "Soru yap", q: "You used to play football.", a: "Did you use to play football?" },
              { task: "Kısa cevap ver (✗)", q: "Did your dad use to be naughty?", a: "No, he didn't." },
              { task: "Eskiden / şimdi", q: "Tom / be / shy (eskiden) – now / be / very friendly", a: "Tom used to be shy, but now he's very friendly." },
              { task: "Hatayı düzelt", q: "I didn't used to eat fish.", a: "I didn't use to eat fish.", why: "did varsa used → use." },
              { task: "Hatayı düzelt", q: "I use to drink tea every morning.", a: "I usually drink tea every morning.", why: "Bugünkü alışkanlık → usually + present simple." },
              { task: "Hatayı düzelt", q: "She used to went to school by bus.", a: "She used to go to school by bus.", why: "used to'dan sonra fiil yalın." },
              { task: "Kendi cümleni kur", q: "Çocukken ne yapardın? (used to)", a: "Örnek: When I was a child, I used to play hide-and-seek with my friends." },
              { task: "Deyimle söyle", q: "Eskiden bilet çok ucuzdu.", a: "Back in the day, tickets were very cheap." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım: Çocukluğun",
            intro: "Öğretmenin soruyor, sen çocukluğunu anlat. Sonra sen ona sor ve ikinizi karşılaştırın!",
            items: [
              { q: "Where did you grow up?", tr: "Nerede büyüdün?", sample: "I grew up in Ankara." },
              { q: "What games did you use to play?", tr: "Hangi oyunları oynardın?", sample: "I used to play hide-and-seek in the street." },
              { q: "Did you use to be naughty?", tr: "Eskiden yaramaz mıydın?", sample: "Yes, I did! I used to hide my brother's toys." },
              { q: "What food didn't you use to like?", tr: "Eskiden hangi yemeği sevmezdin?", sample: "I didn't use to like spinach, but now I love it." },
              { q: "What did you use to do as a teenager?", tr: "Ergenken neler yapardın?", sample: "I used to listen to music all day." },
              { q: "How has your city changed?", tr: "Şehrin nasıl değişti?", sample: "There used to be a lot of trees. Now there are a lot of buildings." }
            ]
          }
        ]
      },

      /* ---------------- 17. Ders: Zamirler ve iyelikler ---------------- */
      {
        title: "Bu Kimin? – Zamirler ve İyelikler",
        summary: "Grammar: me, him, them · my, his, their · mine, yours, hers · Whose is it? It's Tom's.",
        intro: "Tom'un doğum günü partisi bitti ve ertesi sabah Deniz'le Emma'nın salonu kayıp eşya bürosuna dönmüş! 🧤⌚🎧 " +
          "Cüzdanlar, küpeler, şarj aletleri… <b>Whose is this? Is it yours? No, it isn't mine!</b> " +
          "Bu derste <strong>beni, bana, benim, benimki</strong> gibi kelimelerin İngilizcesini öğreneceksin. Türkçede bunlar ek, İngilizcede ayrı kelime!",
        blocks: [
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Hepsi <b>kişisel eşyalar</b>. Partiden sonra salonda kalanlar!",
            items: [
              { kind: "isim", en: "wallet", say: "wolıt", tr: "cüzdan (erkek)", ex: "I can't find my wallet!", exTr: "Cüzdanımı bulamıyorum!" },
              { kind: "isim", en: "purse", say: "pörs", tr: "cüzdan (kadın), bozuk para cüzdanı", ex: "Her purse is in her bag.", exTr: "Cüzdanı çantasında." },
              { kind: "isim", en: "watch", say: "woç", tr: "kol saati", ex: "What a nice watch!", exTr: "Ne güzel bir saat!" },
              { kind: "isim", en: "ring", say: "ring", tr: "yüzük", ex: "She's wearing a gold ring.", exTr: "Altın bir yüzük takıyor." },
              { kind: "isim", en: "earrings", say: "iıringz", tr: "küpeler", ex: "Are these your earrings?", exTr: "Bunlar senin küpelerin mi?" },
              { kind: "isim", en: "necklace", say: "neklıs", tr: "kolye", ex: "My grandma gave me this necklace.", exTr: "Bu kolyeyi bana büyükannem verdi." },
              { kind: "isim", en: "charger", say: "çarcır", tr: "şarj aleti", ex: "Can I borrow your charger?", exTr: "Şarj aletini ödünç alabilir miyim?" },
              { kind: "isim", en: "headphones", say: "hedfounz", tr: "kulaklık", ex: "I listen to music with my headphones.", exTr: "Kulaklığımla müzik dinlerim." },
              { kind: "isim", en: "gloves", say: "glavz", tr: "eldiven", ex: "It's cold. Wear your gloves!", exTr: "Hava soğuk. Eldivenlerini giy!" },
              { kind: "isim", en: "belt", say: "belt", tr: "kemer", ex: "This belt is too long.", exTr: "Bu kemer çok uzun." }
            ]
          },

          {
            type: "note",
            title: "Türkçede ek, İngilizcede kelime",
            text: "Türkçede <b>ben</b> kelimesine ek getirerek her şeyi söyleriz: ben<b>i</b>, ban<b>a</b>, ben<b>im</b>, ben<b>imki</b>. " +
              "<br>İngilizcede bunlar dört ayrı kelimedir: <b>I</b> (ben) · <b>me</b> (beni, bana) · <b>my</b> (benim + isim) · <b>mine</b> (benimki). " +
              "<br>Aşağıdaki tablo bu dersin haritası. Bir kere anlarsan, gerisi çok kolay!"
          },

          {
            type: "table",
            title: "Büyük tablo",
            head: ["Özne", "Nesne", "İyelik + isim", "Tek başına"],
            wrap: true,
            rows: [
              ["I · ben", "<b>me</b> · beni, bana", "<b>my</b> bag", "<b>mine</b> · benimki"],
              ["you · sen", "<b>you</b> · seni, sana", "<b>your</b> bag", "<b>yours</b> · seninki"],
              ["he · o (erkek)", "<b>him</b> · onu, ona", "<b>his</b> bag", "<b>his</b> · onunki"],
              ["she · o (kadın)", "<b>her</b> · onu, ona", "<b>her</b> bag", "<b>hers</b> · onunki"],
              ["it · o (eşya)", "<b>it</b>", "<b>its</b> tail", "—"],
              ["we · biz", "<b>us</b> · bizi, bize", "<b>our</b> bag", "<b>ours</b> · bizimki"],
              ["they · onlar", "<b>them</b> · onları", "<b>their</b> bag", "<b>theirs</b> · onlarınki"]
            ]
          },

          {
            type: "table",
            title: "Nesne zamirleri: me, him, them…",
            intro: "Fiilden ve <b>with, for, to</b> gibi kelimelerden sonra gelir. Türkçedeki <b>beni, bana, benimle, benim için</b>'in hepsi tek kelime: <b>me</b>!",
            head: ["Örnek", "Anlamı"],
            rows: [
              ["Call <b>me</b> tomorrow.", "Yarın <b>beni</b> ara."],
              ["Can you help <b>us</b>?", "<b>Bize</b> yardım edebilir misin?"],
              ["I love <b>her</b>.", "<b>Onu</b> seviyorum."],
              ["Come with <b>them</b>.", "<b>Onlarla</b> gel."],
              ["This present is for <b>him</b>.", "Bu hediye <b>onun için</b>."]
            ]
          },

          {
            type: "table",
            title: "my mı, mine mı?",
            intro: "<b>my, your, her…</b> yalnız kalamaz; arkasından hep bir <b>isim</b> gelir. <b>mine, yours, hers…</b> ise <b>tek başına</b> durur, ismi tekrar etmemek için kullanılır.",
            head: ["İsimle", "Tek başına", "Anlamı"],
            rows: [
              ["It's <b>my</b> wallet.", "It's <b>mine</b>.", "Benim cüzdanım. / Benimki."],
              ["Is this <b>your</b> watch?", "Is it <b>yours</b>?", "Bu senin saatin mi? / Seninki mi?"],
              ["They're <b>her</b> earrings.", "They're <b>hers</b>.", "Onun küpeleri. / Onunki."],
              ["It's <b>our</b> flat.", "It's <b>ours</b>.", "Bizim dairemiz. / Bizimki."]
            ]
          },

          {
            type: "note",
            title: "Türklerin en sık hatası: <span lang=\"en\">his</span> mi, <span lang=\"en\">her</span> mi?",
            text: "Türkçede <b>“onun”</b> tek kelimedir; kadın mı erkek mi, fark etmez. İngilizcede ise <b>sahibine</b> bakılır: " +
              "<br>Tom'un çantası → <b>his</b> bag · Emma'nın çantası → <b>her</b> bag. " +
              "<br>Eşyanın kendisine değil, <b>sahibine</b> bak! <s>Emma and his brother</s> ✗ → <b>Emma and her brother</b> ✓"
          },

          {
            type: "table",
            title: "Whose? ve 's",
            intro: "<b>Whose</b> [huuz] = <b>kimin</b>. İsimlerle sahiplik için <b>'s</b> eklenir: Tom<b>'s</b> = Tom'un.",
            head: ["Soru", "Cevap", "Anlamı"],
            rows: [
              ["<b>Whose</b> wallet is this?", "It's <b>Marco's</b>.", "Bu kimin cüzdanı? – Marco'nun."],
              ["<b>Whose</b> are these gloves?", "They're <b>Emma's</b>.", "Bu eldivenler kimin? – Emma'nın."],
              ["<b>Whose</b> is this charger?", "It's <b>my brother's</b>.", "Bu şarj aleti kimin? – Kardeşimin."],
              ["Where's your <b>parents'</b> house?", "In Izmir.", "Annenle babanın evi nerede? – İzmir'de."]
            ]
          },

          {
            type: "note",
            title: "Küçük ama önemli: <span lang=\"en\">its ≠ it's</span>",
            text: "<b>its</b> = onun (eşya, hayvan için): <b>The dog is eating its food.</b> (Köpek mamasını yiyor.) " +
              "<br><b>it's</b> = it is: <b>It's my dog.</b> (O benim köpeğim.) " +
              "<br>Kesme işareti (') varsa “is” saklıdır. Okunuşları aynı [its], sadece yazıda dikkat!"
          },

          {
            type: "dialogue",
            title: "Diyalog: Partiden sonraki sabah",
            left: "deniz",
            lines: [
              { who: "emma", en: "What a party! But look at the living room… Whose is this wallet?", tr: "Ne partiydi ama! Ama salona bak… Bu cüzdan kimin?" },
              { who: "deniz", en: "It's Marco's. He always forgets his things.", tr: "Marco'nun. Hep eşyalarını unutur." },
              { who: "emma", en: "Ha ha! And these earrings? Are they yours?", tr: "Ha ha! Peki bu küpeler? Senin mi?" },
              { who: "deniz", en: "No, they aren't mine. I think they're Sam's sister's. I'll send her a message.", tr: "Hayır, benim değil. Sanırım Sam'in kız kardeşinin. Ona bir mesaj atarım." },
              { who: "emma", en: "And there are two chargers here. This one's mine. Whose is the white one?", tr: "Burada iki şarj aleti var. Bu benimki. Beyaz olan kimin?" },
              { who: "tom", en: "Morning, girls! Sorry, it's mine. I left it here last night.", tr: "Günaydın, kızlar! Pardon, o benim. Dün gece burada bıraktım." },
              { who: "deniz", en: "Morning, Tom! Come in. Make yourself at home. Coffee?", tr: "Günaydın, Tom! Gel içeri. Kendi evin gibi rahat ol. Kahve?" },
              { who: "tom", en: "Yes, please! Thank you for the party. It was the best birthday ever. I love you both!", tr: "Evet, lütfen! Parti için teşekkürler. Gelmiş geçmiş en güzel doğum günüydü. İkinizi de çok seviyorum!" },
              { who: "emma", en: "We love you too. Here, there's some cake left. Help yourself!", tr: "Biz de seni seviyoruz. Al, biraz pasta kaldı. Buyur, kendin al!" },
              { who: "tom", en: "Mmm. By the way, whose idea was the party?", tr: "Hmm. Bu arada, parti kimin fikriydi?" },
              { who: "deniz", en: "Ours! But Marco almost told you. My lips are sealed… his aren't!", tr: "Bizim! Ama Marco az kalsın söylüyordu. Benim ağzım sıkıdır… onunki değil!" }
            ]
          },

          {
            type: "idioms",
            title: "Bu dersin 5 deyimi",
            intro: "Hepsinde bu dersin zamirlerinden biri saklı. Üçünü diyalogda gördün!",
            items: [
              { en: "Make yourself at home.", say: "meyk yorself et houm", tr: "Kendi evin gibi rahat ol.", ex: "Come in! Make yourself at home.", exTr: "Gel içeri! Kendi evin gibi rahat ol." },
              { en: "Help yourself!", say: "help yorself", tr: "Buyur, kendin al! (yiyecek ikram ederken)", ex: "There's cake on the table. Help yourself!", exTr: "Masada pasta var. Buyur, kendin al!" },
              { en: "My lips are sealed.", say: "may lips ar siild", tr: "Ağzım sıkıdır, kimseye söylemem.", ex: "Don't worry, I won't tell anyone. My lips are sealed.", exTr: "Merak etme, kimseye söylemem. Ağzım sıkıdır." },
              { en: "Mind your own business!", say: "maynd yor oun biznıs", tr: "Sen kendi işine bak!", ex: "Who were you talking to? – Mind your own business!", exTr: "Kiminle konuşuyordun? – Sen kendi işine bak!" },
              { en: "It's all yours!", say: "its ol yorz", tr: "Buyur, senindir! Hepsi senin!", ex: "Do you need the bathroom? It's all yours!", exTr: "Banyoya mı ihtiyacın var? Buyur, senindir!" }
            ]
          },

          {
            type: "mcq",
            title: "Alıştırma: Doğru seçeneği bul",
            items: [
              { q: "Can you help ___? (ben)", options: ["I", "me", "my"], answer: "me" },
              { q: "I'm going to the cinema with ___. (onlar)", options: ["they", "them", "their"], answer: "them" },
              { q: "Emma is looking for ___ gloves.", options: ["his", "her", "hers"], answer: "her" },
              { q: "Tom can't find ___ wallet.", options: ["his", "her", "him"], answer: "his" },
              { q: "Is this your charger? – Yes, it's ___.", options: ["my", "mine", "me"], answer: "mine" },
              { q: "___ is this watch? – It's Marco's.", options: ["Who", "Whose", "Who's"], answer: "Whose" },
              { q: "The cat is eating ___ food.", options: ["its", "it's", "it"], answer: "its" },
              { q: "“Kendi evin gibi rahat ol.”", options: ["Make yourself at home.", "Mind your own business!", "My lips are sealed."], answer: "Make yourself at home." }
            ]
          },

          {
            type: "qa",
            title: "Sorular ve cevapları",
            intro: "Önce kendin cevap ver, sonra <b>Cevabı göster</b>'e bas ve kontrol et.",
            items: [
              { task: "Boşluğu doldur", q: "I love my grandma. I visit ___ every Sunday.", a: "I visit her every Sunday." },
              { task: "Boşluğu doldur", q: "Tom and Marco are my friends. I play football with ___.", a: "I play football with them." },
              { task: "Tek kelimeyle söyle", q: "It's my wallet. → It's ___.", a: "It's mine." },
              { task: "Tek kelimeyle söyle", q: "These are their tickets. → They're ___.", a: "They're theirs." },
              { task: "Soru yap (Whose)", q: "It's Emma's necklace.", a: "Whose necklace is it? / Whose is this necklace?" },
              { task: "İngilizceye çevir", q: "Bu kulaklık senin mi? – Hayır, benim değil.", a: "Are these headphones yours? – No, they aren't mine." },
              { task: "İngilizceye çevir", q: "Deniz'in ailesi İzmir'de yaşıyor.", a: "Deniz's family lives in Izmir." },
              { task: "Hatayı düzelt", q: "Emma lost his ring.", a: "Emma lost her ring.", why: "Emma kadın → her. Sahibine bak!" },
              { task: "Hatayı düzelt", q: "This is mine bag.", a: "This is my bag. / This bag is mine.", why: "İsimden önce my; tek başına mine." },
              { task: "Deyimle söyle", q: "Merak etme, ağzım sıkıdır.", a: "Don't worry. My lips are sealed." }
            ]
          },

          {
            type: "speak",
            title: "Konuşalım: Bu kimin?",
            intro: "Masaya birkaç eşya koyun (telefon, kalem, anahtar…) ve sırayla sorun: <b>Whose is this?</b> Sonra sorulara geçin.",
            items: [
              { q: "Whose is this pen?", tr: "Bu kalem kimin?", sample: "It's mine! / It's yours. / It's my teacher's." },
              { q: "Is your bag bigger than mine?", tr: "Senin çantan benimkinden büyük mü?", sample: "No, it isn't. Yours is bigger!" },
              { q: "Who do you call every day?", tr: "Her gün kimi ararsın?", sample: "I call my mum. I call her every evening." },
              { q: "Tell me about your best friend. What's his/her name?", tr: "En iyi arkadaşını anlat. Adı ne?", sample: "Her name is Selin. I meet her every weekend." },
              { q: "Whose phone is the newest in your family?", tr: "Ailende en yeni telefon kiminki?", sample: "My brother's! His phone is very new." },
              { q: "Do you lend your things to your friends?", tr: "Eşyalarını arkadaşlarına ödünç verir misin?", sample: "Yes, I lend them my books, but not my headphones!" }
            ]
          }
        ]
      }

    ]
  };
})();
