/* =====================================================================
   MARKTEX — الملف ده هو المكان الوحيد اللي تعدّل فيه
   كل رقم أو اسم أو سعر أو رقم تواصل في الموقع بيتقرأ من هنا.
   أي خانة سايبها "" هتظهر في الموقع بشكل واضح [TOKEN] بلون أصفر
   عشان تفتكر إنها لسه محتاجة تعبئة. لما تحط القيمة، الشكل ده بيروح لوحده.

   أي خانة تقدر تكتبها نص واحد ("48 hours")، أو تكتب نسخة لكل لغة:
   TURNAROUND: { en: "48 hours", ar: "48 ساعة" }
   ===================================================================== */

const CONFIG = {
  /* ---- التواصل ---------------------------------------------------- */
  // رقم واتساب الشركة بالصيغة الدولية، أرقام بس، من غير + ولا مسافات
  // مثال: "9665XXXXXXXX" أو "9715XXXXXXXX"
  WHATSAPP: "+201154061706",
  // إيميل الشركة
  EMAIL: "",
  // صفحة لينكدإن الشركة (رابط كامل)
  LINKEDIN_URL: "",

  /* ---- الأسعار ---------------------------------------------------- */
  // الأسعار: أرقام بس
  PRICE_1: "", // باقة CV Rebuild
  PRICE_2: "", // باقة CV + Target Role
  PRICE_3: "", // باقة Gulf Job Pack
  // العملة، مثال: "USD"
  CURRENCY: "",
  /* ---- الفورم ------------------------------------------------ */
  // لينك فورم Tally بالعربي (من Share → Copy link). سيبها فاضية لو لسه مش جاهز:
  // الموقع هيستخدم الفورم المدمج اللي بيبني رسالة واتساب/إيميل كاملة.
  FORM_URL: "",
  // لو عملت نسخة إنجليزية منفصلة من الفورم، حط لينكها هنا.
  // بيظهر لما الزائر يبدّل للإنجليزي. (الفورم الأساسي المفروض عربي RTL.)
  FORM_URL_EN: "",

  /* ---- مدد ووعود الخدمة ------------------------------------------- */
  // مهم: القيمتين دول بيتحطوا جوه جملة جاهزة فيها "خلال" و "within"،
  // فاكتب المدة بس من غير "خلال" ولا "within" (مثال: "يوم واحد" / "1 day")
  // عشان الجملة متطلعش "التسليم خلال خلال يوم".
  // مدة التسليم
  TURNAROUND: { ar: "يوم واحد", en: "1 day" },
  // مدة الرد على رسايل واتساب
  REPLY_TIME: { ar: "دقائق من إرسال الطلب", en: "minutes of your request" },
  // عدد التعديلات المجانية في كل باقة
  REVISIONS_1: "",
  REVISIONS_2: "",
  REVISIONS_3: "",
  // عدد النسخ الموجهة في باقة Gulf Job Pack
  CV_VERSIONS: "",

  /* ---- بيانات قانونية --------------------------------------------- */
  // الاسم القانوني للشركة زي ما هو مكتوب في السجل
  COMPANY_LEGAL_NAME: "",
  // سياسة الخصوصية في سطر واحد (مين بيشوف السيفي وإيه اللي بيحصل فيه)
  DATA_POLICY: "",
};

/* =====================================================================
   الترجمة الإنجليزية — بتظهر لما الزائر يدوس "English".
   النص العربي الأساسي جوه index.html (الموقع عربي أول).
   ===================================================================== */

