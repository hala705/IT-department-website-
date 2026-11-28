/* =========================================================
   data.js — ALL website data lives here
   ---------------------------------------------------------
   HOW TO ADD A NEW DOCTOR:
   1) Copy one object inside the doctors array
   2) Paste it at the end (before the closing ])
   3) Fill only fields you know; leave unknown fields as ""
      or omit them — the UI hides empty fields.

   HOW TO ADD OFFICE HOURS later:
   Set day, time, and/or location on a doctor (or in
   officeHours). The schedule page shows them when present.

   DEMO - replace: any entry with isDemo: true is seeded
   demo-only data (not real staff). Replace or remove later.
   ========================================================= */

/* Academic titles used in filters */
const TITLES = ["أستاذ مساعد", "مدرس", "معيد"];

/* Specializations — empty; filter hides itself when unused */
const SPECIALIZATIONS = [];

/*
  Full schedule / PDF URL
  No verified schedule file or URL was found in the project
  (assets/schedule-level2.pdf is missing). Leave empty so
  the UI does not invent a broken public link for midterm news.
  Keep the existing schedule.html PDF button as-is separately.
*/
const SCHEDULE_URL = "";

/* Program facts used on Home / About */
const programInfo = {
  name: "برنامج تقنية المعلومات – كلية العلوم – جامعة المنيا",
  decree: "القرار الوزاري رقم 1381 بتاريخ 6/4/2017",
  startYear: 2017,
  creditHours: 132,
  coordinator: "أ.د.م. إيناس الجلداوي",
  careerPaths: [
    "Database Administrator",
    "Software Developer",
    "System Analyst",
    "Computer Network Architect",
    "Web Developer"
  ],
  admission:
    "يقبل البرنامج الطلاب الحاصلين على الثانوية العامة المصرية (علمي علوم / علمي رياضة) أو ما يعادلها من الشهادات العربية والأجنبية، وفقاً لقواعد القبول بكلية العلوم عن طريق مكتب التنسيق."
};

/* ---------------------------------------------------------
   DOCTORS
   Order: طارق عبدالحفيظ first (highlighted), then others.
   Titles are existing site data — not independently verified.
   Empty strings = field omitted in the UI (no placeholder text).
   --------------------------------------------------------- */
