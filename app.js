const STORAGE_KEY = 'student_monitor_pro_records_v4_uz';
const SETTINGS_KEY = 'student_monitor_pro_settings_v3_uz';
const TEACHERS_KEY = 'student_monitor_pro_teachers_v2_uz';
const SESSION_KEY = 'student_monitor_pro_session_v2_uz';
const SUBMISSIONS_KEY = 'student_monitor_pro_submissions_v1_uz';

const weights = {
  test: 0.30,
  practical: 0.25,
  independent: 0.15,
  attendance: 0.10,
  midterm: 0.10,
  final: 0.10
};

const defaultTeachers = [
  {
    username: 'teacher',
    password: 'Teacher2026',
    fullName: 'Rustamov Mirodiljon Muhammadjanovich',
    role: 'Bosh o‘qituvchi',
    subject: 'Tibbiyotda axborot texnologiyalari',
    lastLogin: null
  },
  {
    username: 'admin',
    password: 'Admin2026',
    fullName: 'Administrator',
    role: 'Tizim administratori',
    subject: 'Platforma boshqaruvi',
    lastLogin: null
  }
];

const studentTestMeta = {
  subject: 'Tibbiyotda axborot texnologiyalari',
  questionCount: 20
};

const studentQuestions = [
  {
    topic: 'Axborot tizimlari',
    question: 'Tibbiyotda axborot texnologiyalarining asosiy vazifasi nima?',
    options: [
      'Faqat kompyuterlarni ta’mirlash',
      'Tibbiy ma’lumotlarni yig‘ish, saqlash, qayta ishlash va uzatishni samarali tashkil etish',
      'Faqat dars jadvalini tuzish',
      'Internet tezligini oshirish'
    ],
    answer: 1
  },
  {
    topic: 'Elektron tibbiy karta',
    question: 'Elektron tibbiy karta nimani anglatadi?',
    options: [
      'Bemor ma’lumotlarining qog‘ozsiz raqamli ko‘rinishi',
      'Faqat shifokorlar ro‘yxati',
      'Dorixona reklama bazasi',
      'Laboratoriya jihozlari katalogi'
    ],
    answer: 0
  },
  {
    topic: 'Telemeditsina',
    question: 'Telemeditsina orqali asosan nima amalga oshiriladi?',
    options: [
      'Faqat operatsiya xonasini bezash',
      'Masofadan turib maslahat, kuzatuv va ayrim diagnostik xizmatlar',
      'Faqat dori ishlab chiqarish',
      'Tibbiy asboblarni qo‘lda yig‘ish'
    ],
    answer: 1
  },
  {
    topic: 'Ma’lumotlar xavfsizligi',
    question: 'Tibbiy ma’lumotlar xavfsizligini ta’minlashning muhim usullaridan biri qaysi?',
    options: [
      'Parol ishlatmaslik',
      'Barcha ma’lumotni ochiq joyga joylash',
      'Autentifikatsiya va ruxsat darajalarini belgilash',
      'Bir xil parolni hamma joyda qo‘llash'
    ],
    answer: 2
  },
  {
    topic: 'Tibbiy tasvirlar',
    question: 'PACS tizimi asosan nima uchun ishlatiladi?',
    options: [
      'Bemorlarning ovqatlanish menyusini tuzish uchun',
      'Tibbiy tasvirlarni saqlash, uzatish va ko‘rish uchun',
      'Faqat statistik jadvallar yozish uchun',
      'Darslik chop etish uchun'
    ],
    answer: 1
  },
  {
    topic: 'Tarmoq',
    question: 'Kasalxonadagi lokal tarmoqning asosiy afzalligi nima?',
    options: [
      'Kompyuterlar orasida ma’lumot almashishni tezlashtirish',
      'Faqat printer sonini kamaytirish',
      'Internetni butunlay o‘chirib qo‘yish',
      'Elektr energiyasini ko‘paytirish'
    ],
    answer: 0
  },
  {
    topic: 'Bulutli texnologiyalar',
    question: 'Bulutli texnologiyaning tibbiyotdagi qulayligi qaysi javobda to‘g‘ri ko‘rsatilgan?',
    options: [
      'Ma’lumotga turli joydan boshqariladigan kirish va zaxira yaratish',
      'Faqat oflayn ishlashni majburiy qilish',
      'Ma’lumotni yo‘qotishni tezlashtirish',
      'Faqat lokal printer bilan ishlash'
    ],
    answer: 0
  },
  {
    topic: 'Qaror qabul qilish',
    question: 'Clinical Decision Support System (CDSS) nimaga xizmat qiladi?',
    options: [
      'Shifokorga klinik qaror qabul qilishda yordam beradi',
      'Faqat bemorlarni ro‘yxatga oladi',
      'Faqat kasalxona binosini boshqaradi',
      'Internet sahifalarini bezaydi'
    ],
    answer: 0
  },
  {
    topic: 'Sun’iy intellekt',
    question: 'Sun’iy intellekt tibbiyotda ko‘proq qaysi jarayonda qo‘llanadi?',
    options: [
      'Faqat bemorlar navbatini qo‘lda yozishda',
      'Tasvir tahlili, prognozlash va tavsiya berishda',
      'Faqat qog‘oz hujjat tikishda',
      'Faqat devor monitorlarini almashtirishda'
    ],
    answer: 1
  },
  {
    topic: 'Elektron retsept',
    question: 'Elektron retseptning afzalligi nimada?',
    options: [
      'Dorini chalkashtirish xavfini kamaytiradi va nazoratni kuchaytiradi',
      'Faqat qog‘oz sarfini oshiradi',
      'Bemor ma’lumotini yo‘q qiladi',
      'Faqat dorixona saytini ochadi'
    ],
    answer: 0
  },
  {
    topic: 'Standartlar',
    question: 'HL7 standarti asosan nima bilan bog‘liq?',
    options: [
      'Kasalxona binosining balandligi bilan',
      'Tibbiy axborot tizimlari o‘rtasida ma’lumot almashish bilan',
      'Kompyuterning tashqi ko‘rinishi bilan',
      'Rentgen apparati quvvati bilan'
    ],
    answer: 1
  },
  {
    topic: 'Ma’lumotlar bazasi',
    question: 'Ma’lumotlar bazasi nima?',
    options: [
      'Tartibli saqlanadigan va boshqariladigan ma’lumotlar to‘plami',
      'Faqat bitta Word hujjati',
      'Faqat internet brauzeri oynasi',
      'Kompyuter sichqonchasi xotirasi'
    ],
    answer: 0
  },
  {
    topic: 'Diagnostik qurilmalar',
    question: 'EKG, KT, MRT kabi qurilmalardan olingan ma’lumotlarni raqamli boshqarish nimaga yordam beradi?',
    options: [
      'Tahlilni sekinlashtirishga',
      'Natijalarni tez topish va taqqoslashga',
      'Ma’lumotni yashirishga',
      'Faqat nusxa sonini ko‘paytirishga'
    ],
    answer: 1
  },
  {
    topic: 'Algoritmlar',
    question: 'Algoritm deganda nima tushuniladi?',
    options: [
      'Muammoni hal qilish uchun aniq ketma-ket ko‘rsatmalar',
      'Faqat kompyuterning tashqi qutisi',
      'Tasodifiy yozilgan belgilar',
      'Faqat internet tezligi'
    ],
    answer: 0
  },
  {
    topic: 'Excel va tahlil',
    question: 'MS Excel tibbiy ta’lim jarayonida ko‘proq nima uchun qulay?',
    options: [
      'Jadval, hisob-kitob va oddiy statistik tahlil uchun',
      'Faqat rasm chizish uchun',
      'Faqat videoni montaj qilish uchun',
      'Faqat operatsiya qilish uchun'
    ],
    answer: 0
  },
  {
    topic: 'LMS',
    question: 'LMS (Learning Management System) nimaga xizmat qiladi?',
    options: [
      'Ta’lim materiallari, topshiriq va baholashni boshqarishga',
      'Faqat kasalxona lifti ishlashiga',
      'Faqat printerlarni ulashga',
      'Faqat internet kabellarini almashtirishga'
    ],
    answer: 0
  },
  {
    topic: 'Biometrik identifikatsiya',
    question: 'Biometrik autentifikatsiya misoli qaysi?',
    options: [
      'Oddiy daftar raqami',
      'Barmoq izi yoki yuzni tanish',
      'Qalam rangi',
      'Monitor o‘lchami'
    ],
    answer: 1
  },
  {
    topic: 'Axborot etikasi',
    question: 'Tibbiy axborot etikasi nimani talab qiladi?',
    options: [
      'Bemor ma’lumotidan ruxsatsiz foydalanishni',
      'Maxfiylik, aniqlik va mas’uliyatni',
      'Hamma ma’lumotni ijtimoiy tarmoqqa joylashni',
      'Parolsiz tizim yaratishni'
    ],
    answer: 1
  },
  {
    topic: 'Statistika',
    question: 'Tibbiy statistik dasturlar qanday vazifani bajaradi?',
    options: [
      'Ma’lumotlarni tahlil qilish va xulosalar chiqarishga yordam beradi',
      'Faqat kompyuter ovozini oshiradi',
      'Faqat internetni bloklaydi',
      'Faqat Word faylni yopadi'
    ],
    answer: 0
  },
  {
    topic: 'Raqamli sog‘liqni saqlash',
    question: 'Raqamli sog‘liqni saqlash tushunchasi nimani qamrab oladi?',
    options: [
      'Faqat veb-sayt yaratishni',
      'IT, mobil ilovalar, telemeditsina va axborot tizimlari asosida sog‘liqni saqlashni rivojlantirishni',
      'Faqat kompyuter sinfini jihozlashni',
      'Faqat video dars yozishni'
    ],
    answer: 1
  }
];