const I18N_EN = {
  "meta.title": "Marktex — ATS CV editing for Gulf job markets",
  "meta.desc": "Marktex rebuilds your CV in a clean, ATS-readable format and aligns it with the job you want. Arabic and English, Word and PDF, for Saudi Arabia and the UAE.",
  "nav.service": "Service",
  "nav.how": "How it works",
  "nav.pricing": "Packages",
  "nav.faq": "FAQ",
  "nav.cta": "Get a free CV check",
  "hero.badge": "ATS CV editing for Gulf job markets",
  "hero.title": "Your CV has to pass the software before a recruiter ever sees it.",
  "hero.sub": "Marktex rebuilds your CV in a clean, ATS-readable format and lines it up with the job you're applying for. Edited by a human, delivered as Word and PDF, in Arabic or English.",
  "hero.cta1": "Send your CV on WhatsApp",
  "hero.cta2": "See packages",
  "hero.micro": "Built for Saudi and UAE hiring · delivery within [TURNAROUND] · we are not a recruitment agency",
  "demo.label": "What the software actually reads",
  "hero.strip1": "Arabic and English CVs",
  "hero.strip2": "Word and PDF files",
  "hero.strip3": "A human editor, not a template dump",
  "hero.strip4": "Gulf hiring formats",
  "why.kicker": "The problem",
  "why.title": "Most CVs are rejected before a person opens them.",
  "why.lead": "Large employers in the Gulf filter applications with applicant tracking systems. Those systems read plain, structured text. A CV built in a designed template often reaches them as broken fragments.",
  "why.c1t": "Layout breaks the parse",
  "why.c1d": "Two columns, tables, text boxes and icons get read in the wrong order, or dropped. What lands on the recruiter's screen is scrambled text.",
  "why.c2t": "The keywords never appear",
  "why.c2d": "If the ad says \"cost control\" and your CV says \"budget management\", the filter may never surface you at all.",
  "why.c3t": "Unfamiliar headings",
  "why.c3d": "A section titled \"My Journey\" means nothing to a parser. It looks for Experience, Education and Skills.",
  "how.kicker": "How it works",
  "how.title": "Three steps from your old CV to a clean one.",
  "how.s1t": "Send your CV and the job ad",
  "how.s1d": "Send your current CV in any format, plus the job ad or the role you're targeting. If you have two or three ads for the same role, send them all.",
  "how.s2t": "We rebuild and align",
  "how.s2d": "A human editor rebuilds it as a single-column, parser-safe document, then matches your real experience to the language of the job ad.",
  "how.s3t": "You review, we adjust",
  "how.s3d": "You get a Word file and a PDF, and you tell us what to change. Free revisions per package are listed below.",
  "ba.kicker": "Before and after",
  "ba.title": "Same experience. Different machine.",
  "ba.lead": "A sample of what changes. The text below is fictional, used to show the format only.",
  "ba.before": "Before",
  "ba.beforeNote": "What the software reads: sections interleaved, order lost, keywords missing.",
  "ba.after": "After",
  "ba.afterNote": "What the software reads: every section in place, the ad's keywords present.",
  "ba.disclaimer": "These samples are for illustration only. Real client CVs are never used in our marketing.",
  "price.kicker": "Packages",
  "price.title": "Pick the level of help you need.",
  "price.lead": "Prices are in [CURRENCY]. Nothing is charged on this site: we agree the scope and the price with you on WhatsApp first.",
  "p1.desc": "One CV, rebuilt to be read by software.",
  "p1.f1": "Single-column, ATS-safe layout",
  "p1.f2": "Standard headings and date format",
  "p1.f3": "Word and PDF files",
  "p1.f4": "Free revisions: [REVISIONS_1]",
  "p1.f5": "Arabic or English",
  "p.cta": "Choose this package",
  "price.rec": "Recommended",
  "p2.desc": "Rebuilt and aligned to the job you're going for.",
  "p2.f1": "Everything in CV Rebuild",
  "p2.f2": "Keywords aligned to one job ad",
  "p2.f3": "Summary and bullets rewritten",
  "p2.f4": "Cover letter in the same format",
  "p2.f5": "Free revisions: [REVISIONS_2]",
  "p3.desc": "For an active search across several roles.",
  "p3.f1": "Everything in CV + Target Role",
  "p3.f2": "Versions for different roles: [CV_VERSIONS]",
  "p3.f3": "LinkedIn profile rewrite",
  "p3.f4": "Priority delivery",
  "p3.f5": "Free revisions: [REVISIONS_3]",
  "price.note": "Prices are one-time. You confirm the scope on WhatsApp first, and payment is arranged there afterwards. This site never takes a payment.",
  "no.kicker": "Straight answer",
  "no.title": "What we don't promise",
  "no.1t": "Interviews or offers",
  "no.1d": "We fix the document. Hiring decisions belong to employers.",
  "no.2t": "A specific ATS score",
  "no.2d": "Every company runs different software with different settings. Nobody can promise a number.",
  "no.3t": "Experience you don't have",
  "no.3d": "We rewrite and reframe what you actually did. We won't invent a job, a title or a number.",
  "no.4t": "Applying for you",
  "no.4d": "Marktex is a CV editing service, not a recruiter or a visa agent. You send the applications.",
  "faq.kicker": "FAQ",
  "faq.title": "Questions that come up.",
  "faq.q1": "What is an ATS?",
  "faq.a1": "Applicant tracking software employers use to collect and filter applications. It reads your CV as text, pulls out your details and scores the match against the job ad. Most large employers in Saudi Arabia and the UAE use one.",
  "faq.q2": "Will my CV pass every ATS?",
  "faq.a2": "Nobody can promise that. What we can do is remove the formatting that breaks parsing and use the language of the job ad where it's true for you. That's the part you control.",
  "faq.q3": "Do you work in Arabic as well as English?",
  "faq.a3": "Yes. Arabic CVs are laid out for right-to-left reading with the same clean structure, and a bilingual CV is delivered as two clean documents rather than one crowded one.",
  "faq.q4": "How long does it take?",
  "faq.a4": "[TURNAROUND] from the moment we have your CV and the job ad.",
  "faq.q5": "What do you need from me?",
  "faq.a5": "Your current CV in any format, the job ad or the role and country you're targeting, and a WhatsApp number. If you want your LinkedIn profile rewritten, send the link.",
  "faq.q6": "How does payment work?",
  "faq.a6": "Prices are in [CURRENCY]. We agree the scope and the price on WhatsApp first, then arrange payment with you directly. Nothing is charged on this site and there is no card form here.",
  "faq.q7": "Who sees my CV?",
  "faq.a7": "Only the editor working on your file. [DATA_POLICY]",
  "req.kicker": "Request",
  "req.title": "Send your CV for a free check",
  "req.lead": "Fill in the request and we get everything we need: your details, your CV, the job ad and the package you want.",
  "req.hostedTitle": "Request form",
  "req.hostedLead": "Takes about two minutes. You can attach your CV file, paste the job ad and pick a package in the same form.",
  "req.hostedOpen": "Open the form in a new tab",
  "req.hostedWa": "Or message us on WhatsApp",
  "req.hostedFallback": "Form not loading? Open it in a new tab, or message us on WhatsApp.",
  "req.package": "Package",
  "req.pkgAny": "Not sure yet",
  "req.pkgAny2": "Tell me what fits",
  "req.name": "Full name",
  "req.wa": "WhatsApp number",
  "req.email": "Email (optional)",
  "req.role": "Target role",
  "req.country": "Applying in",
  "req.c1": "Saudi Arabia",
  "req.c2": "UAE",
  "req.c3": "Qatar",
  "req.c4": "Kuwait",
  "req.c5": "Bahrain",
  "req.c6": "Oman",
  "req.c7": "Other",
  "req.cvlang": "CV language",
  "req.l1": "English",
  "req.l2": "Arabic",
  "req.l3": "Both",
  "req.ad": "Job ad link or text (optional)",
  "req.cv": "Paste your CV text (optional)",
  "req.cvNote": "This page can't upload files. Your CV file goes on WhatsApp or by email right after you send the message, and the pasted text is only a head start.",
  "req.notes": "Anything else? (optional)",
  "req.ccLabel": "Country code",
  "req.errPhone": "That number looks incomplete. Write it without the country code, e.g. 05x xxx xxxx.",
  "req.err": "Please add your name, WhatsApp number and the role you're targeting.",
  "req.submit": "Build my request",
  "req.note": "We usually reply within [REPLY_TIME].",
  "req.sumTitle": "Your request",
  "req.sumPlan": "Package",
  "req.sumPrice": "Price",
  "req.sumSteps": "Next steps",
  "req.next1": "Send the message. Attach your CV file in the same chat.",
  "req.hostedStep1": "Fill in the form and attach your CV file there.",
  "req.next2": "We confirm the scope and the price with you.",
  "req.next3": "Delivery within [TURNAROUND] of confirming the request.",
  "req.payNote": "Nothing is charged on this site. We agree the scope and price on WhatsApp, then you pay directly.",
  "req.ready": "Your message is ready",
  "req.readyLead": "Send it on WhatsApp or by email, then attach your CV file in the same place. Everything you typed is already in the message.",
  "req.sendWa": "Open WhatsApp",
  "req.sendMail": "Send by email",
  "req.copyBtn": "Copy message",
  "req.notready": "This form isn't connected yet: the company WhatsApp number and email are still placeholders. Your message is ready above, copy it and send it from your own account.",
  "req.back": "Edit the request",
  "foot.tag": "ATS-friendly CV editing for Gulf job markets.",
  "foot.service": "Service",
  "foot.contact": "Contact",
  "foot.wa": "WhatsApp [WHATSAPP]",
  "foot.mail": "[EMAIL]",
  "foot.li": "LinkedIn",
  "foot.legal": "Legal",
  "foot.legalName": "Registered name: [COMPANY_LEGAL_NAME]",
  "foot.disclaimer": "Marktex is an independent CV editing service. We are not a recruitment agency, we don't submit applications for you, and we don't promise interviews or job offers.",
  "foot.rights": "© 2026 Marktex. All rights reserved.",
  "req.namePh": "Your name as it appears on the CV",
  "req.waPh": "05x xxx xxxx",
  "req.emailPh": "name@example.com",
  "req.rolePh": "e.g. Procurement Officer",
  "req.adPh": "Paste the job link, or the text of the ad",
  "req.cvPh": "You can paste the text here to save a step, or just send the file on WhatsApp after this.",
  "req.notesPh": "Deadline, interview date, anything we should know",
};