const doctors = [
  {
    id: 1,
    name: "د. طارق عبدالحفيظ",
    title: "مدرس",
    role: "رئيس قسم علوم الحاسب",
    highlight: true,
    badge: "رئيس قسم علوم الحاسب",
    summary: "رئيس قسم علوم الحاسب",
    specialization: "",
    email: "",
    bio: "",
    courses: ["مقدمة في الويب (IT201)"],
    research: [],
    /* Optional office hours — fill later when known */
    officeDay: "",
    officeTime: "",
    officeLocation: "",
    photo: "",
    isDemo: false
  },
  {
    id: 2,
    name: "أ.د.م. إيناس الجلداوي",
    title: "أستاذ مساعد",
    role: "منسق البرنامج",
    highlight: false,
    badge: "منسق البرنامج",
    summary: "منسق البرنامج",
    specialization: "",
    email: "",
    bio: "",
    courses: [],
    research: [],
    officeDay: "",
    officeTime: "",
    officeLocation: "",
    photo: "",
    isDemo: false
  },
  {
    id: 3,
    name: "أ.م.د. أحمد عمر",
    title: "أستاذ مساعد",
    role: "",
    highlight: false,
    badge: "",
    summary: "عضو هيئة التدريس بالبرنامج",
    specialization: "",
    email: "",
    bio: "",
    courses: ["مقدمة في قواعد البيانات (IT205)"],
    research: [],
    officeDay: "",
    officeTime: "",
    officeLocation: "",
    photo: "",
    isDemo: false
  },
  {
    id: 4,
    name: "د. هبة حمدي",
    title: "مدرس",
    role: "",
    highlight: false,
    badge: "",
    summary: "عضو هيئة التدريس بالبرنامج",
    specialization: "",
    email: "",
    bio: "",
    courses: ["أساسيات التحليل العددي (MATH203)"],
    research: [],
    officeDay: "",
    officeTime: "",
    officeLocation: "",
    photo: "",
    isDemo: false
  },
  {
    id: 5,
    name: "د. سمية",
    title: "مدرس",
    role: "",
    highlight: false,
    badge: "",
    summary: "عضو هيئة التدريس بالبرنامج",
    specialization: "",
    email: "",
    bio: "",
    courses: ["إلكترونيات رقمية (PHYS201) — مجموعات 4–7"],
    research: [],
    officeDay: "",
    officeTime: "",
    officeLocation: "",
    photo: "",
    isDemo: false
  },
  {
    id: 6,
    name: "د. علي عبدالحليم",
    title: "مدرس",
    role: "",
    highlight: false,
    badge: "",
    summary: "عضو هيئة التدريس بالبرنامج",
    specialization: "",
    email: "",
    bio: "",
    courses: ["إلكترونيات رقمية (PHYS201) — مجموعات 1–3"],
    research: [],
    officeDay: "",
    officeTime: "",
    officeLocation: "",
    photo: "",
    isDemo: false
  },
  {
    id: 7,
    name: "د. أحمد حمدي",
    title: "مدرس",
    role: "",
    highlight: false,
    badge: "",
    summary: "عضو هيئة التدريس بالبرنامج",
    specialization: "",
    email: "",
    bio: "",
    courses: ["أساسيات البرمجة (IT203)"],
    research: [],
    officeDay: "",
    officeTime: "",
    officeLocation: "",
    photo: "",
    isDemo: false
  },
  {
    id: 8,
    name: "د. بلال",
    title: "مدرس",
    role: "",
    highlight: false,
    badge: "",
    summary: "عضو هيئة التدريس بالبرنامج",
    specialization: "",
    email: "",
    bio: "",
    courses: ["أساسيات التكنولوجيا الرقمية (IT202)"],
    research: [],
    officeDay: "",
    officeTime: "",
    officeLocation: "",
    photo: "",
    isDemo: false
  },

  /* =======================================================
     DEMO - replace
     Demo-only teaching assistants so the "معيد" filter is
     not empty. These are NOT real staff. Do not treat as
     official. Replace or delete when real معيد data exists.
     ======================================================= */
  {
    id: 901,
    name: "معيد (نموذج 1)",
    title: "معيد",
    role: "",
    highlight: false,
    badge: "",
    summary: "عضو هيئة التدريس بالبرنامج",
    specialization: "",
    email: "",
    bio: "",
    courses: [],
    research: [],
    officeDay: "",
    officeTime: "",
    officeLocation: "",
    photo: "",
    isDemo: true
  },
  {
    id: 902,
    name: "معيد (نموذج 2)",
    title: "معيد",
    role: "",
    highlight: false,
    badge: "",
    summary: "عضو هيئة التدريس بالبرنامج",
    specialization: "",
    email: "",
    bio: "",
    courses: [],
    research: [],
    officeDay: "",
    officeTime: "",
    officeLocation: "",
    photo: "",
    isDemo: true
  },
  {
    id: 903,
    name: "معيد (نموذج 3)",
    title: "معيد",
    role: "",
    highlight: false,
    badge: "",
    summary: "عضو هيئة التدريس بالبرنامج",
    specialization: "",
    email: "",
    bio: "",
    courses: [],
    research: [],
    officeDay: "",
    officeTime: "",
    officeLocation: "",
    photo: "",
    isDemo: true
  }
];

/* ---------------------------------------------------------
   COURSES — all levels in one array; filter by year
   Level 2 rows: EXAMPLE DATA, UNCONFIRMED — keep until owner
   confirms; do not present as official curriculum in UI copy.
   "إيناس الهنداوي" spelling differs from "إيناس الجلداوي"
   on the staff page — do NOT merge. Spelling to be confirmed
   by owner.
   --------------------------------------------------------- */