const els = {
  showTeacherPanelBtn: document.getElementById('showTeacherPanelBtn'),
  showStudentPanelBtn: document.getElementById('showStudentPanelBtn'),
  teacherPanelSection: document.getElementById('teacherPanelSection'),
  studentPanelSection: document.getElementById('studentPanelSection'),

  teacherLoginCard: document.getElementById('teacherLoginCard'),
  teacherDashboard: document.getElementById('teacherDashboard'),
  loginForm: document.getElementById('loginForm'),
  loginUsername: document.getElementById('loginUsername'),
  loginPassword: document.getElementById('loginPassword'),
  loginError: document.getElementById('loginError'),
  logoutBtn: document.getElementById('logoutBtn'),

  teacherInfo: document.getElementById('teacherInfo'),
  teacherNameChip: document.getElementById('teacherNameChip'),
  teacherRoleChip: document.getElementById('teacherRoleChip'),
  teacherFullName: document.getElementById('teacherFullName'),
  teacherRole: document.getElementById('teacherRole'),
  teacherSubject: document.getElementById('teacherSubject'),
  teacherLastLogin: document.getElementById('teacherLastLogin'),
  accountBadge: document.getElementById('accountBadge'),
  storageBadge: document.getElementById('storageBadge'),
  openPasswordModalBtn: document.getElementById('openPasswordModalBtn'),
  passwordModal: document.getElementById('passwordModal'),
  closePasswordModalBtn: document.getElementById('closePasswordModalBtn'),
  passwordForm: document.getElementById('passwordForm'),
  currentPassword: document.getElementById('currentPassword'),
  newPassword: document.getElementById('newPassword'),
  confirmPassword: document.getElementById('confirmPassword'),
  passwordMessage: document.getElementById('passwordMessage'),

  form: document.getElementById('studentForm'),
  recordId: document.getElementById('recordId'),
  studentId: document.getElementById('studentId'),
  fullName: document.getElementById('fullName'),
  groupName: document.getElementById('groupName'),
  subject: document.getElementById('subject'),
  teacher: document.getElementById('teacher'),
  semester: document.getElementById('semester'),
  recordDate: document.getElementById('recordDate'),
  status: document.getElementById('status'),
  notes: document.getElementById('notes'),
  testScore: document.getElementById('testScore'),
  practicalScore: document.getElementById('practicalScore'),
  independentScore: document.getElementById('independentScore'),
  attendanceScore: document.getElementById('attendanceScore'),
  midtermScore: document.getElementById('midtermScore'),
  finalScore: document.getElementById('finalScore'),
  totalResult: document.getElementById('totalResult'),
  categoryResult: document.getElementById('categoryResult'),
  priorityResult: document.getElementById('priorityResult'),
  commentResult: document.getElementById('commentResult'),
  flagResult: document.getElementById('flagResult'),
  recommendationResult: document.getElementById('recommendationResult'),
  formModeBadge: document.getElementById('formModeBadge'),
  recordCount: document.getElementById('recordCount'),
  uniqueStudentCount: document.getElementById('uniqueStudentCount'),
  averageScore: document.getElementById('averageScore'),
  riskCount: document.getElementById('riskCount'),
  excellentCount: document.getElementById('excellentCount'),
  bestGroup: document.getElementById('bestGroup'),
  submissionCount: document.getElementById('submissionCount'),
  submissionAverage: document.getElementById('submissionAverage'),
  tableSummary: document.getElementById('tableSummary'),
  studentTableBody: document.getElementById('studentTableBody'),
  groupSummaryBody: document.getElementById('groupSummaryBody'),
  attentionList: document.getElementById('attentionList'),
  searchInput: document.getElementById('searchInput'),
  groupFilter: document.getElementById('groupFilter'),
  subjectFilter: document.getElementById('subjectFilter'),
  categoryFilter: document.getElementById('categoryFilter'),
  sortSelect: document.getElementById('sortSelect'),
  syncBtn: document.getElementById('syncBtn'),
  seedDemoBtn: document.getElementById('seedDemoBtn'),
  calculateBtn: document.getElementById('calculateBtn'),
  exportCsvBtn: document.getElementById('exportCsvBtn'),
  exportJsonBtn: document.getElementById('exportJsonBtn'),
  importJsonInput: document.getElementById('importJsonInput'),
  clearAllBtn: document.getElementById('clearAllBtn'),
  resetFormBtn: document.getElementById('resetFormBtn'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  submissionTableBody: document.getElementById('submissionTableBody'),
  submissionTableSummary: document.getElementById('submissionTableSummary'),

  studentTestMetaForm: document.getElementById('studentTestMetaForm'),
  studentTestId: document.getElementById('studentTestId'),
  studentTestFullName: document.getElementById('studentTestFullName'),
  studentTestGroup: document.getElementById('studentTestGroup'),
  startStudentTestBtn: document.getElementById('startStudentTestBtn'),
  resetStudentTestBtn: document.getElementById('resetStudentTestBtn'),
  studentTestForm: document.getElementById('studentTestForm'),
  studentQuestionsWrap: document.getElementById('studentQuestionsWrap'),
  studentTestHint: document.getElementById('studentTestHint'),
  testStatusBadge: document.getElementById('testStatusBadge'),
  studentCorrectCount: document.getElementById('studentCorrectCount'),
  studentPercent: document.getElementById('studentPercent'),
  studentLevel: document.getElementById('studentLevel'),
  studentRecommendation: document.getElementById('studentRecommendation'),
  studentWeakTopics: document.getElementById('studentWeakTopics'),

  toast: document.getElementById('toast')
};

let categoryChart = null;
let subjectChart = null;
let filteredRecordsCache = [];
let currentPanel = 'teacher';

const cloud = {
  enabled: false,
  db: null,
  collection: 'studentMonitorRecords'
};

function todayValue() {
  return new Date().toISOString().slice(0, 10);
}

function uid(prefix = 'rec') {
  return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2, 10)}`;
}

function normalizeText(text) {
  return String(text || '').trim();
}

function safeNumber(value) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return 0;
  return Math.min(100, Math.max(0, parsed));
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    els.toast.classList.remove('show');
  }, 2600);
}

function formatDate(value, locale = 'uz-UZ') {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(locale);
}

function formatDateTime(value) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('uz-UZ');
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (error) {
    console.error(`Load error for ${key}`, error);
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadSettings() {
  return loadJSON(SETTINGS_KEY, {});
}

function saveSettings(partial) {
  const current = loadSettings();
  saveJSON(SETTINGS_KEY, { ...current, ...partial });
}

function loadTeachers() {
  const teachers = loadJSON(TEACHERS_KEY, null);
  if (!teachers || !Array.isArray(teachers) || !teachers.length) {
    saveJSON(TEACHERS_KEY, defaultTeachers);
    return [...defaultTeachers];
  }
  return teachers;
}

function saveTeachers(teachers) {
  saveJSON(TEACHERS_KEY, teachers);
}

function loadSession() {
  return loadJSON(SESSION_KEY, null);
}

function saveSession(session) {
  if (!session) {
    localStorage.removeItem(SESSION_KEY);
    return;
  }
  saveJSON(SESSION_KEY, session);
}

function getCurrentTeacher() {
  const session = loadSession();
  if (!session?.username) return null;
  return loadTeachers().find(item => item.username === session.username) || null;
}

function loadRecords() {
  const records = loadJSON(STORAGE_KEY, []);
  return Array.isArray(records) ? records : [];
}

function saveRecords(records) {
  saveJSON(STORAGE_KEY, records);
}

function loadSubmissions() {
  const submissions = loadJSON(SUBMISSIONS_KEY, []);
  return Array.isArray(submissions) ? submissions : [];
}

function saveSubmissions(submissions) {
  saveJSON(SUBMISSIONS_KEY, submissions);
}

function calculateTotalFromScores(scores) {
  const total =
    safeNumber(scores.testScore) * weights.test +
    safeNumber(scores.practicalScore) * weights.practical +
    safeNumber(scores.independentScore) * weights.independent +
    safeNumber(scores.attendanceScore) * weights.attendance +
    safeNumber(scores.midtermScore) * weights.midterm +
    safeNumber(scores.finalScore) * weights.final;

  return Math.round(total * 100) / 100;
}

function getCategory(score) {
  if (score >= 86) {
    return {
      name: "A'lo",
      className: 'a-lo',
      comment: 'Yuqori natija. Murakkabroq topshiriqlar va ilmiy izlanishlarga yo‘naltirish mumkin.'
    };
  }
  if (score >= 71) {
    return {
      name: 'Yaxshi',
      className: 'yaxshi',
      comment: 'Barqaror natija. Amaliy ko‘nikmalarni kuchaytirish tavsiya etiladi.'
    };
  }
  if (score >= 56) {
    return {
      name: 'Qoniqarli',
      className: 'qoniqarli',
      comment: 'Qo‘shimcha mustahkamlash, qayta mashg‘ulot va mentor kuzatuvi zarur.'
    };
  }
  return {
    name: 'Risk guruhi',
    className: 'xavf',
    comment: 'Shoshilinch pedagogik yordam, individual reja va qayta nazorat zarur.'
  };
}

function getPriority(flags, total, trendDirection) {
  if (total < 56 || flags.length >= 4 || trendDirection === 'down') {
    return { name: 'Yuqori', className: 'high' };
  }
  if (total < 71 || flags.length >= 2) {
    return { name: 'O‘rta', className: 'medium' };
  }
  return { name: 'Past', className: 'low' };
}

function getFormScores() {
  return {
    testScore: safeNumber(els.testScore.value),
    practicalScore: safeNumber(els.practicalScore.value),
    independentScore: safeNumber(els.independentScore.value),
    attendanceScore: safeNumber(els.attendanceScore.value),
    midtermScore: safeNumber(els.midtermScore.value),
    finalScore: safeNumber(els.finalScore.value)
  };
}

function getTrendMeta(candidateRecord, records, ignoreId = null) {
  const history = records
    .filter(item => item.id !== ignoreId)
    .filter(item =>
      item.studentId.toLowerCase() === candidateRecord.studentId.toLowerCase() &&
      item.subject.toLowerCase() === candidateRecord.subject.toLowerCase()
    )
    .sort((a, b) => new Date(a.recordDate) - new Date(b.recordDate));

  if (!history.length) {
    return { direction: 'new', delta: 0, previousAvg: null };
  }

  const previousAvg = history.reduce((sum, item) => sum + item.total, 0) / history.length;
  const delta = Math.round((candidateRecord.total - previousAvg) * 100) / 100;

  let direction = 'stable';
  if (delta >= 5) direction = 'up';
  else if (delta <= -5) direction = 'down';

  return { direction, delta, previousAvg: Math.round(previousAvg * 100) / 100 };
}

function getRiskFlags(record, records, ignoreId = null) {
  const flags = [];

  if (record.attendanceScore < 60) flags.push('Davomat past');
  if (record.finalScore < 50) flags.push('Yakuniy nazorat sust');
  if (record.practicalScore < 55) flags.push('Amaliyot zaif');
  if (record.testScore < 50) flags.push('Test natijasi past');
  if (record.independentScore < 55) flags.push('Mustaqil ishda sustlik bor');
  if (record.total < 56) flags.push('Umumiy ko‘rsatkich xavfli');
  if (record.status === 'Akademik qarzdor') flags.push('Akademik qarzdorlik mavjud');

  const trend = getTrendMeta(record, records, ignoreId);
  if (trend.direction === 'down') flags.push(`Oldingi natijaga nisbatan pasayish (${trend.delta})`);
  if (trend.direction === 'up') flags.push(`Oldingi natijaga nisbatan o‘sish (+${trend.delta})`);

  return { flags, trend };
}

function buildRecommendations(record, trend) {
  const items = [];

  if (record.total >= 86) {
    items.push('Murakkabroq topshiriq va mini-loyiha bering.');
    items.push('Talabani tengdoshlariga mentor sifatida jalb qilish mumkin.');
  }
  if (record.total >= 71 && record.total < 86) {
    items.push('Amaliy mashqlar sonini oshiring va xatolar tahlilini qildiring.');
  }
  if (record.total >= 56 && record.total < 71) {
    items.push('Qayta mustahkamlash uchun 1 haftalik qisqa individual reja tuzing.');
    items.push('Nazariy bilimni amaliy topshiriq bilan bog‘lab bering.');
  }
  if (record.total < 56) {
    items.push('Shoshilinch pedagogik yordam va qayta nazorat sanasini belgilang.');
    items.push('Mentor bilan individual ishlash rejasi tuzing.');
  }
  if (record.attendanceScore < 60) items.push('Davomat bo‘yicha nazorat kuchaytirilsin va kurator bilan aloqa qilinsin.');
  if (record.practicalScore < 55) items.push('Amaliy mashg‘ulotlar uchun qo‘shimcha trening ajrating.');
  if (record.testScore < 50) items.push('Nazariy mavzular bo‘yicha qayta test va savol-javob mashg‘uloti o‘tkazing.');
  if (record.finalScore < 50) items.push('Yakuniy nazoratga tayyorlov bo‘yicha alohida konsultatsiya belgilang.');
  if (record.independentScore < 55) items.push('Mustaqil ish topshiriqlarini bosqichma-bosqich tekshirib boring.');
  if (trend.direction === 'down') items.push('Natijalardagi pasayish sababini aniqlash uchun qisqa diagnostik suhbat o‘tkazing.');
  if (trend.direction === 'up') items.push('Ijobiy dinamikani saqlash uchun rag‘batlantiruvchi topshiriq bering.');

  return [...new Set(items)].slice(0, 5);
}

function buildRecordPayload(ignoreId = null) {
  const scores = getFormScores();
  const total = calculateTotalFromScores(scores);
  const category = getCategory(total);

  const draft = {
    id: normalizeText(els.recordId.value) || uid(),
    studentId: normalizeText(els.studentId.value),
    fullName: normalizeText(els.fullName.value),
    groupName: normalizeText(els.groupName.value),
    subject: normalizeText(els.subject.value),
    teacher: normalizeText(els.teacher.value),
    semester: normalizeText(els.semester.value),
    recordDate: normalizeText(els.recordDate.value) || todayValue(),
    status: normalizeText(els.status.value) || 'Faol',
    notes: normalizeText(els.notes.value),
    ...scores,
    total,
    category: category.name,
    categoryClass: category.className,
    comment: category.comment
  };

  const records = loadRecords();
  const risk = getRiskFlags(draft, records, ignoreId);
  const priority = getPriority(risk.flags, draft.total, risk.trend.direction);
  const recommendations = buildRecommendations(draft, risk.trend);

  return {
    ...draft,
    riskFlags: risk.flags,
    trendDirection: risk.trend.direction,
    trendDelta: risk.trend.delta,
    priority: priority.name,
    priorityClass: priority.className,
    recommendationPlan: recommendations,
    updatedAt: new Date().toISOString(),
    createdAt: ignoreId
      ? (records.find(item => item.id === ignoreId)?.createdAt || new Date().toISOString())
      : new Date().toISOString()
  };
}

function updateResultBox(record) {
  els.totalResult.textContent = Number(record.total || 0).toFixed(2);
  els.categoryResult.textContent = record.category || '-';
  els.priorityResult.textContent = record.priority || '-';
  els.commentResult.textContent = record.comment || '-';

  els.flagResult.innerHTML = '';
  if (!record.riskFlags?.length) {
    els.flagResult.textContent = 'Hozircha aniqlanmadi';
    els.flagResult.classList.add('empty-text');
  } else {
    els.flagResult.classList.remove('empty-text');
    record.riskFlags.forEach(flag => {
      const pill = document.createElement('span');
      pill.className = 'flag-pill';
      pill.textContent = flag;
      els.flagResult.appendChild(pill);
    });
  }

  els.recommendationResult.innerHTML = '';
  if (!record.recommendationPlan?.length) {
    els.recommendationResult.textContent = 'Tavsiyalar hali shakllanmagan.';
    els.recommendationResult.classList.add('empty-text');
    return;
  }
  els.recommendationResult.classList.remove('empty-text');
  const list = document.createElement('ul');
  list.style.margin = '0';
  list.style.paddingLeft = '18px';
  record.recommendationPlan.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });
  els.recommendationResult.appendChild(list);
}

function validateForm() {
  const requiredTextFields = [els.studentId, els.fullName, els.groupName, els.subject, els.recordDate];
  const isValid = requiredTextFields.every(field => normalizeText(field.value));
  if (!isValid) {
    showToast('Majburiy maydonlarni to‘ldiring.');
    return false;
  }
  return true;
}

function validateStudentMetaForm() {
  const fields = [els.studentTestId, els.studentTestFullName, els.studentTestGroup];
  const isValid = fields.every(field => normalizeText(field.value));
  if (!isValid) {
    showToast('Talaba ma’lumotlarini to‘liq kiriting.');
    return false;
  }
  return true;
}

function makeCell(text) {
  const td = document.createElement('td');
  td.textContent = text;
  return td;
}

function makeBadge(text, className) {
  const span = document.createElement('span');
  span.className = `badge ${className}`;
  span.textContent = text;
  return span;
}

function makePriorityBadge(text, className) {
  const span = document.createElement('span');
  span.className = `priority-badge ${className}`;
  span.textContent = text;
  return span;
}

function populateSelect(select, items, defaultLabel, selectedValue) {
  const current = selectedValue || '';
  select.innerHTML = '';
  const defaultOption = document.createElement('option');
  defaultOption.value = '';
  defaultOption.textContent = defaultLabel;
  select.appendChild(defaultOption);

  items.forEach(item => {
    const option = document.createElement('option');
    option.value = item;
    option.textContent = item;
    option.selected = item === current;
    select.appendChild(option);
  });
}

function renderFilters(records) {
  const settings = loadSettings();
  const groups = [...new Set(records.map(item => item.groupName).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const subjects = [...new Set(records.map(item => item.subject).filter(Boolean))].sort((a, b) => a.localeCompare(b));

  const selectedGroup = normalizeText(els.groupFilter.value) || settings.groupFilter || '';
  const selectedSubject = normalizeText(els.subjectFilter.value) || settings.subjectFilter || '';

  populateSelect(els.groupFilter, groups, 'Barchasi', selectedGroup);
  populateSelect(els.subjectFilter, subjects, 'Barchasi', selectedSubject);
}

function applyFilters(records) {
  const query = normalizeText(els.searchInput.value).toLowerCase();
  const group = normalizeText(els.groupFilter.value);
  const subject = normalizeText(els.subjectFilter.value);
  const category = normalizeText(els.categoryFilter.value);
  const sortBy = normalizeText(els.sortSelect.value) || 'date_desc';

  saveSettings({
    searchInput: els.searchInput.value,
    groupFilter: group,
    subjectFilter: subject,
    categoryFilter: category,
    sortSelect: sortBy
  });

  let result = records.filter(record => {
    const searchable = [
      record.studentId,
      record.fullName,
      record.groupName,
      record.subject,
      record.teacher,
      record.status,
      record.notes,
      record.priority
    ].join(' ').toLowerCase();

    if (query && !searchable.includes(query)) return false;
    if (group && record.groupName !== group) return false;
    if (subject && record.subject !== subject) return false;
    if (category && record.category !== category) return false;
    return true;
  });

  const sorters = {
    date_desc: (a, b) => new Date(b.recordDate) - new Date(a.recordDate),
    date_asc: (a, b) => new Date(a.recordDate) - new Date(b.recordDate),
    score_desc: (a, b) => b.total - a.total,
    score_asc: (a, b) => a.total - b.total,
    name_asc: (a, b) => a.fullName.localeCompare(b.fullName, 'uz')
  };

  result.sort(sorters[sortBy] || sorters.date_desc);
  return result;
}

function renderTable(records) {
  filteredRecordsCache = applyFilters(records);
  els.studentTableBody.innerHTML = '';
  els.tableSummary.textContent = `${filteredRecordsCache.length} ta yozuv`;

  if (!filteredRecordsCache.length) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 10;
    cell.textContent = 'Mos yozuv topilmadi.';
    cell.className = 'empty-text';
    row.appendChild(cell);
    els.studentTableBody.appendChild(row);
    return;
  }

  filteredRecordsCache.forEach(record => {
    const row = document.createElement('tr');
    row.appendChild(makeCell(formatDate(record.recordDate)));
    row.appendChild(makeCell(record.studentId));
    row.appendChild(makeCell(record.fullName));
    row.appendChild(makeCell(record.groupName));
    row.appendChild(makeCell(record.subject));
    row.appendChild(makeCell(record.total.toFixed(2)));

    const categoryTd = document.createElement('td');
    categoryTd.appendChild(makeBadge(record.category, record.categoryClass));
    row.appendChild(categoryTd);

    const priorityTd = document.createElement('td');
    priorityTd.appendChild(makePriorityBadge(record.priority, record.priorityClass));
    row.appendChild(priorityTd);

    row.appendChild(makeCell(record.status));

    const actionTd = document.createElement('td');
    const actions = document.createElement('div');
    actions.className = 'row-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'action-btn edit';
    editBtn.textContent = 'Tahrirlash';
    editBtn.addEventListener('click', () => startEdit(record.id));

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'action-btn delete';
    deleteBtn.textContent = 'O‘chirish';
    deleteBtn.addEventListener('click', () => deleteRecord(record.id));

    actions.append(editBtn, deleteBtn);
    actionTd.appendChild(actions);
    row.appendChild(actionTd);

    els.studentTableBody.appendChild(row);
  });
}

function aggregateGroups(records) {
  const map = new Map();
  records.forEach(record => {
    const current = map.get(record.groupName) || {
      groupName: record.groupName,
      count: 0,
      totalScore: 0,
      riskCount: 0,
      excellentCount: 0,
      uniqueStudents: new Set()
    };

    current.count += 1;
    current.totalScore += record.total;
    current.uniqueStudents.add(`${record.studentId}|${record.fullName}`);
    if (record.category === 'Risk guruhi') current.riskCount += 1;
    if (record.category === "A'lo") current.excellentCount += 1;
    map.set(record.groupName, current);
  });

  return [...map.values()]
    .map(item => ({
      groupName: item.groupName,
      avg: item.count ? item.totalScore / item.count : 0,
      count: item.uniqueStudents.size,
      riskCount: item.riskCount,
      excellentCount: item.excellentCount
    }))
    .sort((a, b) => b.avg - a.avg);
}

function renderStats(records) {
  const uniqueStudentIds = new Set(records.map(item => `${item.studentId}|${item.fullName}`));
  els.recordCount.textContent = records.length;
  els.uniqueStudentCount.textContent = uniqueStudentIds.size;

  const average = records.length
    ? (records.reduce((sum, item) => sum + item.total, 0) / records.length).toFixed(2)
    : '0.00';
  els.averageScore.textContent = average;

  const risk = records.filter(item => item.category === 'Risk guruhi').length;
  const excellent = records.filter(item => item.category === "A'lo").length;
  els.riskCount.textContent = risk;
  els.excellentCount.textContent = excellent;

  const groups = aggregateGroups(records);
  els.bestGroup.textContent = groups.length ? `${groups[0].groupName} (${groups[0].avg.toFixed(1)})` : '-';

  const submissions = loadSubmissions();
  els.submissionCount.textContent = submissions.length;
  els.submissionAverage.textContent = submissions.length
    ? `${(submissions.reduce((sum, item) => sum + item.percent, 0) / submissions.length).toFixed(1)}%`
    : '0%';
}

function renderGroupSummary(records) {
  const groups = aggregateGroups(records);
  els.groupSummaryBody.innerHTML = '';

  if (!groups.length) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 6;
    cell.textContent = 'Guruhlar bo‘yicha ma’lumot mavjud emas.';
    cell.className = 'empty-text';
    row.appendChild(cell);
    els.groupSummaryBody.appendChild(row);
    return;
  }

  groups.forEach(group => {
    const row = document.createElement('tr');
    row.appendChild(makeCell(group.groupName));
    row.appendChild(makeCell(group.count));
    row.appendChild(makeCell(group.avg.toFixed(2)));
    row.appendChild(makeCell(group.riskCount));
    row.appendChild(makeCell(group.excellentCount));

    const statusTd = document.createElement('td');
    if (group.avg >= 86) statusTd.appendChild(makeBadge('Yuqori', 'a-lo'));
    else if (group.avg >= 71) statusTd.appendChild(makeBadge('Barqaror', 'yaxshi'));
    else if (group.avg >= 56) statusTd.appendChild(makeBadge('Nazoratda', 'qoniqarli'));
    else statusTd.appendChild(makeBadge('Kuchaytirilgan nazorat', 'xavf'));
    row.appendChild(statusTd);

    els.groupSummaryBody.appendChild(row);
  });
}

function renderAttentionCard(title, meta, bullets, safe = false) {
  const card = document.createElement('article');
  card.className = `attention-card${safe ? ' safe' : ''}`;
  const h3 = document.createElement('h3');
  h3.textContent = title;
  const p = document.createElement('p');
  p.className = 'attention-meta';
  p.textContent = meta;
  card.append(h3, p);

  if (bullets.length) {
    const list = document.createElement('div');
    list.className = 'flag-list';
    bullets.forEach(item => {
      const pill = document.createElement('span');
      pill.className = 'flag-pill';
      pill.textContent = item;
      list.appendChild(pill);
    });
    card.appendChild(list);
  }

  els.attentionList.appendChild(card);
}

function renderAttention(records) {
  els.attentionList.innerHTML = '';
  if (!records.length) {
    renderAttentionCard('Hozircha ma’lumot yo‘q', 'Dasturga yozuv qo‘shilgach tavsiyalar shu yerda paydo bo‘ladi.', [], true);
    return;
  }

  const atRisk = [...records]
    .filter(item => item.priority === 'Yuqori' || item.category === 'Risk guruhi')
    .sort((a, b) => a.total - b.total)
    .slice(0, 6);

  if (!atRisk.length) {
    renderAttentionCard('Vaziyat barqaror', 'Ayni paytda tizim bo‘yicha keskin risk aniqlanmadi.', ['Monitoringni davom ettiring'], true);
    return;
  }

  atRisk.forEach(record => {
    const recommendations = [...(record.recommendationPlan || []), ...(record.riskFlags || [])].slice(0, 5);
    renderAttentionCard(
      `${record.fullName} — ${record.total.toFixed(2)} ball`,
      `${record.groupName} | ${record.subject} | ${record.priority} ustuvorlik`,
      recommendations,
      false
    );
  });
}

function destroyChart(instance) {
  if (instance) instance.destroy();
}

function renderCharts(records) {
  if (typeof Chart === 'undefined') return;

  const categories = ["A'lo", 'Yaxshi', 'Qoniqarli', 'Risk guruhi'];
  const categoryData = categories.map(name => records.filter(item => item.category === name).length);

  destroyChart(categoryChart);
  categoryChart = new Chart(document.getElementById('categoryChart'), {
    type: 'doughnut',
    data: {
      labels: categories,
      datasets: [{
        data: categoryData,
        backgroundColor: ['#0f9d58', '#2f6fed', '#d17b00', '#d93025'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'bottom' } }
    }
  });

  const subjectMap = new Map();
  records.forEach(item => {
    const current = subjectMap.get(item.subject) || { total: 0, count: 0 };
    current.total += item.total;
    current.count += 1;
    subjectMap.set(item.subject, current);
  });

  const topSubjects = [...subjectMap.entries()]
    .map(([label, value]) => ({ label, avg: value.total / value.count }))
    .sort((a, b) => b.avg - a.avg)
    .slice(0, 8);

  destroyChart(subjectChart);
  subjectChart = new Chart(document.getElementById('subjectChart'), {
    type: 'bar',
    data: {
      labels: topSubjects.map(item => item.label),
      datasets: [{
        label: 'O‘rtacha ball',
        data: topSubjects.map(item => Number(item.avg.toFixed(2))),
        backgroundColor: '#2f6fed',
        borderRadius: 10
      }]
    },
    options: {
      responsive: true,
      scales: { y: { beginAtZero: true, max: 100 } },
      plugins: { legend: { display: false } }
    }
  });
}

function renderSubmissions() {
  const submissions = loadSubmissions().sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  els.submissionTableBody.innerHTML = '';
  els.submissionTableSummary.textContent = `${submissions.length} ta topshirish`;

  if (!submissions.length) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 7;
    cell.textContent = 'Talabalar tomonidan topshirilgan test natijalari hozircha yo‘q.';
    cell.className = 'empty-text';
    row.appendChild(cell);
    els.submissionTableBody.appendChild(row);
    return;
  }

  submissions.forEach(item => {
    const row = document.createElement('tr');
    row.appendChild(makeCell(formatDate(item.submittedAt)));
    row.appendChild(makeCell(`${item.fullName} (${item.studentId})`));
    row.appendChild(makeCell(item.groupName));
    row.appendChild(makeCell(`${item.correctCount}/${item.totalQuestions}`));
    row.appendChild(makeCell(`${item.percent}%`));

    const levelTd = document.createElement('td');
    const levelClass = item.level === "A'lo" ? 'a-lo' : item.level === 'Yaxshi' ? 'yaxshi' : item.level === 'Qoniqarli' ? 'qoniqarli' : 'xavf';
    levelTd.appendChild(makeBadge(item.level, levelClass));
    row.appendChild(levelTd);

    row.appendChild(makeCell(item.recommendation));
    els.submissionTableBody.appendChild(row);
  });
}

function refreshUI() {
  const records = loadRecords();
  renderFilters(records);
  renderStats(records);
  renderTable(records);
  renderGroupSummary(records);
  renderAttention(records);
  renderCharts(records);
  renderSubmissions();
}

function resetForm() {
  els.form.reset();
  els.recordId.value = '';
  els.recordDate.value = todayValue();
  els.status.value = 'Faol';
  [els.testScore, els.practicalScore, els.independentScore, els.attendanceScore, els.midtermScore, els.finalScore].forEach(input => {
    input.value = '0';
  });
  els.formModeBadge.textContent = 'Yangi yozuv';
  updateResultBox({ total: 0, category: '-', priority: '-', comment: '-', riskFlags: [], recommendationPlan: [] });
}

function saveRecord(event) {
  event.preventDefault();
  if (!validateForm()) return;

  const editingId = normalizeText(els.recordId.value) || null;
  const record = buildRecordPayload(editingId);
  const records = loadRecords();

  const nextRecords = editingId
    ? records.map(item => item.id === editingId ? record : item)
    : [record, ...records];

  saveRecords(nextRecords);
  updateResultBox(record);
  resetForm();
  refreshUI();
  showToast(editingId ? 'Yozuv yangilandi.' : 'Yangi monitoring yozuvi saqlandi.');
}

function startEdit(id) {
  const record = loadRecords().find(item => item.id === id);
  if (!record) return;

  els.recordId.value = record.id;
  els.studentId.value = record.studentId;
  els.fullName.value = record.fullName;
  els.groupName.value = record.groupName;
  els.subject.value = record.subject;
  els.teacher.value = record.teacher || '';
  els.semester.value = record.semester || '';
  els.recordDate.value = record.recordDate || todayValue();
  els.status.value = record.status || 'Faol';
  els.notes.value = record.notes || '';
  els.testScore.value = record.testScore;
  els.practicalScore.value = record.practicalScore;
  els.independentScore.value = record.independentScore;
  els.attendanceScore.value = record.attendanceScore;
  els.midtermScore.value = record.midtermScore;
  els.finalScore.value = record.finalScore;
  els.formModeBadge.textContent = 'Tahrirlash rejimi';
  updateResultBox(record);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteRecord(id) {
  const ok = confirm('Tanlangan yozuv o‘chirilsinmi?');
  if (!ok) return;
  const nextRecords = loadRecords().filter(item => item.id !== id);
  saveRecords(nextRecords);
  refreshUI();
  showToast('Yozuv o‘chirildi.');
}

function calculatePreview() {
  const candidate = buildRecordPayload(normalizeText(els.recordId.value) || null);
  updateResultBox(candidate);
  showToast('Natija hisoblandi.');
}

function exportCSV() {
  const records = filteredRecordsCache.length ? filteredRecordsCache : loadRecords();
  if (!records.length) {
    showToast('Eksport uchun ma’lumot topilmadi.');
    return;
  }

  const headers = [
    'Sana', 'Talaba ID', 'F.I.Sh.', 'Guruh', 'Fan', 'O‘qituvchi', 'Semestr', 'Holat',
    'Test', 'Amaliyot', 'Mustaqil ish', 'Davomat', 'Oraliq nazorat', 'Yakuniy nazorat',
    'Umumiy ball', 'Toifa', 'Ustuvorlik', 'Tavsiyanoma', 'Risk indikatorlari', 'Individual reja', 'Izoh'
  ];

  const rows = records.map(item => [
    item.recordDate,
    item.studentId,
    item.fullName,
    item.groupName,
    item.subject,
    item.teacher || '',
    item.semester || '',
    item.status || '',
    item.testScore,
    item.practicalScore,
    item.independentScore,
    item.attendanceScore,
    item.midtermScore,
    item.finalScore,
    item.total,
    item.category,
    item.priority,
    item.comment,
    (item.riskFlags || []).join('; '),
    (item.recommendationPlan || []).join(' | '),
    item.notes || ''
  ]);

  const csv = [headers, ...rows]
    .map(row => row.map(value => `"${String(value ?? '').replaceAll('"', '""')}"`).join(','))
    .join('\n');

  downloadBlob(csv, 'student-monitor-pro-uz-export.csv', 'text/csv;charset=utf-8;');
  showToast('CSV fayl tayyorlandi.');
}