/* =====================================================================
   أسماء الباقات — المصدر الوحيد للاسم.
   الاسم هنا هو اللي بيظهر في كروت الباقات، وفي ملخص الطلب،
   وفي الرسالة اللي بتوصل على واتساب. عدّله هنا وبس.
   ===================================================================== */

const PACKAGES = {
  1: { ar: "إعادة بناء السيرة", en: "CV Rebuild" },
  2: { ar: "السيرة + الوظيفة المستهدفة", en: "CV + Target Role" },
  3: { ar: "حزمة البحث في الخليج", en: "Gulf Job Pack" },
};

/* =====================================================================
   نموذج "قبل / بعد" — بيانات وهمية للتوضيح فقط
   نسختين لنفس الشخص الوهمي: عربي (ar) وإنجليزي (en).
   الموقع بيختار النسخة حسب لغة الزائر، والاتجاه بيتبدل معاها.
   ممنوع تحط هنا سيرة عميل حقيقي: النموذج بيظهر لأي زائر.
   ===================================================================== */

const SAMPLE = {
  ar: {
    before: {
      docTitle: "السيرة الذاتية",
      name: "سامي عبد الله",
      meta: [
        "معلومات شخصية: متزوج · الرياض",
        "الهاتف: 05xxxxxxxx",
        "البريد: sami@example.com",
      ],
      sideTitle: "الهوايات",
      side: ["القراءة", "كرة القدم", "السفر"],
      block:
        "خبراتي: عملت في شركة كبيرة في مجال المشتريات لمدة ست سنوات، وكنت مسؤول عن التعاقدات والموردين والميزانية والتقارير الشهرية للإدارة، وأيضًا متابعة المخزون وتقييم أداء الموردين كل ربع سنة.",
      tableTitle: "المهارات",
      table: ["Word", "Excel", "التواصل", "العمل الجماعي", "إدارة الوقت", "القيادة", "التقارير", "البريد الإلكتروني", "الطباعة السريعة"],
      footer: [
        "التعليم: بكالوريوس تجارة، تخرّج 2016",
        "الهدف الوظيفي: الحصول على وظيفة مناسبة في مجال المشتريات",
      ],
      parsed: "سامي، الرياض، الهوايات، المشتريات، 2016، التعاقدات، بكالوريوس، Excel …",
    },
    after: {
      fakeTag: "نموذج وهمي",
      name: "سامي عبد الله",
      role: "أخصائي مشتريات · الرياض، السعودية",
      sections: [
        {
          title: "الملخص",
          text:
            "أخصائي مشتريات بخبرة ست سنوات في سلاسل توريد السلع الاستهلاكية، تشمل ضبط التكاليف والتفاوض مع الموردين وإدارة العقود.",
        },
        {
          title: "الخبرة",
          type: "exp",
          items: [
            {
              title: "أخصائي مشتريات",
              org: "شركة تجارية (نموذج)، الرياض",
              period: "من 2021 إلى الآن",
              bullets: [
                "أدار ضبط التكاليف على مصاريف التغليف، وأعاد التفاوض على عقدين مع الموردين.",
                "أدار المناقصات وتقييم الموردين لمركز التوزيع في الرياض.",
              ],
            },
          ],
        },
        {
          title: "المهارات",
          text: "ضبط التكاليف · التفاوض مع الموردين · إدارة العقود · المناقصات · تخطيط المخزون · SAP",
        },
        {
          title: "التعليم",
          text: "بكالوريوس إدارة أعمال — جامعة (نموذج)، تخرّج 2019",
        },
      ],
      parsed: "البيانات ✓، الخبرة ✓، التعليم ✓، المهارات ✓",
    },
  },

  en: {
    before: {
      docTitle: "Curriculum Vitae",
      name: "Sami Abdullah",
      meta: [
        "Personal: married · Riyadh",
        "Phone: 05xxxxxxxx",
        "Email: sami@example.com",
      ],
      sideTitle: "Hobbies",
      side: ["Reading", "Football", "Travel"],
      block:
        "My experience: I worked at a large company in procurement for six years, and I was responsible for contracts, suppliers, budget and the monthly reports for management, as well as stock follow-up and supplier performance reviews every quarter.",
      tableTitle: "Skills",
      table: ["Word", "Excel", "Communication", "Teamwork", "Time management", "Leadership", "Reporting", "Email", "Fast typing"],
      footer: [
        "Education: BSc Commerce, graduated 2016",
        "Objective: to find a suitable role in procurement",
      ],
      parsed: "Sami, Riyadh, Hobbies, Procurement, 2016, Contracts, BSc, Excel …",
    },
    after: {
      fakeTag: "Sample",
      name: "Sami Abdullah",
      role: "Procurement Officer · Riyadh, Saudi Arabia",
      sections: [
        {
          title: "SUMMARY",
          text:
            "Procurement officer with six years in FMCG supply chains, covering cost control, supplier negotiation and contract management.",
        },
        {
          title: "EXPERIENCE",
          type: "exp",
          items: [
            {
              title: "Procurement Officer",
              org: "Example Trading Co., Riyadh",
              period: "2021 – present",
              bullets: [
                "Ran cost control on packaging spend and renegotiated two supplier contracts.",
                "Managed tenders and supplier evaluation for the Riyadh distribution hub.",
              ],
            },
          ],
        },
        {
          title: "SKILLS",
          text: "Cost control · Supplier negotiation · Contract management · Tenders · Inventory planning · SAP",
        },
        {
          title: "EDUCATION",
          text: "BSc, Business Administration — Example University, 2019",
        },
      ],
      parsed: "Contact ✓, Experience ✓, Education ✓, Skills ✓",
    },
  },
};

