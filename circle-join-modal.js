/* ===================================================
   circle-join-modal.js — Elite Circle Join Modal
   Huthaifa Alqeisi Website

   Trigger: any element with [data-join-circle] attribute
   Optional: data-label-en / data-label-ar to pre-select a sector
   =================================================== */

(function () {
  'use strict';

  /* ── i18n ─────────────────────────────────────────── */
  var T = {
    en: {
      tag:          'Join the Network',
      title:        'Request to Join the Jewelry Elite Circle',
      lbl_sector:   'Your Field / Interest',
      ph_sector:    'Select your sector…',
      lbl_name:     'Full Name',
      lbl_phone:    'Phone Number',
      lbl_email:    'Email Address',
      lbl_company:  'Company Name',
      lbl_country:  'Country',
      lbl_files:    'Attach Relevant Documents',
      upload_main:  'Drag files here or',
      upload_click: 'click to browse',
      upload_hint:  'PDF, DOC, DOCX, JPG, PNG — max 10 MB each',
      submit:       'Send Request',
      sending:      'Sending…',
      success:      'Your application has been submitted. Our team will review it and contact you within 24 hours.',
      error:        'Something went wrong. Please try again or contact us directly.',
      err_sector:   'Please select your business sector.',
      err_name:     'Full name is required.',
      err_company:  'Company name is required.',
      err_country:  'Country is required.',
      err_phone:    'Phone number is required.',
      err_email:    'A valid email address is required.',
      lbl_terms:    'I have read and agree to the',
      terms_toggle: 'Terms of Use and Conditions Agreement',
      err_terms:    'You must agree to the Terms and Conditions to proceed.',
      close_aria:   'Close dialog'
    },
    ar: {
      tag:          'انضم إلى الشبكة',
      title:        'اطلب الانضمام إلى نخبة المجوهرات',
      lbl_sector:   'مجال عملك/اهتمامك',
      ph_sector:    'اختر مجالك…',
      lbl_name:     'الاسم الكامل',
      lbl_phone:    'رقم الهاتف',
      lbl_email:    'البريد الإلكتروني',
      lbl_company:  'اسم الشركة',
      lbl_country:  'الدولة',
      lbl_files:    'ارفق وثائق ذات الصلة',
      upload_main:  'اسحب الملفات هنا أو',
      upload_click: 'اضغط للاختيار',
      upload_hint:  'PDF, DOC, DOCX, JPG, PNG — بحد أقصى 10 ميغابايت',
      submit:       'إرسال الطلب',
      sending:      'جاري الإرسال…',
      success:      'تم تقديم طلبك بنجاح. سيقوم فريقنا بمراجعته والتواصل معك خلال ٢٤ ساعة.',
      error:        'حدث خطأ ما. يرجى المحاولة مجدداً أو التواصل معنا مباشرة.',
      err_sector:   'يرجى اختيار مجال عملك.',
      err_name:     'الاسم الكامل مطلوب.',
      err_company:  'اسم الشركة مطلوب.',
      err_country:  'الدولة مطلوبة.',
      err_phone:    'رقم الهاتف مطلوب.',
      err_email:    'بريد إلكتروني صحيح مطلوب.',
      lbl_terms:    'لقد اطلعت وأوافق على',
      terms_toggle: 'اتفاقية الاستخدام والشروط والأحكام',
      err_terms:    'يجب الموافقة على الشروط والأحكام للمتابعة.',
      close_aria:   'إغلاق النافذة'
    }
  };

  /* ── 16 Sectors ───────────────────────────────────── */
  var SECTORS = [
    { num: '01', en: 'Gemstone & Pearl Supply',               ar: 'توريد الأحجار الكريمة واللؤلؤ' },
    { num: '02', en: 'Natural Diamond',                       ar: 'الألماس الطبيعي' },
    { num: '03', en: 'Lab-Grown Diamonds (LGD)',              ar: 'الألماس المصنّع مخبرياً' },
    { num: '04', en: 'Machinery & Tools Suppliers',           ar: 'موردو الآلات والأدوات' },
    { num: '05', en: 'Gold & Jewelry Factories & Workshops',  ar: 'مصانع وورش الذهب والمجوهرات' },
    { num: '06', en: 'Marketing Agencies',                    ar: 'وكالات التسويق' },
    { num: '07', en: 'Jewelry Designers',                     ar: 'مصممو المجوهرات' },
    { num: '08', en: 'Software & ERP',                        ar: 'البرمجيات وأنظمة ERP' },
    { num: '09', en: 'Investment Opportunities',              ar: 'الفرص الاستثمارية' },
    { num: '10', en: 'Packaging & Display Supplies',          ar: 'مستلزمات التغليف والعرض' },
    { num: '11', en: 'Contractors',                           ar: 'المقاولون' },
    { num: '12', en: 'Wholesale Supply',                      ar: 'توريد الجملة' },
    { num: '13', en: 'Retail Shop Requirements',              ar: 'مستلزمات متاجر التجزئة' },
    { num: '14', en: 'Startup Recruitments',                  ar: 'التوظيف للشركات الناشئة' },
    { num: '15', en: 'Consultants & Experts',                 ar: 'الاستشاريون والخبراء' },
    { num: '16', en: 'Interior / Showroom Design',            ar: 'تصميم المعارض والديكور الداخلي' }
  ];

  /* ── Country codes ────────────────────────────────── */
  var COUNTRIES = [
    { name: 'Argentina',            code: '+54',  iso: 'ar' },
    { name: 'Australia',            code: '+61',  iso: 'au' },
    { name: 'Bahrain',              code: '+973', iso: 'bh' },
    { name: 'Bangladesh',           code: '+880', iso: 'bd' },
    { name: 'Belgium',              code: '+32',  iso: 'be' },
    { name: 'Brazil',               code: '+55',  iso: 'br' },
    { name: 'Canada',               code: '+1',   iso: 'ca' },
    { name: 'China',                code: '+86',  iso: 'cn' },
    { name: 'Colombia',             code: '+57',  iso: 'co' },
    { name: 'Denmark',              code: '+45',  iso: 'dk' },
    { name: 'Egypt',                code: '+20',  iso: 'eg' },
    { name: 'France',               code: '+33',  iso: 'fr' },
    { name: 'Germany',              code: '+49',  iso: 'de' },
    { name: 'Greece',               code: '+30',  iso: 'gr' },
    { name: 'Hong Kong',            code: '+852', iso: 'hk' },
    { name: 'India',                code: '+91',  iso: 'in' },
    { name: 'Indonesia',            code: '+62',  iso: 'id' },
    { name: 'Iran',                 code: '+98',  iso: 'ir' },
    { name: 'Italy',                code: '+39',  iso: 'it' },
    { name: 'Japan',                code: '+81',  iso: 'jp' },
    { name: 'Jordan',               code: '+962', iso: 'jo' },
    { name: 'Kenya',                code: '+254', iso: 'ke' },
    { name: 'Kuwait',               code: '+965', iso: 'kw' },
    { name: 'Lebanon',              code: '+961', iso: 'lb' },
    { name: 'Malaysia',             code: '+60',  iso: 'my' },
    { name: 'Mexico',               code: '+52',  iso: 'mx' },
    { name: 'Morocco',              code: '+212', iso: 'ma' },
    { name: 'Netherlands',          code: '+31',  iso: 'nl' },
    { name: 'Nigeria',              code: '+234', iso: 'ng' },
    { name: 'Norway',               code: '+47',  iso: 'no' },
    { name: 'Oman',                 code: '+968', iso: 'om' },
    { name: 'Pakistan',             code: '+92',  iso: 'pk' },
    { name: 'Philippines',          code: '+63',  iso: 'ph' },
    { name: 'Poland',               code: '+48',  iso: 'pl' },
    { name: 'Portugal',             code: '+351', iso: 'pt' },
    { name: 'Qatar',                code: '+974', iso: 'qa' },
    { name: 'Saudi Arabia',         code: '+966', iso: 'sa' },
    { name: 'Singapore',            code: '+65',  iso: 'sg' },
    { name: 'South Africa',         code: '+27',  iso: 'za' },
    { name: 'South Korea',          code: '+82',  iso: 'kr' },
    { name: 'Spain',                code: '+34',  iso: 'es' },
    { name: 'Sri Lanka',            code: '+94',  iso: 'lk' },
    { name: 'Sweden',               code: '+46',  iso: 'se' },
    { name: 'Switzerland',          code: '+41',  iso: 'ch' },
    { name: 'Thailand',             code: '+66',  iso: 'th' },
    { name: 'Tunisia',              code: '+216', iso: 'tn' },
    { name: 'Turkey',               code: '+90',  iso: 'tr' },
    { name: 'United Arab Emirates', code: '+971', iso: 'ae' },
    { name: 'United Kingdom',       code: '+44',  iso: 'gb' },
    { name: 'United States',        code: '+1',   iso: 'us' },
    { name: 'Vietnam',              code: '+84',  iso: 'vn' }
  ];

  /* ── Terms Content (55 Articles, EN + AR) ──────────── */
  var TERMS = {
    en: [
      { ch: "Chapter One: Introduction and Legal Scope", arts: [
        { n:"1",  h:"Introduction",                    t:'This Agreement is a binding legal document governing the relationship between Auj Al-Thiqa Exhibition Organization and Management Company ("the Company") and any natural or legal person ("the User") who uses, registers, or interacts with the Auj Al-Thiqa Platform — Jewelry Elite Forum. By using the Platform, the User acknowledges reading this Agreement in full, understanding all its legal provisions, agreeing to it freely, and acknowledging that it is legally binding.' },
        { n:"2",  h:"Legal Nature of the Platform",    t:"The Platform is an independent multi-sided digital marketplace for the jewelry, gemstones, and precious metals sector. The Company does not act as a commercial intermediary, agent, guarantor, or party to any agreement between Users." },
        { n:"3",  h:"Scope of Application",            t:"This Agreement applies to all registered and unregistered Users, all Platform activities, all communications, messages, and transactions, and any direct or indirect use of the Platform." },
        { n:"4",  h:"Hybrid Nature of Users (B2B+B2C)",t:"Users are classified as Business Users (companies, traders, suppliers, manufacturers, laboratories, and investors) or Consumers (individuals for personal, non-commercial purposes). Mandatory consumer protection laws apply where applicable." },
        { n:"5",  h:"Acceptance of the Agreement",     t:"Accessing, registering, or using any Platform services constitutes final, irrevocable legal acceptance of this Agreement and all its appendices and updates." },
        { n:"6",  h:"Eligibility",                     t:"The User must have full legal capacity, comply with applicable laws, not use the Platform for unlawful activity, and ensure the accuracy of provided information." },
        { n:"7",  h:"Amendment of the Agreement",      t:"The Company reserves the right to amend this Agreement at any time. Amendments become effective upon publication. Continued use constitutes acceptance." }
      ]},
      { ch: "Chapter Two: Legal Relationship and Limitation of Liability", arts: [
        { n:"8",  h:"No Intermediation or Guarantee",  t:"The Company does not participate in negotiations, contract formation, payment processes, or execution of transactions between Users. Any commercial relationship between Users is entirely independent." },
        { n:"9",  h:"Independence of Parties",         t:"All Users are independent legal entities. No relationship on the Platform shall be interpreted as partnership, agency, representation, or employment." },
        { n:"10", h:"No Fiduciary Relationship",       t:"No fiduciary relationship arises between the Company and Users. The Company has no obligation to manage or represent Users' interests." }
      ]},
      { ch: "Chapter Three: General Disclaimer of Liability", arts: [
        { n:"11", h:"General Legal Exemption",         t:"To the maximum extent permitted by law, the Company is not liable for disputes between Users, financial losses, fraud, inaccurate information, product quality or authenticity, or User decisions based on Platform use." },
        { n:"12", h:"Mandatory Exceptions",            t:"This exemption does not apply where liability exclusion is prohibited by law, mandatory consumer rights apply, or direct fraud by the Company is proven." },
        { n:"13", h:"No Warranty",                     t:'The Platform is provided "as is" and "as available" without warranties of any kind, including continuity, accuracy, fitness for purpose, or absolute security.' }
      ]},
      { ch: "Chapter Four: User Responsibility and Due Diligence", arts: [
        { n:"14", h:"User Responsibility",             t:"The User is solely responsible for commercial decisions, evaluation of other parties, accuracy of relied-upon information, and outcomes of any transaction." },
        { n:"15", h:"Due Diligence",                   t:"The User must conduct all necessary verification before any transaction, including legal identity, licenses, trade registration, technical certifications, and product verification. The Company bears no responsibility for failure to do so." }
      ]},
      { ch: "Chapter Five: Permitted and Prohibited Use", arts: [
        { n:"16", h:"Lawful Use",                      t:"The Platform shall be used only for lawful professional and commercial purposes in the jewelry sector." },
        { n:"17", h:"Prohibited Activities",           t:"The Platform may not be used for money laundering, terrorist financing, fraud or forgery, identity theft, or any unlawful or suspicious activity." },
        { n:"18", h:"Suspension and Termination",      t:"The Company may, without prior notice, suspend accounts, restrict access, or terminate membership in cases of suspected violations or legal risk." }
      ]},
      { ch: "Chapter Six: Core Legal Structure of the Platform", arts: [
        { n:"19", h:"No Financial or Investment Services", t:"The Company does not provide financial advice, investment recommendations, fund management, or profit guarantees." },
        { n:"20", h:"No Guarantee of Results",         t:"The Company does not guarantee transaction completion, profit generation, business success, or availability of opportunities." },
        { n:"21", h:"Informational Nature",            t:"All Platform content is for informational purposes only, not a recommendation or endorsement, and not a binding commitment by the Company." }
      ]},
      { ch: "Chapter Seven: Arbitration and Dispute Resolution", arts: [
        { n:"22", h:"Mandatory Arbitration",           t:"Any dispute arising from this Agreement or Platform use shall be exclusively resolved through binding arbitration. Courts may only be used for enforcement or urgent protective measures." },
        { n:"23", h:"Arbitration Institution",         t:"The Company may select the arbitration institution from: ICC (International Chamber of Commerce), LCIA (London Court of International Arbitration), or DIFC-LCIA/DIAC." },
        { n:"24", h:"Seat of Arbitration",             t:"The arbitration seat shall be Amman (Jordan), Dubai (UAE), London (UK), or any neutral jurisdiction selected by the Company." },
        { n:"25", h:"Governing Law",                   t:"This Agreement is governed by the Laws of England and Wales, or the jurisdiction of incorporation of the Company, as determined by the Company." },
        { n:"26", h:"Finality of Award",               t:"Arbitral awards shall be final, binding, non-appealable, and enforceable globally under the 1958 New York Convention." }
      ]},
      { ch: "Chapter Eight: Strict Confidentiality and NDA Framework", arts: [
        { n:"27", h:"Confidential Information",        t:"Includes: member data, prices and offers, communications, business files, product sources, strategies, and any non-public information." },
        { n:"28", h:"Absolute Confidentiality Obligation", t:"Users shall not disclose, copy, share, store outside the Platform, or commercially reuse any confidential information." },
        { n:"29", h:"Prohibition of Data Reuse",       t:"Strictly prohibited: creating databases, commercial data analysis, resale or distribution of data, or any exploitation of user data." },
        { n:"30", h:"Liquidated Damages",              t:"In case of breach: minimum contractual penalty of USD 100,000 per violation, without proof of actual damages. Additional unlimited damages may be claimed." }
      ]},
      { ch: "Chapter Nine: Data Protection and Digital Ownership", arts: [
        { n:"31", h:"Data Ownership",                  t:"All Platform data is exclusive property of the Company and may not be used outside the Platform." },
        { n:"32", h:"Restricted Access Rights",        t:"The User is granted a limited, non-transferable right of use only." },
        { n:"33", h:"Technical Prohibitions",          t:"Strictly prohibited: Scraping, Data mining, Reverse engineering, Bots, or any data extraction systems." }
      ]},
      { ch: "Chapter Ten: Payments and Financial Transactions", arts: [
        { n:"34", h:"No Financial Intermediation",     t:"The Company is not a bank, payment processor, custodian, or financial guarantor." },
        { n:"35", h:"Financial Risks",                 t:"The User bears full responsibility for all risks related to financial transfers, electronic payments, currency transactions, and financial fraud." },
        { n:"36", h:"Financial Disclaimer",            t:"The Company is fully exempt from liability arising from loss of funds, transfer errors, financial disputes, or fraud between Users." }
      ]},
      { ch: "Chapter Eleven: Shipping, Transport, and Insurance", arts: [
        { n:"37", h:"Independence of Shipping",        t:"The Company does not provide any logistics or insurance services." },
        { n:"38", h:"Full Risk Assumption",            t:"The User bears all risks, including theft, damage, loss, delay, and confiscation." },
        { n:"39", h:"Third-Party Carriers",            t:"Any shipping company is an independent third party, and the Company bears no responsibility for its actions." }
      ]},
      { ch: "Chapter Twelve: Intellectual Property and Platform Protection", arts: [
        { n:"40", h:"Exclusive Rights",                t:"All Platform elements are exclusively owned by the Company, including trademark, software system, design, databases, and content." },
        { n:"41", h:"Absolute Prohibition",            t:"Strictly prohibited: copying, imitation, reuse, or building similar platforms using Platform data." },
        { n:"42", h:"Compensation",                    t:"Any violation shall result in unlimited financial compensation and immediate legal action." }
      ]},
      { ch: "Chapter Thirteen: Cybersecurity and Technical Disclaimer", arts: [
        { n:"43", h:"Technical Risks",                 t:"The User acknowledges that no system is 100% secure and digital platforms are subject to potential breaches." },
        { n:"44", h:"No Security Guarantee",           t:"The Company does not guarantee freedom from hacking, data loss prevention, or service continuity." },
        { n:"45", h:"User Responsibility",             t:"The User is responsible for protecting their data, safeguarding passwords, and securing their devices." }
      ]},
      { ch: "Chapter Fourteen: Force Majeure", arts: [
        { n:"46", h:"Expanded Definition",             t:"Force majeure events include: natural disasters, wars, political unrest, government decisions, technical failures, cyberattacks, internet outages, epidemics, or pandemics." },
        { n:"47", h:"Legal Effect",                    t:"The Company shall be exempt from any obligation, liability, compensation, or direct/indirect losses resulting from force majeure events." }
      ]},
      { ch: "Chapter Fifteen: Maximum Protection Clauses", arts: [
        { n:"48", h:"Limitation of Liability",         t:"In all cases, the Company's liability (if legally established) shall be limited to the total subscription fees paid within the last 12 months only." },
        { n:"49", h:"Exclusion of Damages",            t:"The Company excludes liability for loss of profits, loss of opportunities, consequential damages, punitive damages, and loss of reputation." }
      ]},
      { ch: "Chapter Sixteen: Termination and Suspension", arts: [
        { n:"50", h:"Absolute Right of the Company",   t:"The Company has the right to suspend accounts, block Users, or terminate membership at any time and for any reason, without obligation to justify its decision." },
        { n:"51", h:"Surviving Obligations",           t:"The following survive termination: confidentiality, indemnification, and intellectual property rights." }
      ]},
      { ch: "Chapter Seventeen: General and Final Provisions", arts: [
        { n:"52", h:"Severability",                    t:"If any provision is deemed unenforceable, the remainder of the Agreement shall remain fully valid." },
        { n:"53", h:"Entire Agreement",                t:"This Agreement constitutes the entire agreement between the parties and supersedes all prior agreements." },
        { n:"54", h:"No Special Legal Relationship",   t:"No legal relationship shall arise in the form of partnership, agency, representation, or fiduciary duty." },
        { n:"55", h:"Governing Language",              t:"The Arabic language shall be the primary reference for interpretation." }
      ]}
    ],
    ar: [
      { ch: "الفصل الأول: المقدمة والنطاق القانوني", arts: [
        { n:"1",  h:"المقدمة",                          t:'تُمثّل هذه الاتفاقية وثيقة قانونية ملزمة تحكم العلاقة بين شركة أوج الثقة لتنظيم وإدارة المعارض ("الشركة") وأي شخص طبيعي أو اعتباري ("المستخدم") يستخدم منصة أوج الثقة – ملتقى نخبة المجوهرات. باستخدام المنصة يُقرّ المستخدم بقراءة الاتفاقية كاملاً وفهم أحكامها والموافقة عليها طوعاً وإقراره بإلزاميتها.' },
        { n:"2",  h:"الطبيعة القانونية للمنصة",         t:"المنصة سوق رقمية متعددة الأطراف مستقلة لتيسير التواصل والعلاقات المهنية في قطاع المجوهرات والأحجار الكريمة والمعادن النفيسة. لا تعمل الشركة وسيطاً أو ممثلاً قانونياً أو ضامناً لأي طرف." },
        { n:"3",  h:"نطاق التطبيق",                     t:"تسري هذه الاتفاقية على جميع المستخدمين المسجّلين وغير المسجّلين وجميع الأنشطة والاتصالات والمعاملات وأي استخدام مباشر أو غير مباشر للمنصة." },
        { n:"4",  h:"الطبيعة الهجينة للمستخدمين",      t:"يُصنَّف المستخدمون إلى مستخدمين تجاريين (شركات وتجار وموردين ومصنّعين ومختبرات ومستثمرين) ومستهلكين (أفراد لأغراض شخصية). تُطبَّق قوانين حماية المستهلك الإلزامية حيثما انطبقت." },
        { n:"5",  h:"قبول الاتفاقية",                   t:"يُعدّ الوصول إلى المنصة أو التسجيل أو استخدام أي من خدماتها قبولاً قانونياً نهائياً وغير قابل للرجوع لهذه الاتفاقية وجميع ملاحقها وتحديثاتها." },
        { n:"6",  h:"أهلية الاستخدام",                  t:"يجب أن يتمتع المستخدم بالأهلية القانونية الكاملة والامتثال للقوانين المعمول بها وعدم استخدام المنصة في أي نشاط غير مشروع وضمان دقة المعلومات المقدّمة." },
        { n:"7",  h:"تعديل الاتفاقية",                  t:"تحتفظ الشركة بحق تعديل هذه الاتفاقية في أي وقت. تصبح التعديلات نافذةً فور نشرها على المنصة ويُعدّ الاستمرار في الاستخدام موافقةً عليها." }
      ]},
      { ch: "الفصل الثاني: العلاقة القانونية وتحديد المسؤولية", arts: [
        { n:"8",  h:"انتفاء الوساطة والضمان",           t:"لا تُشارك الشركة في المفاوضات أو إبرام العقود أو عمليات الدفع أو تنفيذ المعاملات بين المستخدمين. أي علاقة تجارية بين المستخدمين مستقلة تماماً ولا تتحمل الشركة أي مسؤولية عنها." },
        { n:"9",  h:"استقلالية الأطراف",                t:"جميع المستخدمين كيانات قانونية مستقلة ولا يُفسَّر أي وضع على المنصة باعتباره شراكة أو وكالة أو تمثيلاً أو علاقة تبعية." },
        { n:"10", h:"انتفاء العلاقة الائتمانية",        t:"لا تنشأ أي علاقة ائتمانية بين الشركة والمستخدمين وليس للشركة أي التزام بإدارة مصالح المستخدمين أو تمثيلها." }
      ]},
      { ch: "الفصل الثالث: إخلاء المسؤولية العام", arts: [
        { n:"11", h:"الإعفاء القانوني العام",            t:"بأقصى قدر يسمح به القانون لا تتحمل الشركة المسؤولية عن أي نزاع بين المستخدمين أو خسارة مالية أو احتيال أو معلومات غير دقيقة أو جودة المنتجات أو قرارات المستخدمين بناءً على استخدام المنصة." },
        { n:"12", h:"الاستثناءات الإلزامية",             t:"لا ينطبق هذا الإعفاء حيث يحظر القانون استبعاد المسؤولية أو حيث تنطبق حقوق المستهلك الإلزامية أو حيث يُثبت الاحتيال المباشر من قِبل الشركة." },
        { n:"13", h:"انتفاء الضمان",                    t:'تُقدَّم المنصة "كما هي" و"حسب التوافر" دون أي ضمانات بما يشمل الاستمرارية والدقة والملاءمة للغرض والأمن المطلق.' }
      ]},
      { ch: "الفصل الرابع: مسؤولية المستخدم والعناية الواجبة", arts: [
        { n:"14", h:"مسؤولية المستخدم",                 t:"يتحمل المستخدم المسؤولية الكاملة عن قراراته التجارية وتقييم الأطراف الأخرى ودقة المعلومات التي يستند إليها ونتائج أي معاملة." },
        { n:"15", h:"العناية الواجبة",                  t:"يجب على المستخدم إجراء جميع عمليات التحقق اللازمة قبل أي معاملة بما يشمل الهوية القانونية والتراخيص والتسجيل التجاري والشهادات الفنية والتحقق من المنتجات. لا تتحمل الشركة مسؤولية الإخفاق في ذلك." }
      ]},
      { ch: "الفصل الخامس: الاستخدام المسموح به والمحظور", arts: [
        { n:"16", h:"الاستخدام المشروع",                t:"تُستخدم المنصة فقط للأغراض المهنية والتجارية المشروعة في قطاع المجوهرات." },
        { n:"17", h:"الأنشطة المحظورة",                 t:"يُحظر استخدام المنصة في غسيل الأموال أو تمويل الإرهاب أو الاحتيال والتزوير أو سرقة الهوية أو أي نشاط غير مشروع أو مشبوه." },
        { n:"18", h:"حق التعليق والإنهاء",              t:"يحق للشركة دون إشعار مسبق تعليق الحسابات وتقييد الوصول وإنهاء العضوية في حالات الاشتباه بالمخالفات أو المخاطر القانونية." }
      ]},
      { ch: "الفصل السادس: الهيكل القانوني الأساسي للمنصة", arts: [
        { n:"19", h:"انتفاء الخدمات المالية أو الاستثمارية", t:"لا تُقدّم الشركة مشورة مالية أو توصيات استثمارية أو إدارة أموال أو ضمانات للأرباح." },
        { n:"20", h:"انتفاء ضمان النتائج",              t:"لا تضمن الشركة إتمام المعاملات أو تحقيق الأرباح أو نجاح الأعمال أو توافر الفرص." },
        { n:"21", h:"الطابع المعلوماتي",                t:"جميع محتويات المنصة للأغراض المعلوماتية فحسب وليست توصية أو تأييداً وليست التزاماً ملزماً من الشركة." }
      ]},
      { ch: "الفصل السابع: التحكيم وتسوية النزاعات", arts: [
        { n:"22", h:"التحكيم الإلزامي",                 t:"يُحلّ أي نزاع ناشئ عن هذه الاتفاقية أو استخدام المنصة حصراً من خلال التحكيم الملزم. لا يُلجأ إلى المحاكم إلا للتنفيذ أو التدابير الوقتية العاجلة." },
        { n:"23", h:"هيئة التحكيم",                     t:"يحق للشركة اختيار هيئة التحكيم من: ICC (غرفة التجارة الدولية) أو LCIA (محكمة لندن للتحكيم الدولي) أو DIFC-LCIA/DIAC." },
        { n:"24", h:"مقر التحكيم",                      t:"يكون مقر التحكيم في عمّان (الأردن) أو دبي (الإمارات) أو لندن (المملكة المتحدة) أو أي دولة محايدة تختارها الشركة." },
        { n:"25", h:"القانون الحاكم",                   t:"تخضع هذه الاتفاقية لقوانين إنجلترا وويلز أو قوانين الولاية القضائية التي تأسست فيها الشركة وفق ما تحدده الشركة." },
        { n:"26", h:"نهائية الحكم التحكيمي",            t:"تكون أحكام التحكيم نهائية وملزمة وغير قابلة للطعن وقابلة للتنفيذ عالمياً وفق اتفاقية نيويورك لعام 1958." }
      ]},
      { ch: "الفصل الثامن: السرية المطلقة واتفاقية عدم الإفصاح", arts: [
        { n:"27", h:"المعلومات السرية",                 t:"تشمل: بيانات الأعضاء والأسعار والعروض والاتصالات والملفات التجارية ومصادر المنتجات والاستراتيجيات وأي معلومات غير منشورة." },
        { n:"28", h:"الالتزام المطلق بالسرية",          t:"يُحظر على المستخدمين الكشف أو النسخ أو المشاركة أو التخزين خارج المنصة أو إعادة استخدام أي معلومات سرية تجارياً أو شخصياً." },
        { n:"29", h:"حظر إعادة استخدام البيانات",       t:"يُحظر تماماً إنشاء قواعد بيانات أو التحليل التجاري للبيانات أو إعادة بيعها أو توزيعها أو أي استغلال لبيانات المستخدمين." },
        { n:"30", h:"التعويض الاتفاقي",                 t:"في حالة المخالفة: غرامة تعاقدية دنياها 100,000 دولار أمريكي لكل مخالفة دون الحاجة إلى إثبات الأضرار الفعلية مع إمكانية المطالبة بتعويضات إضافية غير محدودة." }
      ]},
      { ch: "الفصل التاسع: حماية البيانات والملكية الرقمية", arts: [
        { n:"31", h:"ملكية البيانات",                   t:"تُعدّ جميع بيانات المنصة ملكاً حصرياً للشركة ولا يُسمح باستخدامها خارجها." },
        { n:"32", h:"حق الوصول المقيّد",               t:"يُمنح المستخدم حق استخدام محدود وغير قابل للتحويل فحسب." },
        { n:"33", h:"المحظورات التقنية",                t:"يُحظر تماماً الاستخلاص (Scraping) والتنقيب في البيانات (Data Mining) والهندسة العكسية (Reverse Engineering) وروبوتات استخراج البيانات (Bots)." }
      ]},
      { ch: "الفصل العاشر: المدفوعات والمعاملات المالية", arts: [
        { n:"34", h:"انتفاء الوساطة المالية",           t:"الشركة ليست بنكاً ولا معالجاً للمدفوعات ولا حارساً ولا ضامناً مالياً." },
        { n:"35", h:"المخاطر المالية",                  t:"يتحمل المستخدم كامل مسؤولية جميع المخاطر المتعلقة بالتحويلات المالية والمدفوعات الإلكترونية ومعاملات العملات والاحتيال المالي." },
        { n:"36", h:"إخلاء المسؤولية المالية",          t:"الشركة معفاة تماماً من أي مسؤولية ناشئة عن خسارة الأموال أو أخطاء التحويل أو النزاعات المالية أو الاحتيال بين المستخدمين." }
      ]},
      { ch: "الفصل الحادي عشر: الشحن والنقل والتأمين", arts: [
        { n:"37", h:"استقلالية الشحن",                  t:"لا تُقدّم الشركة أي خدمات لوجستية أو تأمينية." },
        { n:"38", h:"تحمّل المخاطر الكاملة",            t:"يتحمل المستخدم جميع المخاطر بما فيها السرقة والتلف والفقدان والتأخير والمصادرة." },
        { n:"39", h:"شركات الشحن الخارجية",             t:"أي شركة شحن طرف ثالث مستقل ولا تتحمل الشركة أي مسؤولية عن تصرفاتها." }
      ]},
      { ch: "الفصل الثاني عشر: الملكية الفكرية وحماية المنصة", arts: [
        { n:"40", h:"الحقوق الحصرية",                   t:"جميع عناصر المنصة ملك حصري للشركة بما يشمل العلامة التجارية والنظام البرمجي والتصميم وقواعد البيانات والمحتوى." },
        { n:"41", h:"الحظر المطلق",                     t:"يُحظر تماماً النسخ والتقليد وإعادة الاستخدام وبناء منصات مشابهة باستخدام بيانات المنصة." },
        { n:"42", h:"التعويض",                          t:"أي مخالفة تستوجب تعويضاً مالياً غير محدود واتخاذ إجراء قانوني فوري." }
      ]},
      { ch: "الفصل الثالث عشر: الأمن السيبراني وإخلاء المسؤولية التقني", arts: [
        { n:"43", h:"المخاطر التقنية",                  t:"يُقرّ المستخدم بأنه لا يوجد نظام آمن 100% وأن المنصات الرقمية عرضة للاختراق المحتمل." },
        { n:"44", h:"انتفاء ضمان الأمن",               t:"لا تضمن الشركة الحماية من الاختراق أو منع فقدان البيانات أو استمرارية الخدمة." },
        { n:"45", h:"مسؤولية المستخدم",                 t:"يتحمل المستخدم مسؤولية حماية بياناته وحفظ كلمات المرور وتأمين أجهزته." }
      ]},
      { ch: "الفصل الرابع عشر: القوة القاهرة", arts: [
        { n:"46", h:"التعريف الموسّع",                  t:"تشمل القوة القاهرة: الكوارث الطبيعية والحروب والاضطرابات السياسية والقرارات الحكومية والأعطال التقنية والهجمات الإلكترونية وانقطاع الإنترنت والأوبئة والجوائح." },
        { n:"47", h:"الأثر القانوني",                   t:"تُعفى الشركة من أي التزام أو مسؤولية أو تعويض أو خسائر مباشرة أو غير مباشرة ناجمة عن أحداث القوة القاهرة." }
      ]},
      { ch: "الفصل الخامس عشر: بنود الحماية القصوى", arts: [
        { n:"48", h:"تحديد المسؤولية",                  t:"في جميع الأحوال تُحدَّد مسؤولية الشركة (إن ثبتت قانوناً) بإجمالي رسوم الاشتراك المدفوعة خلال الـ12 شهراً الأخيرة فحسب." },
        { n:"49", h:"استبعاد الأضرار",                  t:"تستبعد الشركة صراحةً المسؤولية عن الخسائر التجارية وضياع الفرص والأضرار التبعية والأضرار العقابية وفقدان السمعة." }
      ]},
      { ch: "الفصل السادس عشر: إنهاء العضوية والتعليق", arts: [
        { n:"50", h:"الحق المطلق للشركة",               t:"يحق للشركة تعليق الحسابات أو حظر المستخدمين أو إنهاء العضوية في أي وقت ولأي سبب دون التزام بتبرير قرارها." },
        { n:"51", h:"الالتزامات المستمرة",              t:"تستمر الالتزامات التالية بعد إنهاء العضوية: السرية والتعويض وحقوق الملكية الفكرية." }
      ]},
      { ch: "الفصل السابع عشر: الأحكام العامة والختامية", arts: [
        { n:"52", h:"قابلية الفصل",                     t:"إذا اعتُبر أي حكم غير قابل للتنفيذ تظل بقية الاتفاقية سارية المفعول بالكامل." },
        { n:"53", h:"الاتفاقية الكاملة",                t:"تُمثّل هذه الاتفاقية الاتفاق الكامل بين الطرفين وتحلّ محل جميع الاتفاقيات السابقة." },
        { n:"54", h:"انتفاء العلاقة القانونية الخاصة", t:"لا تنشأ أي علاقة قانونية بصورة شراكة أو وكالة أو تمثيل أو علاقة ائتمانية." },
        { n:"55", h:"اللغة الحاكمة",                    t:"تكون اللغة العربية المرجع الأساسي للتفسير." }
      ]}
    ]
  };

  /* ── State ────────────────────────────────────────── */
  var _overlay      = null;
  var _initialized  = false;
  var _selectedIdx  = -1;   /* index in SECTORS, -1 = none */
  var _selectedFiles = [];

  /* ── Helpers ──────────────────────────────────────── */
  function getLang() {
    var v = localStorage.getItem('lang') || 'en';
    return v === 'ar' ? 'ar' : 'en';
  }

  function t(key) {
    var lang = getLang();
    return (T[lang] && T[lang][key]) || T.en[key] || key;
  }

  function isEmail(s) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
  }

  function el(id) { return document.getElementById(id); }

  function flagImg(iso) {
    return '<img src="https://flagcdn.com/20x15/' + iso + '.png" width="20" height="15" alt="" class="cj-flag-img" />';
  }

  /* ── Build modal DOM (once) ───────────────────────── */
  function buildModal() {
    if (_overlay) return;

    _overlay = document.createElement('div');
    _overlay.className = 'cj-overlay';
    _overlay.setAttribute('role', 'dialog');
    _overlay.setAttribute('aria-modal', 'true');
    _overlay.setAttribute('aria-labelledby', 'cjTitle');

    _overlay.innerHTML =
      '<div class="cj-modal" id="cjBox">' +

        '<button type="button" class="cj-close" id="cjClose">&#x2715;</button>' +

        '<span class="cj-tag"  id="cjTag"></span>' +
        '<h2  class="cj-title" id="cjTitle"></h2>' +
        '<div class="cj-divider"></div>' +

        '<form id="cjForm" novalidate autocomplete="on" class="cj-form" action="https://formsubmit.co/Aujtrust@gmail.com" method="POST" enctype="multipart/form-data">' +

          /* Hidden fields for formsubmit.co */
          '<input type="hidden" name="_subject"     value="طلب انضمام — Jewelry Elite Circle">' +
          '<input type="hidden" name="_captcha"     value="false">' +
          '<input type="hidden" name="_template"    value="table">' +
          '<input type="hidden" name="_next"        id="cjNextUrl">' +

          /* ① Sector — full width */
          '<div class="cj-field cj-full" id="cjSectorField">' +
            '<label for="cjSectorBtn" class="cj-req" id="cjLblSector"></label>' +
            '<input type="hidden" id="cjSectorVal" name="sector">' +
            '<div class="cj-sector-wrap">' +
              '<button type="button" class="cj-sector-btn" id="cjSectorBtn" aria-haspopup="listbox" aria-expanded="false">' +
                '<span class="cj-sector-ph"  id="cjSectorPh"></span>' +
                '<span class="cj-sector-val" id="cjSectorDisplay"></span>' +
                '<span class="cj-sector-num-badge" id="cjSectorNumBadge" style="display:none"></span>' +
                '<span class="cj-sector-arr">▼</span>' +
              '</button>' +
              '<div class="cj-sector-list" id="cjSectorList" role="listbox"></div>' +
            '</div>' +
            '<p class="cj-ferr" id="cjErrSector"></p>' +
          '</div>' +

          /* ② Name */
          '<div class="cj-field">' +
            '<label for="cjName" class="cj-req" id="cjLblName"></label>' +
            '<input type="text" id="cjName" name="full_name" autocomplete="name">' +
            '<p class="cj-ferr" id="cjErrName"></p>' +
          '</div>' +

          /* ③ Company */
          '<div class="cj-field">' +
            '<label for="cjCompany" class="cj-req" id="cjLblCompany"></label>' +
            '<input type="text" id="cjCompany" name="company_name" autocomplete="organization">' +
            '<p class="cj-ferr" id="cjErrCompany"></p>' +
          '</div>' +

          /* ④ Phone — full width */
          '<div class="cj-field cj-full">' +
            '<label for="cjPhone" class="cj-req" id="cjLblPhone"></label>' +
            '<div class="cj-phone-row">' +
              '<div class="cj-cc-wrap">' +
                '<button type="button" class="cj-cc-btn" id="cjCCBtn" aria-haspopup="listbox" aria-expanded="false">' +
                  '<span id="cjCCFlag">' + flagImg('ae') + '</span>' +
                  '<span id="cjCCCode">+971</span>' +
                  '<span class="cj-cc-arr">▼</span>' +
                '</button>' +
                '<div class="cj-cc-list" id="cjCCList" role="listbox"></div>' +
                '<input type="hidden" id="cjCC" name="country_code" value="+971">' +
              '</div>' +
              '<input type="tel" id="cjPhone" name="phone_number" autocomplete="tel-national">' +
            '</div>' +
            '<p class="cj-ferr" id="cjErrPhone"></p>' +
          '</div>' +

          /* ⑤ Email */
          '<div class="cj-field">' +
            '<label for="cjEmail" class="cj-req" id="cjLblEmail"></label>' +
            '<input type="email" id="cjEmail" name="email" autocomplete="email">' +
            '<p class="cj-ferr" id="cjErrEmail"></p>' +
          '</div>' +

          /* ⑥ Country */
          '<div class="cj-field">' +
            '<label for="cjCountry" class="cj-req" id="cjLblCountry"></label>' +
            '<input type="text" id="cjCountry" name="country" autocomplete="country-name">' +
            '<p class="cj-ferr" id="cjErrCountry"></p>' +
          '</div>' +

          /* ⑦ File upload — full width */
          '<div class="cj-field cj-full">' +
            '<label id="cjLblFiles"></label>' +
            '<div class="cj-upload-zone" id="cjUploadZone">' +
              '<input type="file" class="cj-file-input" id="cjFileInput" name="attachment" multiple accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,image/jpeg,image/png,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document">' +
              '<i class="fa-solid fa-cloud-arrow-up cj-upload-icon"></i>' +
              '<span class="cj-upload-text" id="cjUploadText"></span>' +
              '<span class="cj-upload-hint" id="cjUploadHint"></span>' +
            '</div>' +
            '<div class="cj-file-list" id="cjFileList"></div>' +
          '</div>' +

          /* ⑧ Terms agreement — full width */
          '<div class="cj-field cj-full cj-terms-field">' +
            '<div class="cj-terms-row">' +
              '<label class="cj-terms-label" for="cjTerms">' +
                '<span class="cj-circle-check">' +
                  '<input type="checkbox" id="cjTerms" name="terms_agreed" value="yes">' +
                  '<span class="cj-check-ring">' +
                    '<svg class="cj-check-svg" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
                      '<polyline points="3,8.5 6.5,12 13,4" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
                    '</svg>' +
                  '</span>' +
                '</span>' +
                '<span class="cj-terms-prefix" id="cjTermsText"></span>' +
              '</label>' +
              '<button type="button" class="cj-terms-toggle" id="cjTermsToggle" aria-expanded="false" aria-controls="cjTermsAccordion">' +
                '<span id="cjTermsToggleText"></span>' +
                '<span class="cj-terms-arr" aria-hidden="true">&#9660;</span>' +
              '</button>' +
            '</div>' +
            '<div class="cj-terms-accordion" id="cjTermsAccordion" role="region">' +
              '<div class="cj-terms-body" id="cjTermsBody"></div>' +
            '</div>' +
            '<p class="cj-ferr" id="cjErrTerms"></p>' +
          '</div>' +

          /* ⑨ Submit — full width */
          '<button type="submit" class="cj-submit cj-full" id="cjSubmit"></button>' +

        '</form>' +

        '<div class="cj-feedback" id="cjFeedback"></div>' +

      '</div>';

    document.body.appendChild(_overlay);

    /* ── Event wiring ── */
    _overlay.addEventListener('click', function (e) {
      if (e.target === _overlay) closeModal();
    });
    el('cjClose').addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && _overlay.classList.contains('open')) closeModal();
    });
    el('cjForm').addEventListener('submit', handleSubmit);

    initSectorDropdown();
    initCCDropdown();
    initFileUpload();
    initTermsAccordion();
  }

  /* ── Sector dropdown ──────────────────────────────── */
  function initSectorDropdown() {
    var btn  = el('cjSectorBtn');
    var list = el('cjSectorList');

    SECTORS.forEach(function (s, i) {
      var opt = document.createElement('div');
      opt.className = 'cj-sector-opt';
      opt.setAttribute('role', 'option');
      opt.setAttribute('tabindex', '0');
      opt.dataset.idx = i;
      opt.innerHTML =
        '<span class="cj-opt-num">' + s.num + '</span>' +
        '<span class="cj-opt-label" id="cjOpt' + i + '">' + s.en + '</span>';
      opt.addEventListener('click', function () { selectSector(i); });
      opt.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectSector(i); }
        if (e.key === 'ArrowDown') { e.preventDefault(); moveFocus(list, i, 1); }
        if (e.key === 'ArrowUp')   { e.preventDefault(); moveFocus(list, i, -1); }
        if (e.key === 'Escape')    { closeSector(); btn.focus(); }
      });
      list.appendChild(opt);
    });

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      toggleSector();
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.cj-sector-wrap')) closeSector();
    });
  }

  function moveFocus(list, currentIdx, dir) {
    var opts = Array.from(list.querySelectorAll('.cj-sector-opt'));
    var next = currentIdx + dir;
    if (opts[next]) opts[next].focus();
  }

  function toggleSector() {
    var btn  = el('cjSectorBtn');
    var list = el('cjSectorList');
    var open = list.classList.contains('open');
    list.classList.toggle('open', !open);
    btn.classList.toggle('open', !open);
    btn.setAttribute('aria-expanded', String(!open));
    if (!open) {
      var sel = list.querySelector('.cj-sector-opt.sel') || list.querySelector('.cj-sector-opt');
      if (sel) sel.focus();
    }
  }

  function closeSector() {
    var btn  = el('cjSectorBtn');
    var list = el('cjSectorList');
    list.classList.remove('open');
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }

  function selectSector(idx) {
    _selectedIdx = idx;
    var lang  = getLang();
    var s     = SECTORS[idx];
    var label = lang === 'ar' ? s.ar : s.en;

    el('cjSectorPh').classList.add('hidden');
    el('cjSectorDisplay').textContent = label;
    el('cjSectorDisplay').classList.add('active');
    el('cjSectorNumBadge').textContent = s.num;
    el('cjSectorNumBadge').style.display = '';
    el('cjSectorVal').value = s.en + ' | ' + s.ar;
    el('cjSectorBtn').classList.remove('cj-err');

    /* Mark selected option */
    el('cjSectorList').querySelectorAll('.cj-sector-opt').forEach(function (o) {
      o.classList.toggle('sel', Number(o.dataset.idx) === idx);
    });

    closeSector();
    el('cjSectorBtn').focus();
  }

  /* Update sector option labels when language changes */
  function refreshSectorLabels() {
    var lang = getLang();
    SECTORS.forEach(function (s, i) {
      var labelEl = el('cjOpt' + i);
      if (labelEl) labelEl.textContent = lang === 'ar' ? s.ar : s.en;
    });
    /* Update displayed value too */
    if (_selectedIdx >= 0) {
      var s = SECTORS[_selectedIdx];
      el('cjSectorDisplay').textContent = lang === 'ar' ? s.ar : s.en;
    }
  }

  /* ── Country code dropdown ────────────────────────── */
  function initCCDropdown() {
    var btn    = el('cjCCBtn');
    var list   = el('cjCCList');
    var hidden = el('cjCC');

    COUNTRIES.forEach(function (c) {
      var opt = document.createElement('div');
      opt.className = 'cj-cc-opt';
      opt.setAttribute('role', 'option');
      opt.setAttribute('tabindex', '0');
      opt.innerHTML =
        '<span class="cj-cc-flag">' + flagImg(c.iso) + '</span>' +
        '<span class="cj-cc-name">' + c.name + '</span>' +
        '<span class="cj-cc-code">' + c.code + '</span>';
      if (c.iso === 'ae') opt.classList.add('sel');
      opt.addEventListener('click', function () { pickCC(c, opt); });
      list.appendChild(opt);
    });

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var open = list.classList.contains('open');
      list.classList.toggle('open', !open);
      btn.classList.toggle('open', !open);
      btn.setAttribute('aria-expanded', String(!open));
    });

    list.addEventListener('keydown', function (e) {
      var opts = Array.from(list.querySelectorAll('.cj-cc-opt'));
      var cur  = document.activeElement;
      var idx  = opts.indexOf(cur);
      if (e.key === 'ArrowDown') { e.preventDefault(); if (opts[idx + 1]) opts[idx + 1].focus(); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); if (opts[idx - 1]) opts[idx - 1].focus(); }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cur.click(); }
      if (e.key === 'Escape') { list.classList.remove('open'); btn.classList.remove('open'); btn.focus(); }
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.cj-cc-wrap')) {
        list.classList.remove('open');
        btn.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    function pickCC(c, optEl) {
      hidden.value         = c.code;
      el('cjCCFlag').innerHTML = flagImg(c.iso);
      el('cjCCCode').textContent = c.code;
      list.querySelectorAll('.cj-cc-opt').forEach(function (o) { o.classList.remove('sel'); });
      optEl.classList.add('sel');
      list.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  }

  /* ── File upload ──────────────────────────────────── */
  function initFileUpload() {
    var zone  = el('cjUploadZone');
    var input = el('cjFileInput');

    input.addEventListener('change', function () {
      addFiles(Array.from(input.files));
      input.value = '';
    });

    zone.addEventListener('dragover', function (e) {
      e.preventDefault();
      zone.classList.add('drag-over');
    });

    zone.addEventListener('dragleave', function () {
      zone.classList.remove('drag-over');
    });

    zone.addEventListener('drop', function (e) {
      e.preventDefault();
      zone.classList.remove('drag-over');
      addFiles(Array.from(e.dataTransfer.files));
    });
  }

  /* ── Terms accordion ──────────────────────────────── */
  function buildTermsHTML() {
    var lang     = getLang();
    var chapters = TERMS[lang] || TERMS.en;
    var artPfx   = lang === 'ar' ? 'م.' : 'Art.';
    var html     = '';
    chapters.forEach(function (ch) {
      html += '<div class="cj-tc-chapter">';
      html += '<h4 class="cj-tc-ch">' + escHtml(ch.ch) + '</h4>';
      ch.arts.forEach(function (a) {
        html += '<p class="cj-tc-art"><strong>' +
          escHtml(artPfx + a.n + ': ' + a.h) +
          '</strong> — ' + escHtml(a.t) + '</p>';
      });
      html += '</div>';
    });
    return html;
  }

  function initTermsAccordion() {
    var btn = el('cjTermsToggle');
    var acc = el('cjTermsAccordion');
    if (!btn || !acc) return;
    btn.addEventListener('click', function () {
      var open = acc.classList.contains('open');
      acc.classList.toggle('open', !open);
      btn.classList.toggle('open', !open);
      btn.setAttribute('aria-expanded', String(!open));
    });
  }

  function addFiles(files) {
    files.forEach(function (f) {
      if (f.size > 10 * 1024 * 1024) return; /* skip > 10 MB */
      var duplicate = _selectedFiles.some(function (x) {
        return x.name === f.name && x.size === f.size;
      });
      if (!duplicate) _selectedFiles.push(f);
    });
    renderFileList();
  }

  function renderFileList() {
    var list = el('cjFileList');
    list.innerHTML = '';
    _selectedFiles.forEach(function (f, i) {
      var isImg = f.type.startsWith('image/');
      var icon  = isImg ? 'fa-file-image' : 'fa-file-lines';
      var item  = document.createElement('div');
      item.className = 'cj-file-item';
      item.innerHTML =
        '<i class="fa-regular ' + icon + '"></i>' +
        '<span class="cj-file-item-name">' + escHtml(f.name) + '</span>' +
        '<button type="button" class="cj-file-rm" data-idx="' + i + '" aria-label="Remove">&#x2715;</button>';
      item.querySelector('.cj-file-rm').addEventListener('click', function () {
        _selectedFiles.splice(i, 1);
        renderFileList();
      });
      list.appendChild(item);
    });
  }

  function escHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ── Render all text strings ──────────────────────── */
  function renderTexts() {
    if (!_overlay) return;
    var lang = getLang();
    var dir  = lang === 'ar' ? 'rtl' : 'ltr';

    _overlay.setAttribute('dir', dir);
    el('cjBox').setAttribute('dir', dir);

    el('cjTag').textContent         = t('tag');
    el('cjTitle').textContent       = t('title');
    el('cjClose').setAttribute('aria-label', t('close_aria'));

    el('cjLblSector').textContent   = t('lbl_sector');
    el('cjSectorPh').textContent    = t('ph_sector');
    el('cjLblName').textContent     = t('lbl_name');
    el('cjLblCompany').textContent  = t('lbl_company');
    el('cjLblPhone').textContent    = t('lbl_phone');
    el('cjLblEmail').textContent    = t('lbl_email');
    el('cjLblCountry').textContent  = t('lbl_country');
    el('cjLblFiles').textContent    = t('lbl_files');

    el('cjUploadText').innerHTML    =
      escHtml(t('upload_main')) + ' <span>' + escHtml(t('upload_click')) + '</span>';
    el('cjUploadHint').textContent  = t('upload_hint');

    el('cjSubmit').textContent      = t('submit');

    el('cjErrSector').textContent   = t('err_sector');
    el('cjErrName').textContent     = t('err_name');
    el('cjErrCompany').textContent  = t('err_company');
    el('cjErrCountry').textContent  = t('err_country');
    el('cjErrPhone').textContent    = t('err_phone');
    el('cjErrEmail').textContent    = t('err_email');
    el('cjTermsText').textContent        = t('lbl_terms');
    el('cjTermsToggleText').textContent  = t('terms_toggle');
    el('cjErrTerms').textContent         = t('err_terms');
    var bodyEl = el('cjTermsBody');
    if (bodyEl) {
      bodyEl.innerHTML = buildTermsHTML();
      bodyEl.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    }

    refreshSectorLabels();
  }

  /* ── Open ─────────────────────────────────────────── */
  function openModal(preSectorEn, preSectorAr) {
    buildModal();
    resetForm();
    renderTexts();

    /* Pre-select sector if provided */
    if (preSectorEn || preSectorAr) {
      var idx = SECTORS.findIndex(function (s) {
        return (preSectorEn && s.en.toLowerCase() === preSectorEn.toLowerCase()) ||
               (preSectorAr && s.ar === preSectorAr);
      });
      if (idx >= 0) selectSector(idx);
    }

    _overlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    setTimeout(function () {
      var first = _selectedIdx >= 0 ? el('cjName') : el('cjSectorBtn');
      if (first) first.focus();
    }, 120);
  }

  /* ── Close ────────────────────────────────────────── */
  function closeModal() {
    if (!_overlay) return;
    _overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ── Reset ────────────────────────────────────────── */
  function resetForm() {
    el('cjForm').style.display = '';
    el('cjForm').reset();
    _selectedIdx   = -1;
    _selectedFiles = [];

    /* Reset sector display */
    el('cjSectorPh').classList.remove('hidden');
    el('cjSectorDisplay').classList.remove('active');
    el('cjSectorDisplay').textContent = '';
    el('cjSectorNumBadge').style.display = 'none';
    el('cjSectorVal').value = '';
    el('cjSectorBtn').classList.remove('cj-err', 'open');
    el('cjSectorList').classList.remove('open');
    el('cjSectorList').querySelectorAll('.sel').forEach(function (o) { o.classList.remove('sel'); });

    /* Reset CC to UAE */
    el('cjCC').value = '+971';
    el('cjCCFlag').innerHTML = flagImg('ae');
    el('cjCCCode').textContent = '+971';
    el('cjCCList').querySelectorAll('.sel').forEach(function (o) { o.classList.remove('sel'); });
    var firstCC = el('cjCCList').querySelector('.cj-cc-opt');
    if (firstCC) firstCC.classList.add('sel');

    /* Clear errors */
    _overlay.querySelectorAll('.cj-ferr').forEach(function (e) { e.classList.remove('cj-show'); });
    _overlay.querySelectorAll('.cj-err').forEach(function (e) {
      e.classList.remove('cj-err');
    });

    /* Clear file list */
    el('cjFileList').innerHTML = '';

    /* Uncheck terms + collapse accordion */
    var termsBox = el('cjTerms');
    if (termsBox) { termsBox.checked = false; termsBox.classList.remove('cj-err'); }
    var termsAcc = el('cjTermsAccordion');
    var termsBtn = el('cjTermsToggle');
    if (termsAcc) termsAcc.classList.remove('open');
    if (termsBtn) { termsBtn.classList.remove('open'); termsBtn.setAttribute('aria-expanded', 'false'); }

    /* Clear feedback */
    var fb = el('cjFeedback');
    fb.className   = 'cj-feedback';
    fb.textContent = '';
  }

  /* ── Validate + submit ────────────────────────────── */
  function setErr(inputId, errId, valid) {
    var inp = el(inputId);
    var err = el(errId);
    if (!inp || !err) return valid;
    inp.classList.toggle('cj-err', !valid);
    err.classList.toggle('cj-show', !valid);
    return valid;
  }

  function handleSubmit(e) {
    e.preventDefault();

    var okSector = _selectedIdx >= 0;
    el('cjSectorBtn').classList.toggle('cj-err', !okSector);
    el('cjErrSector').classList.toggle('cj-show', !okSector);

    var okName    = setErr('cjName',    'cjErrName',    el('cjName').value.trim().length > 1);
    var okCompany = setErr('cjCompany', 'cjErrCompany', el('cjCompany').value.trim().length > 0);
    var okPhone   = setErr('cjPhone',   'cjErrPhone',   el('cjPhone').value.trim().length > 3);
    var okEmail   = setErr('cjEmail',   'cjErrEmail',   isEmail(el('cjEmail').value));
    var okCountry = setErr('cjCountry', 'cjErrCountry', el('cjCountry').value.trim().length > 0);

    var termsBox  = el('cjTerms');
    var okTerms   = termsBox && termsBox.checked;
    if (termsBox) termsBox.classList.toggle('cj-err', !okTerms);
    el('cjErrTerms').classList.toggle('cj-show', !okTerms);

    if (!okSector || !okName || !okCompany || !okPhone || !okEmail || !okCountry || !okTerms) {
      var firstErr = _overlay.querySelector('.cj-err, .cj-sector-btn.cj-err');
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

    var btn  = el('cjSubmit');
    btn.disabled    = true;
    btn.textContent = t('sending');

    var form = el('cjForm');

    /* Redirect back to current page with success flag */
    var baseUrl = window.location.href.split('?')[0].split('#')[0];
    el('cjNextUrl').value = baseUrl + '?circle_submitted=1';

    /* Merge country code + number into a hidden field */
    var existingPhone = form.querySelector('input[name="full_phone"]');
    if (existingPhone) existingPhone.parentNode.removeChild(existingPhone);
    var phoneField = document.createElement('input');
    phoneField.type  = 'hidden';
    phoneField.name  = 'full_phone';
    phoneField.value = (el('cjCC').value || '').trim() + ' ' + el('cjPhone').value.trim();
    form.appendChild(phoneField);

    /* Put accumulated files back into the file input (DataTransfer API) */
    if (_selectedFiles.length > 0) {
      try {
        var dt = new DataTransfer();
        _selectedFiles.forEach(function (f) { dt.items.add(f); });
        el('cjFileInput').files = dt.files;
      } catch (ignore) { /* fallback: files won't attach if DataTransfer unsupported */ }
    }

    /* Submit as a regular form POST so formsubmit.co processes file attachments */
    form.submit();
  }

  /* ── Attach triggers ──────────────────────────────── */
  function attachTriggers() {
    document.querySelectorAll('[data-join-circle]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        openModal(
          el.dataset.labelEn  || '',
          el.dataset.labelAr  || ''
        );
      });
    });

    /* Re-render on language toggle */
    var langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        setTimeout(function () {
          if (_overlay && _overlay.classList.contains('open')) renderTexts();
        }, 80);
      });
    }
  }

  /* ── Show success state (after form POST redirect) ── */
  function showSuccessModal() {
    buildModal();
    renderTexts();

    /* Hide form, show success feedback */
    el('cjForm').style.display = 'none';
    var fb = el('cjFeedback');
    fb.className   = 'cj-feedback cj-ok';
    fb.textContent = t('success');

    _overlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    /* Clean URL */
    try {
      var clean = window.location.href.replace(/[?&]circle_submitted=1/, '').replace(/\?$/, '');
      history.replaceState(null, '', clean);
    } catch (ignore) {}

    /* Auto-close */
    setTimeout(closeModal, 5000);
  }

  /* ── Init ─────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    if (_initialized) return;
    _initialized = true;
    attachTriggers();
    window.openCircleJoinModal = openModal;

    /* Detect redirect from successful form POST */
    if (/[?&]circle_submitted=1/.test(window.location.search)) {
      showSuccessModal();
    }
  });

})();