function exportJSON() {
  const payload = {
    exportedAt: new Date().toISOString(),
    version: 4,
    weights,
    records: loadRecords(),
    submissions: loadSubmissions()
  };

  downloadBlob(JSON.stringify(payload, null, 2), 'student-monitor-pro-uz-backup.json', 'application/json;charset=utf-8;');
  showToast('JSON zaxira fayli tayyorlandi.');
}

function downloadBlob(content, fileName, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

function normalizeImportedRecord(item) {
  if (!item || typeof item !== 'object') return null;

  const raw = {
    id: normalizeText(item.id) || uid(),
    studentId: normalizeText(item.studentId || item.student_id || item.idNumber),
    fullName: normalizeText(item.fullName || item.name),
    groupName: normalizeText(item.groupName || item.group),
    subject: normalizeText(item.subject),
    teacher: normalizeText(item.teacher),
    semester: normalizeText(item.semester),
    recordDate: normalizeText(item.recordDate || item.date) || todayValue(),
    status: normalizeText(item.status) || 'Faol',
    notes: normalizeText(item.notes || item.commentNote),
    testScore: safeNumber(item.testScore),
    practicalScore: safeNumber(item.practicalScore),
    independentScore: safeNumber(item.independentScore),
    attendanceScore: safeNumber(item.attendanceScore),
    midtermScore: safeNumber(item.midtermScore),
    finalScore: safeNumber(item.finalScore)
  };

  if (!raw.studentId || !raw.fullName || !raw.groupName || !raw.subject) return null;

  const total = calculateTotalFromScores(raw);
  const category = getCategory(total);
  const provisionalRecord = {
    ...raw,
    total,
    category: category.name,
    categoryClass: category.className,
    comment: category.comment,
    createdAt: item.createdAt || new Date().toISOString(),
    updatedAt: item.updatedAt || new Date().toISOString()
  };

  const risk = getRiskFlags(provisionalRecord, [], null);
  const priority = getPriority(risk.flags, provisionalRecord.total, risk.trend.direction);
  return {
    ...provisionalRecord,
    riskFlags: risk.flags,
    trendDirection: risk.trend.direction,
    trendDelta: risk.trend.delta,
    priority: item.priority || priority.name,
    priorityClass: item.priorityClass || priority.className,
    recommendationPlan: item.recommendationPlan || buildRecommendations(provisionalRecord, risk.trend)
  };
}

function normalizeImportedSubmission(item) {
  if (!item || typeof item !== 'object') return null;
  const studentId = normalizeText(item.studentId);
  const fullName = normalizeText(item.fullName || item.name);
  const groupName = normalizeText(item.groupName || item.group);
  if (!studentId || !fullName || !groupName) return null;
  return {
    id: normalizeText(item.id) || uid('sub'),
    studentId,
    fullName,
    groupName,
    subject: studentTestMeta.subject,
    totalQuestions: Number(item.totalQuestions) || studentQuestions.length,
    correctCount: Number(item.correctCount) || 0,
    percent: Number(item.percent) || 0,
    level: normalizeText(item.level) || 'Qoniqarli',
    recommendation: normalizeText(item.recommendation),
    weakTopics: Array.isArray(item.weakTopics) ? item.weakTopics : [],
    submittedAt: item.submittedAt || new Date().toISOString()
  };
}

function importJSON(event) {
  const [file] = event.target.files || [];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      const importedRecords = Array.isArray(parsed) ? parsed : parsed.records;
      const importedSubmissions = Array.isArray(parsed?.submissions) ? parsed.submissions : [];
      if (!Array.isArray(importedRecords)) throw new Error('Noto‘g‘ri format');

      const normalizedRecords = importedRecords.map(item => normalizeImportedRecord(item)).filter(Boolean);
      const normalizedSubmissions = importedSubmissions.map(item => normalizeImportedSubmission(item)).filter(Boolean);

      saveRecords(normalizedRecords);
      if (normalizedSubmissions.length) saveSubmissions(normalizedSubmissions);
      refreshUI();
      resetForm();
      showToast('JSON ma’lumot muvaffaqiyatli import qilindi.');
    } catch (error) {
      console.error(error);
      showToast('JSON faylni o‘qishda xatolik yuz berdi.');
    } finally {
      event.target.value = '';
    }
  };
  reader.readAsText(file);
}