/* =====================================================================
   كارت السيفي في أول الصفحة (الهيرو)
   الرسمة كلها CSS، والنص هنا بيتغيّر مع اللغة.
   علامة [[ ]] حوالي الكلمة بتخليها مبروزة بلون الهوية (كلمة مفتاحية).
   ===================================================================== */

const HERO_DOC = {
  ar: {
    initials: "SA",
    name: "سامي عبد الله",
    role: "أخصائي مشتريات · الرياض",
    sections: [
      {
        h: "الخبرة",
        lines: [
          "أدار [[ضبط التكاليف]] على مصاريف التغليف وأعاد [[التفاوض مع الموردين]].",
          "أدار [[المناقصات]] وتقييم الموردين لمركز التوزيع.",
        ],
      },
      {
        h: "المهارات",
        lines: ["[[إدارة العقود]] · [[تخطيط المخزون]] · [[SAP]]"],
      },
      {
        h: "التعليم",
        lines: ["بكالوريوس إدارة أعمال — جامعة (نموذج)، 2019"],
      },
    ],
    read: ["البيانات", "الخبرة", "التعليم", "المهارات"],
  },
  en: {
    initials: "SA",
    name: "Sami Abdullah",
    role: "Procurement Officer · Riyadh",
    sections: [
      {
        h: "Experience",
        lines: [
          "Ran [[cost control]] on packaging spend and [[renegotiated]] supplier contracts.",
          "Managed [[tenders]] and supplier evaluation for the Riyadh hub.",
        ],
      },
      {
        h: "Skills",
        lines: ["[[Contract management]] · [[Inventory planning]] · [[SAP]]"],
      },
      {
        h: "Education",
        lines: ["BSc, Business Administration — 2019"],
      },
    ],
    read: ["Contact", "Experience", "Education", "Skills"],
  },
};