const courses = [
  /* ---- Level 1 ---- */
  {
    id: 101,
    name: "فيزياء عامة 1",
    code: "Phys101",
    hours: "",
    year: 1,
    semester: 1,
    doctor: "د. وجيدة / د. مجدي فرغل",
    hall: "مدرج 2",
    notes: "",
    confirmed: true
  },
  {
    id: 102,
    name: "رياضيات 1",
    code: "Math101",
    hours: "",
    year: 1,
    semester: 1,
    doctor: "د. هدى عبدالرحمن",
    hall: "مدرج 3",
    notes: "مج 1 / مج 2",
    confirmed: true
  },
  {
    id: 103,
    name: "اللغة الإنجليزية",
    code: "U01",
    hours: "",
    year: 1,
    semester: 1,
    doctor: "د. نهال",
    hall: "قاعة 4",
    notes: "",
    confirmed: true
  },
  {
    id: 104,
    name: "كيمياء عامة 1",
    code: "Chem101",
    hours: "",
    year: 1,
    semester: 1,
    doctor: "أ.د. جمال سليم",
    hall: "قاعة 4",
    notes: "",
    confirmed: true
  },
  {
    id: 105,
    name: "حاسب 1",
    code: "Comp101",
    hours: "",
    year: 1,
    semester: 1,
    doctor: "د. ندى حسين",
    hall: "قاعة 2",
    notes: "",
    confirmed: true
  },
  {
    id: 106,
    name: "حقوق الإنسان",
    code: "U02",
    hours: "",
    year: 1,
    semester: 1,
    doctor: "أ.د. حسام",
    hall: "مدرج 4",
    notes: "مج 2",
    confirmed: true
  },
  {
    id: 107,
    name: "ثقافة بيئية",
    code: "U05",
    hours: "",
    year: 1,
    semester: 1,
    doctor: "أ.د. شحطة / أ.د. محمد عبدالرحمن",
    hall: "مدرج 3",
    notes: "مج 1 / مج 2",
    confirmed: true
  },

  /* ---- Level 2 — EXAMPLE DATA, UNCONFIRMED ---- */
  {
    id: 1,
    name: "أساسيات التحليل العددي",
    code: "MATH203",
    hours: 3,
    year: 2,
    semester: 1,
    doctor: "د. هبة حمدي",
    hall: "قاعة 2",
    notes: "تمارين: قاعة 204 / قاعة 103 / مدرج 5",
    confirmed: false
  },
  {
    id: 2,
    name: "مقدمة في قواعد البيانات",
    code: "IT205",
    hours: 3,
    year: 2,
    semester: 1,
    doctor: "أ.م.د. أحمد عمر",
    hall: "قاعة 2",
    notes: "",
    confirmed: false
  },
  {
    id: 3,
    name: "إلكترونيات رقمية",
    code: "PHYS201",
    hours: 3,
    year: 2,
    semester: 1,
    doctor: "د. سمية / د. علي عبدالحليم",
    hall: "قاعة 1",
    notes: "د. سمية (مجموعات 4–7) — د. علي عبدالحليم (مجموعات 1–3)",
    confirmed: false
  },
  {
    id: 4,
    name: "مقدمة في الويب",
    code: "IT201",
    hours: 3,
    year: 2,
    semester: 1,
    doctor: "د. طارق عبدالحفيظ",
    hall: "قاعة 3",
    notes: "",
    confirmed: false
  },
  {
    id: 5,
    name: "أساسيات البرمجة",
    code: "IT203",
    hours: 3,
    year: 2,
    semester: 1,
    doctor: "د. أحمد حمدي",
    hall: "قاعة 3",
    notes: "",
    confirmed: false
  },
  {
    id: 6,
    name: "أساسيات التكنولوجيا الرقمية",
    code: "IT202",
    hours: 3,
    year: 2,
    semester: 1,
    doctor: "د. بلال",
    hall: "قاعة 2",
    notes: "",
    confirmed: false
  },

  /* ---- Level 3 ---- */
  /* spelling to be confirmed by owner: إيناس الهنداوي ≠ إيناس الجلداوي */
  {
    id: 301,
    name: "تطوير البرمجيات التطبيقية",
    code: "IT301",
    hours: "",
    year: 3,
    semester: 1,
    doctor: "د. سارة دكروري",
    hall: "قاعة 3",
    notes: "",
    confirmed: true
  },
  {
    id: 302,
    name: "تحليل وتصميم النظم",
    code: "IT302",
    hours: "",
    year: 3,
    semester: 1,
    doctor: "د. محمد مسعود",
    hall: "قاعة 2",
    notes: "",
    confirmed: true
  },
  {
    id: 303,
    name: "نظم التشغيل",
    code: "IT303",
    hours: "",
    year: 3,
    semester: 1,
    doctor: "د. علي",
    hall: "قاعة 2",
    notes: "",
    confirmed: true
  },
  {
    id: 304,
    name: "تصميم قواعد البيانات",
    code: "IT304",
    hours: "",
    year: 3,
    semester: 1,
    doctor: "أ.م.د. إيناس الهنداوي",
    hall: "قاعة 4",
    notes: "",
    confirmed: true
  },
  {
    id: 351,
    name: "تطوير الويب متقدم",
    code: "IT351",
    hours: "",
    year: 3,
    semester: 1,
    doctor: "د. فاطمة",
    hall: "قاعة 3 / قاعة 1",
    notes: "",
    confirmed: true
  },

  /* ---- Level 4 ---- */
  /* spelling to be confirmed by owner: إيناس الهنداوي ≠ إيناس الجلداوي */
  {
    id: 401,
    name: "مشروع هندسة البرمجيات (1)",
    code: "IT401",
    hours: "",
    year: 4,
    semester: 1,
    doctor: "أ.م.د. إيناس الهنداوي",
    hall: "مدرج 2",
    notes: "",
    confirmed: true
  },
  {
    id: 456,
    name: "الاتصالات اللاسلكية والمحمولة",
    code: "IT456",
    hours: "",
    year: 4,
    semester: 1,
    doctor: "د. علاء محمد زكي",
    hall: "Lecture Room 1",
    notes: "",
    confirmed: true
  },
  {
    id: 461,
    name: "أمن المعلومات",
    code: "IT461",
    hours: "",
    year: 4,
    semester: 1,
    doctor: "د. أحمد ربيع",
    hall: "Lecture Room 1",
    notes: "",
    confirmed: true
  },
  {
    id: 462,
    name: "إدارة مشاريع البرمجيات",
    code: "IT462",
    hours: "",
    year: 4,
    semester: 1,
    doctor: "أ.د. محب رمزي عزمي",
    hall: "Lecture Room 1",
    notes: "",
    confirmed: true
  },
  {
    id: 463,
    name: "الذكاء الاصطناعي والروبوتات",
    code: "IT463",
    hours: "",
    year: 4,
    semester: 1,
    doctor: "د. عثمان",
    hall: "Lecture Room 1",
    notes: "",
    confirmed: true
  },
  {
    id: 468,
    name: "معالجة صور",
    code: "IT468",
    hours: "",
    year: 4,
    semester: 1,
    doctor: "أ.م.د. إيناس الهنداوي",
    hall: "Lecture Room 1",
    notes: "",
    confirmed: true
  }
];