function clearAll() {
  const ok = confirm('Barcha monitoring ma’lumotlari va test topshirishlar o‘chirilsinmi? Bu amalni ortga qaytarib bo‘lmaydi.');
  if (!ok) return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(SUBMISSIONS_KEY);
  refreshUI();
  resetForm();
  resetStudentTest();
  showToast('Baza tozalandi.');
}

function resetFilters() {
  els.searchInput.value = '';
  els.groupFilter.value = '';
  els.subjectFilter.value = '';
  els.categoryFilter.value = '';
  els.sortSelect.value = 'date_desc';
  saveSettings({ searchInput: '', groupFilter: '', subjectFilter: '', categoryFilter: '', sortSelect: 'date_desc' });
  refreshUI();
}

function seedDemoData() {
  const existing = loadRecords();
  if (existing.length && !confirm('Demo ma’lumotlar joriy ma’lumot ustiga yoziladi. Davom etilsinmi?')) return;

  const demo = [
    {
      studentId: 'ADTI-2401',
      fullName: 'Karimov Azizbek',
      groupName: '2-kurs 101-guruh',
      subject: 'Biofizika',
      teacher: 'Rustamov M.M.',
      semester: '2025/2026, 2-semestr',
      recordDate: todayValue(),
      status: 'Faol',
      notes: 'Nazariy bilim yaxshi, amaliy mashg‘ulotlarda faol.',
      testScore: 88,
      practicalScore: 90,
      independentScore: 82,
      attendanceScore: 96,
      midtermScore: 84,
      finalScore: 91
    },
    {
      studentId: 'ADTI-2402',
      fullName: 'Usmonova Shahnoza',
      groupName: '2-kurs 101-guruh',
      subject: 'Biofizika',
      teacher: 'Rustamov M.M.',
      semester: '2025/2026, 2-semestr',
      recordDate: todayValue(),
      status: 'Nazorat ostida',
      notes: 'Davomat bo‘yicha monitoring talab qilinadi.',
      testScore: 61,
      practicalScore: 58,
      independentScore: 63,
      attendanceScore: 54,
      midtermScore: 59,
      finalScore: 57
    },
    {
      studentId: 'ADTI-2403',
      fullName: 'Rasulov Mirjalol',
      groupName: '1-kurs 204-guruh',
      subject: 'Tibbiyotda axborot texnologiyalari',
      teacher: 'Rustamov M.M.',
      semester: '2025/2026, 2-semestr',
      recordDate: todayValue(),
      status: 'Faol',
      notes: 'Raqamli topshiriqlarni tez va to‘g‘ri bajaradi.',
      testScore: 92,
      practicalScore: 87,
      independentScore: 93,
      attendanceScore: 95,
      midtermScore: 90,
      finalScore: 89
    },
    {
      studentId: 'ADTI-2404',
      fullName: 'Tursunova Maftuna',
      groupName: '1-kurs 204-guruh',
      subject: 'Tibbiyotda axborot texnologiyalari',
      teacher: 'Rustamov M.M.',
      semester: '2025/2026, 2-semestr',
      recordDate: todayValue(),
      status: 'Akademik qarzdor',
      notes: 'Yakuniy nazorat bo‘yicha individual reja zarur.',
      testScore: 43,
      practicalScore: 49,
      independentScore: 46,
      attendanceScore: 67,
      midtermScore: 48,
      finalScore: 41
    },
    {
      studentId: 'ADTI-2405',
      fullName: 'Rahmatov Doston',
      groupName: '3-kurs 305-guruh',
      subject: 'Mikrobiologiya',
      teacher: 'Rustamov M.M.',
      semester: '2025/2026, 2-semestr',
      recordDate: todayValue(),
      status: 'Faol',
      notes: 'Laboratoriya ishlari yaxshi, testda ayrim xatolar bor.',
      testScore: 74,
      practicalScore: 82,
      independentScore: 70,
      attendanceScore: 88,
      midtermScore: 76,
      finalScore: 79
    }
  ].map((item, index) => {
    const total = calculateTotalFromScores(item);
    const category = getCategory(total);
    const provisionalRecord = {
      ...item,
      id: uid(`seed${index}`),
      total,
      category: category.name,
      categoryClass: category.className,
      comment: category.comment,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const risk = getRiskFlags(provisionalRecord, [], null);
    const priority = getPriority(risk.flags, total, risk.trend.direction);
    return {
      ...provisionalRecord,
      riskFlags: risk.flags,
      trendDirection: risk.trend.direction,
      trendDelta: risk.trend.delta,
      priority: priority.name,
      priorityClass: priority.className,
      recommendationPlan: buildRecommendations(provisionalRecord, risk.trend)
    };
  });

  const demoSubmissions = [
    {
      id: uid('subseed'),
      studentId: 'ADTI-2403',
      fullName: 'Rasulov Mirjalol',
      groupName: '1-kurs 204-guruh',
      subject: studentTestMeta.subject,
      totalQuestions: 20,
      correctCount: 18,
      percent: 90,
      level: "A'lo",
      recommendation: 'Ajoyib. Keyingi bosqichda amaliy dasturiy topshiriqlar bilan ishlang.',
      weakTopics: ['Biometrik identifikatsiya'],
      submittedAt: new Date().toISOString()
    },
    {
      id: uid('subseed'),
      studentId: 'ADTI-2404',
      fullName: 'Tursunova Maftuna',
      groupName: '1-kurs 204-guruh',
      subject: studentTestMeta.subject,
      totalQuestions: 20,
      correctCount: 10,
      percent: 50,
      level: 'Risk guruhi',
      recommendation: 'Asosiy tushunchalarni qayta ko‘rib chiqib, telemeditsina va ma’lumotlar xavfsizligi mavzularini mustahkamlang.',
      weakTopics: ['Telemeditsina', 'Ma’lumotlar xavfsizligi', 'PACS'],
      submittedAt: new Date().toISOString()
    }
  ];

  saveRecords(demo);
  saveSubmissions(demoSubmissions);
  refreshUI();
  showToast('Demo ma’lumotlar yuklandi.');
}

function renderTeacherProfile() {
  const teacher = getCurrentTeacher();
  if (!teacher) return;
  els.teacherFullName.textContent = teacher.fullName;
  els.teacherRole.textContent = teacher.role;
  els.teacherSubject.textContent = teacher.subject;
  els.teacherLastLogin.textContent = teacher.lastLogin ? formatDateTime(teacher.lastLogin) : 'Birinchi kirish';
  els.teacherNameChip.textContent = teacher.fullName;
  els.teacherRoleChip.textContent = `${teacher.role} • ${teacher.username}`;
}

function setTeacherAuthenticatedUI(isAuthenticated) {
  els.teacherLoginCard.classList.toggle('hidden', isAuthenticated);
  els.teacherDashboard.classList.toggle('hidden', !isAuthenticated);
  els.logoutBtn.classList.toggle('hidden', !isAuthenticated);
  els.teacherInfo.classList.toggle('hidden', !isAuthenticated);
}

function login(event) {
  event.preventDefault();
  const username = normalizeText(els.loginUsername.value);
  const password = normalizeText(els.loginPassword.value);
  const teachers = loadTeachers();
  const teacher = teachers.find(item => item.username === username && item.password === password);

  if (!teacher) {
    els.loginError.textContent = 'Login yoki parol noto‘g‘ri.';
    return;
  }

  teacher.lastLogin = new Date().toISOString();
  saveTeachers(teachers);
  saveSession({ username: teacher.username, loggedAt: teacher.lastLogin });
  els.loginError.textContent = '';
  els.loginForm.reset();
  renderTeacherProfile();
  setTeacherAuthenticatedUI(true);
  refreshUI();
  showToast('Tizimga muvaffaqiyatli kirildi.');
}

function logout() {
  saveSession(null);
  setTeacherAuthenticatedUI(false);
  els.loginPassword.value = '';
  els.loginUsername.value = '';
  showToast('Sessiya yopildi.');
}

function ensureSession() {
  const teacher = getCurrentTeacher();
  if (!teacher) {
    setTeacherAuthenticatedUI(false);
    return;
  }
  renderTeacherProfile();
  setTeacherAuthenticatedUI(true);
}

function openPasswordModal() {
  els.passwordModal.classList.remove('hidden');
  els.passwordMessage.textContent = '';
  els.passwordForm.reset();
}

function closePasswordModal() {
  els.passwordModal.classList.add('hidden');
  els.passwordMessage.textContent = '';
  els.passwordMessage.style.color = '#d93025';
}

function updatePassword(event) {
  event.preventDefault();
  const teacher = getCurrentTeacher();
  if (!teacher) return;

  const current = normalizeText(els.currentPassword.value);
  const nextPassword = normalizeText(els.newPassword.value);
  const confirmPassword = normalizeText(els.confirmPassword.value);

  if (current !== teacher.password) {
    els.passwordMessage.textContent = 'Joriy parol noto‘g‘ri.';
    return;
  }
  if (nextPassword.length < 6) {
    els.passwordMessage.textContent = 'Yangi parol kamida 6 belgidan iborat bo‘lishi kerak.';
    return;
  }
  if (nextPassword !== confirmPassword) {
    els.passwordMessage.textContent = 'Yangi parollar bir-biriga mos emas.';
    return;
  }

  const teachers = loadTeachers().map(item => item.username === teacher.username ? { ...item, password: nextPassword } : item);
  saveTeachers(teachers);
  els.passwordMessage.style.color = '#0f9d58';
  els.passwordMessage.textContent = 'Parol yangilandi.';
  showToast('Parol muvaffaqiyatli yangilandi.');
  setTimeout(closePasswordModal, 900);
}

function showPanel(panel) {
  currentPanel = panel;
  const showTeacher = panel === 'teacher';
  els.teacherPanelSection.classList.toggle('hidden', !showTeacher);
  els.studentPanelSection.classList.toggle('hidden', showTeacher);
  els.showTeacherPanelBtn.classList.toggle('active', showTeacher);
  els.showStudentPanelBtn.classList.toggle('active', !showTeacher);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderStudentQuestions() {
  els.studentQuestionsWrap.innerHTML = '';
  studentQuestions.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'question-card';

    const number = document.createElement('span');
    number.className = 'question-number';
    number.textContent = `${index + 1}-savol`;

    const question = document.createElement('p');
    question.className = 'question-text';
    question.textContent = item.question;

    const optionsWrap = document.createElement('div');
    optionsWrap.className = 'option-list';

    item.options.forEach((option, optionIndex) => {
      const label = document.createElement('label');
      label.className = 'option-item';

      const input = document.createElement('input');
      input.type = 'radio';
      input.name = `question_${index}`;
      input.value = String(optionIndex);

      const text = document.createElement('span');
      text.textContent = option;

      label.append(input, text);
      optionsWrap.appendChild(label);
    });

    card.append(number, question, optionsWrap);
    els.studentQuestionsWrap.appendChild(card);
  });
}