/* =====================================================================
   مفاتيح الدول في خانة رقم الواتساب
   الأول في القائمة هو الافتراضي (السعودية لأن السوق الأساسي خليجي).
   لو عايز تزوّد دولة: ضيف سطر جديد بنفس الشكل، والتاني = مفتاح الدولة.
   ===================================================================== */

const COUNTRIES = [
  { dial: "966", ar: "السعودية", en: "Saudi Arabia" },
  { dial: "971", ar: "الإمارات", en: "UAE" },
  { dial: "965", ar: "الكويت", en: "Kuwait" },
  { dial: "974", ar: "قطر", en: "Qatar" },
  { dial: "973", ar: "البحرين", en: "Bahrain" },
  { dial: "968", ar: "عمان", en: "Oman" },
  { dial: "20", ar: "مصر", en: "Egypt" },
  { dial: "962", ar: "الأردن", en: "Jordan" },
  { dial: "961", ar: "لبنان", en: "Lebanon" },
  { dial: "963", ar: "سوريا", en: "Syria" },
  { dial: "964", ar: "العراق", en: "Iraq" },
  { dial: "970", ar: "فلسطين", en: "Palestine" },
  { dial: "967", ar: "اليمن", en: "Yemen" },
  { dial: "249", ar: "السودان", en: "Sudan" },
  { dial: "218", ar: "ليبيا", en: "Libya" },
  { dial: "216", ar: "تونس", en: "Tunisia" },
  { dial: "213", ar: "الجزائر", en: "Algeria" },
  { dial: "212", ar: "المغرب", en: "Morocco" },
  { dial: "222", ar: "موريتانيا", en: "Mauritania" },
  { dial: "252", ar: "الصومال", en: "Somalia" },
  { dial: "253", ar: "جيبوتي", en: "Djibouti" },
  { dial: "269", ar: "جزر القمر", en: "Comoros" },
];