/* ---------------------------------------------------------
   NEWS — editable fields in one place
   date: leave "" to hide the date line
   link / linkLabel: leave "" to hide the button
   --------------------------------------------------------- */
const news = [
  {
    id: 1,
    title: "مواعيد امتحانات الميدتيرم",
    /* date: fill when known (YYYY-MM-DD). Empty = date line hidden */
    date: "",
    category: "امتحانات",
    /* When SCHEDULE_URL or link is set, a button appears under the text */
    text: "يرجى مراجعة جدول الامتحانات من الرابط التالي",
    link: "",
    linkLabel: "جدول الامتحانات"
  },
  {
    id: 2,
    title: "بدء الدراسة للعام الجامعي 2026/2027",
    date: "2026-09-15",
    category: "إعلانات",
    text: "يعلن برنامج تقنية المعلومات عن بدء الدراسة وفق الجداول المعلنة.",
    link: "",
    linkLabel: ""
  },
  {
    id: 3,
    title: "تنويه بخصوص مجموعات العملي",
    date: "2026-09-08",
    category: "إعلانات",
    text: "مجموعات العملي من 1 إلى 7 وتُعقد في Lab 1 / Lab 2 / معمل 1 / معمل 2 / معمل 4.",
    link: "",
    linkLabel: ""
  }
];