function resetStudentTest() {
  els.studentTestMetaForm.reset();
  els.studentTestForm.reset();
  els.studentTestForm.classList.add('hidden');
  els.studentTestHint.textContent = 'Test boshlangandan keyin savollar shu yerda chiqadi.';
  els.studentTestHint.classList.remove('hidden');
  els.testStatusBadge.textContent = 'Boshlanmagan';
  els.studentCorrectCount.textContent = `0 / ${studentQuestions.length}`;
  els.studentPercent.textContent = '0%';
  els.studentLevel.textContent = '-';
  els.studentRecommendation.textContent = 'Test yakunlangandan keyin tavsiya chiqadi.';
  els.studentWeakTopics.innerHTML = '';
  els.studentWeakTopics.textContent = 'Hozircha aniqlanmadi';
  els.studentWeakTopics.classList.add('empty-text');
}

function startStudentTest(event) {
  event.preventDefault();
  if (!validateStudentMetaForm()) return;
  renderStudentQuestions();
  els.studentTestForm.classList.remove('hidden');
  els.studentTestHint.classList.add('hidden');
  els.testStatusBadge.textContent = 'Test boshlandi';
  showToast('Test savollari ochildi.');
  window.scrollTo({ top: els.studentTestForm.offsetTop - 80, behavior: 'smooth' });
}

