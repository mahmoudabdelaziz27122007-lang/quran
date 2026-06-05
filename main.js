/* ══════════════════════════════
   DATA
══════════════════════════════ */
const HADITHS = [
  { text: "«مَنْ قَالَ سُبْحَانَ اللهِ وَبِحَمْدِهِ فِي يَوْمٍ مِائَةَ مَرَّةٍ، حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ البَحْرِ»", source: "رواه البخاري ومسلم" },
  { text: "«إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»", source: "متفق عليه" },
  { text: "«الطَّهُورُ شَطْرُ الإِيمَانِ وَالحَمْدُ لِلَّهِ تَمْلأُ الْمِيزَانَ»", source: "رواه مسلم" },
  { text: "«خَيْرُكُمْ مَنْ تَعَلَّمَ القُرآنَ وَعَلَّمَهُ»", source: "رواه البخاري" },
  { text: "«الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا»", source: "متفق عليه" },
  { text: "«مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللهُ لَهُ طَرِيقًا إِلَى الجَنَّةِ»", source: "رواه مسلم" },
  { text: "«أَفْضَلُ الصِّيَامِ بَعْدَ رَمَضَانَ شَهْرُ اللهِ الْمُحَرَّمُ»", source: "رواه مسلم" }
];

const AZKAR_DATA = {
  morning: [
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", repeat: 1 },
    { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ", repeat: 1 },
    { text: "سُبْحَانَ اللهِ وَبِحَمْدِهِ", repeat: 100 },
    { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", repeat: 10 },
    { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ — سَيِّدُ الاسْتِغْفَار", repeat: 1 },
    { text: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ — آيَةُ الكُرسِي ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...﴾", repeat: 1 }
  ],
  evening: [
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ", repeat: 1 },
    { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ", repeat: 1 },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", repeat: 3 },
    { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", repeat: 3 },
    { text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ", repeat: 4 }
  ],
  sleep: [
    { text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", repeat: 1 },
    { text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ", repeat: 3 },
    { text: "سُبْحَانَ اللهِ ✦ الْحَمْدُ لِلَّهِ ✦ اللهُ أَكْبَرُ", repeat: 33 },
    { text: "اللَّهُمَّ أَسْلَمْتُ وَجْهِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ", repeat: 1 },
    { text: "﴿ قُلْ هُوَ اللَّهُ أَحَدٌ ﴾ + ﴿ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴾ + ﴿ قُلْ أَعُوذُ بِرَبِّ النَّاسِ ﴾", repeat: 3 }
  ],
  duaa: [
    { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ", repeat: 3 },
    { text: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", repeat: 3 },
    { text: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ", repeat: 10 },
    { text: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ — دُعَاءُ يُونُسَ عَلَيْهِ السَّلَام", repeat: 3 },
    { text: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ، نِعْمَ الْمَوْلَى وَنِعْمَ النَّصِيرُ", repeat: 7 }
  ]
};

const PRAYER_ICONS = { الفجر: "🌄", الشروق: "☀️", الظهر: "🌞", العصر: "🌤", المغرب: "🌅", العشاء: "🌙" };

const FAQ_DATA = [
  { q: "ما حكم قراءة القرآن من الهاتف بدون وضوء؟", a: "ذهب جمهور العلماء المعاصرين إلى جواز مسّ الهاتف المحمول والقراءة منه بدون وضوء، لأن الهاتف ليس مصحفاً، والتحريم ورد خاصاً بالمصحف." },
  { q: "هل يجوز الجمع بين الصلاتين في السفر؟", a: "نعم، يجوز الجمع بين الظهر والعصر، وبين المغرب والعشاء في السفر الذي تُقصر فيه الصلاة، وهو ما يبلغ 80 كيلومتراً تقريباً عند جمهور العلماء." },
  { q: "ما أفضل وقت لقراءة أذكار الصباح والمساء؟", a: "أذكار الصباح تُقرأ بعد صلاة الفجر حتى شروق الشمس، وأذكار المساء تُقرأ بعد صلاة العصر حتى غروب الشمس. وقيل: يمتد وقت الصباح حتى الضحى." },
  { q: "هل يجوز الإفطار في رمضان بسبب المرض؟", a: "نعم، يجوز الإفطار للمريض الذي يشق عليه الصيام أو يخشى منه تفاقم مرضه، وعليه القضاء إذا شُفي، أما المريض الذي لا يرجى شفاؤه فيُطعم عن كل يوم مسكيناً." },
  { q: "ما حكم صلاة الجماعة في المسجد؟", a: "صلاة الجماعة في المسجد واجبة على الرجال عند جمهور الحنابلة والظاهرية، وسنة مؤكدة عند الشافعية والمالكية. وفضلها يزيد على صلاة الفرد بسبع وعشرين درجة." },
  { q: "ما أفضل الأعمال في العشر الأوائل من ذي الحجة؟", a: "قال النبي ﷺ: «ما من أيام العمل الصالح فيها أحب إلى الله من هذه الأيام» يعني العشر من ذي الحجة. ومن أفضل الأعمال: الذكر والتهليل والتكبير والتحميد، والصيام، والصدقة." }
];

/* ══════════════════════════════
   STATE
══════════════════════════════ */
let currentAzkar = 'morning';
let azkarCounts = {};
let prayerTimes = {};
let currentSurahNum = 1;
let clockInterval = null;
let isDark = localStorage.getItem('dark') === 'true';

/* ══════════════════════════════
   QURAN DATA (114 Súrahs)
══════════════════════════════ */
const SURAH_NAMES = [
  "الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس",
  "هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه",
  "الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم",
  "لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر",
  "فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق",
  "الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة",
  "الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج",
  "نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس",
  "التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد",
  "الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات",
  "القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر",
  "المسد","الإخلاص","الفلق","الناس"
];

const SURAH_AYAT = [
  7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,
  112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,
  54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,
  14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,
  29,23,36,25,17,11,19,26,30,20,17,16,11,8,8,5,5,3,8,11,
  11,8,3,9,5,4,7,3,6,3,5,4,5,6
];

const SURAH_TYPES = [
  "م","م","م","م","م","ك","ك","م","م","ك","ك","ك","م","ك","ك","ك","ك","ك","ك","ك",
  "ك","م","ك","م","ك","ك","ك","ك","ك","ك","ك","ك","م","ك","ك","ك","ك","ك","ك","ك",
  "ك","ك","ك","ك","ك","ك","م","م","م","ك","ك","ك","ك","ك","م","ك","م","م","م","م",
  "م","م","م","م","م","م","ك","ك","ك","ك","ك","ك","ك","ك","ك","م","ك","ك","ك","ك",
  "ك","ك","ك","ك","ك","ك","ك","ك","ك","ك","ك","ك","ك","ك","ك","ك","ك","م","م","ك",
  "ك","ك","ك","ك","ك","ك","م","ك","ك","م","ك","ك","ك","ك"
];

let allSurahs = SURAH_NAMES.map((name, i) => ({
  n: i + 1,
  name,
  ayat: SURAH_AYAT[i],
  type: SURAH_TYPES[i] === 'م' ? 'مدنية' : 'مكية'
}));

/* ══════════════════════════════
   INIT
══════════════════════════════ */
(function init() {
  // Daily hadith
  const dayIdx = new Date().getDay() % HADITHS.length;
  document.getElementById('hadith-text').textContent = HADITHS[dayIdx].text;
  document.getElementById('hadith-source').textContent = HADITHS[dayIdx].source;

  // Dark mode from storage
  if (isDark) applyDark();

  // Render surahs list
  renderSurahs();

  // Render azkar
  renderAzkarList('morning');

  // Render FAQ
  renderFAQ();

  // Clock
  updateClock();
  clockInterval = setInterval(updateClock, 1000);
})();

/* ══════════════════════════════
   NAVIGATION
══════════════════════════════ */
function showPage(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  document.querySelectorAll('.nav-links button').forEach(b => b.classList.remove('active'));
  if (btn) {
    btn.classList.add('active');
  } else {
    const map = { home: 0, quran: 1, azkar: 2, prayer: 3, faq: 4 };
    const btns = document.querySelectorAll('.nav-links button');
    if (map[id] !== undefined && btns[map[id]]) btns[map[id]].classList.add('active');
  }
  if (id === 'prayer') {
    loadPrayerTimes();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ══════════════════════════════
   DARK MODE
══════════════════════════════ */
function toggleDark() {
  isDark = !isDark;
  localStorage.setItem('dark', isDark);
  isDark ? applyDark() : removeDark();
}
function applyDark() {
  document.body.classList.add('dark');
  document.getElementById('dark-btn').textContent = '☀️ نهاري';
}
function removeDark() {
  document.body.classList.remove('dark');
  document.getElementById('dark-btn').textContent = '🌙 ليلي';
}

/* ══════════════════════════════
   QURAN — BUILD SURAH LIST
══════════════════════════════ */
function renderSurahs(list) {
  list = list || allSurahs;
  document.getElementById('surahs-grid').innerHTML = list.map(s => `
    <button class="surah-btn" onclick="openSurah(${s.n}, '${s.name}')">
      <div class="s-top">
        <span class="s-num">${s.n}</span>
        <span class="s-name">${s.name}</span>
      </div>
      <div class="s-meta">${s.ayat} آية • ${s.type}</div>
    </button>
  `).join('');
}

function filterSurahs(q) {
  const filtered = allSurahs.filter(s => s.name.includes(q) || String(s.n).includes(q));
  renderSurahs(filtered);
}

function openSurah(n, name) {
  currentSurahNum = n;
  document.getElementById('viewer-title').textContent = 'سورة ' + name;
  document.getElementById('surahs-grid').style.display = 'none';
  document.querySelector('.search-wrap').style.display = 'none';
  document.getElementById('surah-viewer').classList.add('open');
  loadAyahs(n);
  updateAudio();
}

function closeSurahViewer() {
  document.getElementById('surah-viewer').classList.remove('open');
  document.getElementById('surahs-grid').style.display = 'grid';
  document.querySelector('.search-wrap').style.display = 'block';
}

async function loadAyahs(surahNum) {
  const box = document.getElementById('ayah-box');
  box.innerHTML = '<div class="loading-msg"><div class="spinner"></div>جاري تحميل الآيات من الشبكة...</div>';
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}`);
    const data = await res.json();
    if (data.code === 200) {
      const ayahs = data.data.ayahs;
      box.innerHTML = ayahs.map(a => `
        <div class="ayah-row">
          <span class="ayah-num">${a.numberInSurah}</span>${a.text}
        </div>
      `).join('');
    } else {
      box.innerHTML = '<div class="loading-msg">⚠️ تعذر تحميل الآيات. تحقق من اتصالك بالإنترنت.</div>';
    }
  } catch (e) {
    box.innerHTML = '<div class="loading-msg">⚠️ خطأ في الاتصال بـ API القرآن. تحقق من اتصالك.</div>';
  }
}

function updateAudio() {
  const reader = document.getElementById('reader-select').value;
  const audioUrl = `https://cdn.islamic.network/quran/audio-surah/128/${reader}/${currentSurahNum}.mp3`;
  const audio = document.getElementById('quran-audio');
  audio.src = audioUrl;
}

/* ══════════════════════════════
   AZKAR
══════════════════════════════ */
function switchAzkar(type, btn) {
  currentAzkar = type;
  document.querySelectorAll('.azkar-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderAzkarList(type);
}

function renderAzkarList(type) {
  const list = AZKAR_DATA[type];
  document.getElementById('azkar-list').innerHTML = list.map((z, i) => {
    const key = type + '_' + i;
    if (azkarCounts[key] === undefined) azkarCounts[key] = z.repeat;
    const remaining = azkarCounts[key];
    const done = remaining <= 0;
    const progress = done ? 100 : Math.round(((z.repeat - remaining) / z.repeat) * 100);
    return `
      <div class="zikr-card ${done ? 'done' : ''}" id="zcard-${key}">
        <div class="zikr-text">${z.text}</div>
        <div class="zikr-footer">
          <button class="zikr-count-btn ${done ? 'done-state' : ''}" id="zbtn-${key}" onclick="countZikr('${key}', ${z.repeat}, '${type}', ${i})">
            ${done ? '✓ تم الذكر' : `📿 ${remaining} / ${z.repeat}`}
          </button>
          <span class="zikr-meta">${z.repeat === 1 ? 'مرة واحدة' : z.repeat + ' مرات'}</span>
          ${done ? `<button class="zikr-reset" onclick="resetZikr('${key}', ${z.repeat}, '${type}', ${i})">↺ إعادة</button>` : ''}
        </div>
        <div class="progress-bar-wrap">
          <div class="progress-bar" id="zprog-${key}" style="width:${progress}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

function countZikr(key, total, type, idx) {
  if (azkarCounts[key] <= 0) return;
  azkarCounts[key]--;
  const remaining = azkarCounts[key];
  const done = remaining <= 0;
  const progress = done ? 100 : Math.round(((total - remaining) / total) * 100);
  const card = document.getElementById('zcard-' + key);
  const btn = document.getElementById('zbtn-' + key);
  const prog = document.getElementById('zprog-' + key);
  if (prog) prog.style.width = progress + '%';
  if (done) {
    card.classList.add('done');
    btn.classList.add('done-state');
    btn.textContent = '✓ تم الذكر';
    const footer = card.querySelector('.zikr-footer');
    if (!footer.querySelector('.zikr-reset')) {
      const resetBtn = document.createElement('button');
      resetBtn.className = 'zikr-reset';
      resetBtn.textContent = '↺ إعادة';
      resetBtn.onclick = () => resetZikr(key, total, type, idx);
      footer.appendChild(resetBtn);
    }
  } else {
    btn.textContent = `📿 ${remaining} / ${total}`;
  }
}

function resetZikr(key, total, type, idx) {
  azkarCounts[key] = total;
  renderAzkarList(type);
}

/* ══════════════════════════════
   PRAYER TIMES (aladhan.com API)
══════════════════════════════ */
async function loadPrayerTimes() {
  const grid = document.getElementById('prayers-grid');
  grid.innerHTML = '<div class="loading-msg" style="grid-column:1/-1"><div class="spinner"></div>جاري تحميل مواقيت الصلاة...</div>';

  const val = document.getElementById('city-select').value;
  const [city, country] = val.split('|');

  try {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2,'0');
    const mm = String(today.getMonth() + 1).padStart(2,'0');
    const yyyy = today.getFullYear();
    const url = `https://api.aladhan.com/v1/timingsByCity/${dd}-${mm}-${yyyy}?city=${encodeURIComponent(city)}&country=${country}&method=5`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.code === 200) {
      const t = data.data.timings;
      prayerTimes = {
        "الفجر":  t.Fajr,
        "الشروق": t.Sunrise,
        "الظهر":  t.Dhuhr,
        "العصر":  t.Asr,
        "المغرب": t.Maghrib,
        "العشاء": t.Isha
      };
      renderPrayerCards();
    } else {
      grid.innerHTML = '<div class="loading-msg">⚠️ تعذر تحميل المواقيت.</div>';
    }
  } catch(e) {
    // Fallback approximate times
    prayerTimes = { "الفجر":"04:15","الشروق":"05:45","الظهر":"12:00","العصر":"15:30","المغرب":"18:15","العشاء":"19:45" };
    renderPrayerCards();
  }
}

function renderPrayerCards() {
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  let currentPrayer = "الفجر";
  let nextPrayer = "الشروق";
  const names = Object.keys(prayerTimes);

  names.forEach((name, i) => {
    const [h, m] = prayerTimes[name].split(':').map(Number);
    const pMin = h * 60 + m;
    if (nowMin >= pMin) {
      currentPrayer = name;
      nextPrayer = names[(i + 1) % names.length];
    }
  });

  document.getElementById('next-prayer-name').textContent = nextPrayer;

  document.getElementById('prayers-grid').innerHTML = names.map(name => `
    <div class="prayer-card ${name === currentPrayer ? 'current' : ''}">
      <div class="pc-icon">${PRAYER_ICONS[name] || '🕌'}</div>
      <div class="pc-name">${name}</div>
      <div class="pc-time">${prayerTimes[name]}</div>
      <div class="pc-label">${name === currentPrayer ? '← الوقت الحالي' : ''}</div>
    </div>
  `).join('');
}

function getQibla() {
  if (!navigator.geolocation) {
    document.getElementById('qibla-text').textContent = 'المتصفح لا يدعم تحديد الموقع.';
    return;
  }
  document.getElementById('qibla-text').textContent = 'جاري تحديد موقعك...';
  navigator.geolocation.getCurrentPosition(pos => {
    const lat = pos.coords.latitude;
    const lng = pos.coords.longitude;
    // Qibla direction calculation (Mecca: 21.4225, 39.8262)
    const mLat = 21.4225 * Math.PI / 180;
    const mLng = 39.8262 * Math.PI / 180;
    const uLat = lat * Math.PI / 180;
    const uLng = lng * Math.PI / 180;
    const dLng = mLng - uLng;
    const y = Math.sin(dLng) * Math.cos(mLat);
    const x = Math.cos(uLat) * Math.sin(mLat) - Math.sin(uLat) * Math.cos(mLat) * Math.cos(dLng);
    let bearing = Math.atan2(y, x) * 180 / Math.PI;
    bearing = (bearing + 360) % 360;
    document.getElementById('qibla-needle').style.transform = `rotate(${bearing - 180}deg)`;
    document.getElementById('qibla-text').textContent = `اتجاه القبلة: ${Math.round(bearing)}° من الشمال`;
  }, () => {
    document.getElementById('qibla-text').textContent = 'تعذر تحديد موقعك. يرجى السماح بالوصول.';
  });
}

/* ══════════════════════════════
   CLOCK & COUNTDOWN
══════════════════════════════ */
function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateStr = now.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const el = document.getElementById('live-clock');
  const del = document.getElementById('live-date');
  if (el) el.textContent = timeStr;
  if (del) del.textContent = dateStr;

  // Countdown
  const cdEl = document.getElementById('prayer-countdown');
  if (!cdEl || !Object.keys(prayerTimes).length) return;
  const npName = document.getElementById('next-prayer-name').textContent;
  if (!prayerTimes[npName]) return;
  const [h, m] = prayerTimes[npName].split(':').map(Number);
  const nextDate = new Date(now);
  nextDate.setHours(h, m, 0, 0);
  if (nextDate <= now) nextDate.setDate(nextDate.getDate() + 1);
  const diff = Math.floor((nextDate - now) / 1000);
  const hh = String(Math.floor(diff / 3600)).padStart(2, '0');
  const mm2 = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
  const ss = String(diff % 60).padStart(2, '0');
  cdEl.textContent = `${hh}:${mm2}:${ss}`;
}

/* ══════════════════════════════
   FAQ
══════════════════════════════ */
function renderFAQ() {
  document.getElementById('faq-list').innerHTML = FAQ_DATA.map((item, i) => `
    <div class="faq-item" id="faq-${i}">
      <div class="faq-q" onclick="toggleFAQ(${i})">
        <span>${item.q}</span>
        <div class="faq-icon">+</div>
      </div>
      <div class="faq-a">${item.a}</div>
    </div>
  `).join('');
}

function toggleFAQ(i) {
  const item = document.getElementById('faq-' + i);
  item.classList.toggle('open');
}