/*
  Tuition fees block — editable in one place.
  Leave amount / deadline empty until known; UI hides empty fields.
  Do NOT invent amounts or deadlines.
*/
const tuitionFees = {
  title: "المصروفات الدراسية",
  amount: "",
  deadline: "",
  text: "تفاصيل المصروفات الدراسية وموعد السداد تُحدَّث من هنا عند توفرها."
};

/* ---------------------------------------------------------
   LECTURE SCHEDULE — Level 2 weekly slots only (day/time known)
   Levels 1/3/4 use course list (lecturer + room) without times.
   --------------------------------------------------------- */
const schedule = [
  {
    id: 1,
    year: 2,
    day: "الأحد",
    time: "11:00 – 13:00",
    course: "أساسيات التحليل العددي (MATH203)",
    doctor: "د. هبة حمدي",
    hall: "قاعة 2",
    notes: "مجموعات 4–7"
  },
  {
    id: 2,
    year: 2,
    day: "الأحد",
    time: "12:00 – 14:00",
    course: "أساسيات التحليل العددي (MATH203)",
    doctor: "د. هبة حمدي",
    hall: "قاعة 2",
    notes: "مجموعات 1–3"
  },
  {
    id: 3,
    year: 2,
    day: "الاثنين",
    time: "12:00 – 14:00",
    course: "مقدمة في قواعد البيانات (IT205)",
    doctor: "أ.م.د. أحمد عمر",
    hall: "قاعة 2",
    notes: ""
  },
  {
    id: 4,
    year: 2,
    day: "الاثنين",
    time: "15:00 – 17:00",
    course: "إلكترونيات رقمية (PHYS201)",
    doctor: "د. سمية",
    hall: "قاعة 1",
    notes: "مجموعات 4–7"
  },
  {
    id: 5,
    year: 2,
    day: "الاثنين",
    time: "17:00 – 19:00",
    course: "إلكترونيات رقمية (PHYS201)",
    doctor: "د. علي عبدالحليم",
    hall: "قاعة 1",
    notes: "مجموعات 1–3"
  },
  {
    id: 6,
    year: 2,
    day: "الثلاثاء",
    time: "",
    course: "جلسات عملي (معامل)",
    doctor: "",
    hall: "Lab 1 / Lab 2 / معمل 1 / معمل 2 / معمل 4",
    notes: "اليوم مخصص للعملي"
  },
  {
    id: 7,
    year: 2,
    day: "الأربعاء",
    time: "11:00 – 13:00",
    course: "مقدمة في الويب (IT201)",
    doctor: "د. طارق عبدالحفيظ",
    hall: "قاعة 3",
    notes: ""
  },
  {
    id: 8,
    year: 2,
    day: "الخميس",
    time: "12:00 – 14:00",
    course: "أساسيات البرمجة (IT203)",
    doctor: "د. أحمد حمدي",
    hall: "قاعة 3",
    notes: ""
  },
  {
    id: 9,
    year: 2,
    day: "الخميس",
    time: "14:00 – 16:00",
    course: "أساسيات التكنولوجيا الرقمية (IT202)",
    doctor: "د. بلال",
    hall: "قاعة 2",
    notes: ""
  }
];

/*
  OFFICE HOURS — structured for later fill-in.
  Only rows/fields with real values are shown.
  When day/time/location are empty, the page lists the name
  with a neutral contact note (no invented hours).
*/
const officeHours = doctors
  .filter(function (d) {
    return !d.isDemo;
  })
  .map(function (doctor, index) {
    return {
      id: index + 1,
      doctorId: doctor.id,
      doctor: doctor.name,
      day: doctor.officeDay || "",
      time: doctor.officeTime || "",
      office: doctor.officeLocation || ""
    };
  });

/* Stats for home counters (real staff only, exclude demo) */
const siteStats = {
  creditHours: 132,
  foundedYear: 2017,
  doctors: doctors.filter(function (d) {
    return !d.isDemo;
  }).length
};