function getStudentLevel(percent) {
  if (percent >= 86) return "A'lo";
  if (percent >= 71) return 'Yaxshi';
  if (percent >= 56) return 'Qoniqarli';
  return 'Risk guruhi';
}

function getStudentRecommendation(percent, weakTopics) {
  if (percent >= 86) {
    return 'Ajoyib. Keyingi bosqichda amaliy dasturiy topshiriqlar va klinik axborot tizimlari bilan ishlashni kuchaytiring.';
  }
  if (percent >= 71) {
    return `Yaxshi natija. ${weakTopics.length ? weakTopics.slice(0, 2).join(', ') : 'ayrim mavzular'} bo‘yicha qisqa takrorlash tavsiya etiladi.`;
  }
  if (percent >= 56) {
    return `Qoniqarli. ${weakTopics.length ? weakTopics.slice(0, 3).join(', ') : 'asosiy tushunchalar'} bo‘yicha qayta ishlash va qo‘shimcha test topshirish kerak.`;
  }
  return `Natija past. ${weakTopics.length ? weakTopics.slice(0, 4).join(', ') : 'asosiy mavzular'} bo‘yicha to‘liq qayta tayyorlanish tavsiya etiladi.`;
}

function submitStudentTest(event) {
  event.preventDefault();
  if (!validateStudentMetaForm()) return;

  let correctCount = 0;
  const weakTopics = [];

  studentQuestions.forEach((item, index) => {
    const selected = document.querySelector(`input[name="question_${index}"]:checked`);
    const value = selected ? Number(selected.value) : -1;
    if (value === item.answer) {
      correctCount += 1;
    } else {
      weakTopics.push(item.topic);
    }
  });

  const percent = Math.round((correctCount / studentQuestions.length) * 100);
  const level = getStudentLevel(percent);
  const recommendation = getStudentRecommendation(percent, [...new Set(weakTopics)]);

  els.studentCorrectCount.textContent = `${correctCount} / ${studentQuestions.length}`;
  els.studentPercent.textContent = `${percent}%`;
  els.studentLevel.textContent = level;
  els.studentRecommendation.textContent = recommendation;

  els.studentWeakTopics.innerHTML = '';
  const topics = [...new Set(weakTopics)];
  if (!topics.length) {
    els.studentWeakTopics.textContent = 'Zaif bo‘lim aniqlanmadi.';
    els.studentWeakTopics.classList.remove('empty-text');
  } else {
    els.studentWeakTopics.classList.remove('empty-text');
    topics.forEach(topic => {
      const pill = document.createElement('span');
      pill.className = 'flag-pill';
      pill.textContent = topic;
      els.studentWeakTopics.appendChild(pill);
    });
  }

  const submission = {
    id: uid('sub'),
    studentId: normalizeText(els.studentTestId.value),
    fullName: normalizeText(els.studentTestFullName.value),
    groupName: normalizeText(els.studentTestGroup.value),
    subject: studentTestMeta.subject,
    totalQuestions: studentQuestions.length,
    correctCount,
    percent,
    level,
    recommendation,
    weakTopics: topics,
    submittedAt: new Date().toISOString()
  };

  saveSubmissions([submission, ...loadSubmissions()]);
  refreshUI();
  els.testStatusBadge.textContent = 'Yakunlandi';
  showToast('Test natijasi saqlandi va avtomatik baholandi.');
}

function tryInitFirebase() {
  if (typeof firebase === 'undefined' || typeof firebaseConfig === 'undefined') {
    els.storageBadge.textContent = 'Offline rejim';
    return;
  }

  try {
    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    cloud.db = firebase.firestore();
    cloud.enabled = true;
    els.storageBadge.textContent = 'Bulut tayyor';
    els.storageBadge.classList.add('online');
  } catch (error) {
    console.error('Firebase init error', error);
    els.storageBadge.textContent = 'Offline rejim';
  }
}

function syncToCloud() {
  if (!cloud.enabled || !cloud.db) {
    showToast('Firebase ulanmagan. Avval firebase-config.js sozlang.');
    return;
  }

  const payload = {
    updatedAt: new Date().toISOString(),
    records: loadRecords(),
    submissions: loadSubmissions(),
    teacher: getCurrentTeacher()?.username || null
  };

  cloud.db.collection(cloud.collection).doc('latest').set(payload)
    .then(() => showToast('Ma’lumotlar bulutga sinxronlandi.'))
    .catch(error => {
      console.error(error);
      showToast('Bulutga sinxronlashda xatolik yuz berdi.');
    });
}

function bindEvents() {
  els.showTeacherPanelBtn.addEventListener('click', () => showPanel('teacher'));
  els.showStudentPanelBtn.addEventListener('click', () => showPanel('student'));

  els.loginForm.addEventListener('submit', login);
  els.logoutBtn.addEventListener('click', logout);
  els.openPasswordModalBtn.addEventListener('click', openPasswordModal);
  els.closePasswordModalBtn.addEventListener('click', closePasswordModal);
  els.passwordForm.addEventListener('submit', updatePassword);
  els.passwordModal.addEventListener('click', event => {
    if (event.target === els.passwordModal) closePasswordModal();
  });

  els.form.addEventListener('submit', saveRecord);
  els.calculateBtn.addEventListener('click', calculatePreview);
  els.resetFormBtn.addEventListener('click', resetForm);
  els.seedDemoBtn.addEventListener('click', seedDemoData);
  els.exportCsvBtn.addEventListener('click', exportCSV);
  els.exportJsonBtn.addEventListener('click', exportJSON);
  els.importJsonInput.addEventListener('change', importJSON);
  els.clearAllBtn.addEventListener('click', clearAll);
  els.resetFiltersBtn.addEventListener('click', resetFilters);
  els.syncBtn.addEventListener('click', syncToCloud);

  els.studentTestMetaForm.addEventListener('submit', startStudentTest);
  els.studentTestForm.addEventListener('submit', submitStudentTest);
  els.resetStudentTestBtn.addEventListener('click', resetStudentTest);

  [els.searchInput, els.groupFilter, els.subjectFilter, els.categoryFilter, els.sortSelect].forEach(input => {
    input.addEventListener('input', refreshUI);
    input.addEventListener('change', refreshUI);
  });
}

function initDefaults() {
  loadTeachers();
  els.recordDate.value = todayValue();
  resetForm();
  resetStudentTest();
}

function init() {
  initDefaults();
  bindEvents();
  tryInitFirebase();
  ensureSession();
  refreshUI();
  showPanel('teacher');
}

document.addEventListener('DOMContentLoaded', init);
