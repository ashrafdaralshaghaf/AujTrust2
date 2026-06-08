/* ============================================
   Auj Trust — Jewelry Expertise & Consulting
   Main JavaScript: language switch, theme switch,
   mobile menu, scroll animations.
   ============================================ */

/* ---------- Translations Dictionary ----------
   EDIT TEXT: Add/modify any copy here. Each element in HTML
   carries a data-i18n="key" attribute that maps to this object.
----------------------------------------------- */
const translations = {
  en: {
    // Nav
    nav_home: "Home",
    nav_services: "Services",
    nav_consultations: "Consultations",
    nav_masterclass: "Masterclass",
    nav_contact: "Contact",

    // Consultations page
    cons_hero_tag: "Expertise & Guidance",
    cons_hero_title: "Specialized <span>Consultations</span>",
    cons_hero_desc: "Strategic consulting grounded in decades of experience — helping individuals, stores, and companies make smart decisions in design, investment, and growth.",
    cons_intro_p: "Every consultation is tailored, discreet, and built around your goals. From a single diagnostic session to a full six-month development contract, these programs combine refined taste with scientific precision.",
    cons_cta_title: "Ready to Book a <span>Consultation</span>?",
    cons_cta_desc: "Reach out today — we will respond within 24 hours to schedule a private session tailored to your needs.",

    // Common
    brand: "Auj Trust",
    brand_sub: "Jewelry Expertise",
    cta_book: "Book a Consultation",
    cta_book_now: "Book Now",
    cta_learn: "Learn More",
    cta_enroll: "Enroll Now",
    cta_contact: "Get in Touch",

    // Home hero
    hero_tag: "Jewelry Expertise & Consulting",
    hero_title: "Auj <span>Trust</span>",
    hero_sub: "From Idea to a Jewelry Brand That Leaves a Mark",

    // Home intro
    intro_tag: "About Auj Trust",
    intro_title: "Auj Trust",
    intro_p1: "We are the first in the Arab world to merge jewelry with psychology - Our approach is deeply rooted in the study of clinical psychology - tracking how acquiring and wearing jewelry reflects on and influences the self and personality",
    intro_p2: "",

    // Home services preview
    services_tag: "What I Offer",
    services_title: "Signature Services",
    s1_title: "Jewelry Appraisal",
    s1_text: "Appraisal of jewelry and antique or inherited gemstones through deep expertise in the field, with a detailed report for every piece appraised.",
    s2_title: "Building Jewelry Brands for Companies",
    s2_text: "We help you build a jewelry brand that reflects luxury and distinction.",
    s3_title: "Development & Growth Consulting",
    s3_text: "Specialized consulting sessions for managers, companies, and designers to build and improve the business and increase profitability.",
    s4_title: "Specialized Courses",
    s4_text: "Specialized courses in the world of jewelry, certified by the International Diamond Council and the Jewelry Technology Research Laboratory.",

    // Services page
    services_hero_tag: "Expertise & Consultancy",
    services_hero_title: "Services Tailored for <span>Connoisseurs</span>",
    srv1_title: "Private Gem Appraisal",
    srv1_desc: "A meticulous, discreet evaluation of your precious stones — from origin verification to grading and valuation.",
    srv1_l1: "Certified gemological reports",
    srv1_l2: "Origin & treatment analysis",
    srv1_l3: "Market-based valuations",
    srv1_l4: "Insurance documentation",
    srv2_title: "Bespoke Design Consultancy",
    srv2_desc: "From concept to creation, we craft singular pieces that reflect your legacy and aesthetic.",
    srv2_l1: "One-on-one design sessions",
    srv2_l2: "Master artisan sourcing",
    srv2_l3: "CAD previews & renderings",
    srv2_l4: "Full production oversight",
    srv3_title: "Investment & Acquisition",
    srv3_desc: "Strategic guidance for collectors seeking rare gemstones and heritage pieces as long-term assets.",
    srv3_l1: "Auction house representation",
    srv3_l2: "Portfolio diversification",
    srv3_l3: "Authentication services",
    srv3_l4: "Private estate sourcing",

    // Masterclass page
    mc_hero_tag: "Learn from the Master",
    mc_hero_title: "The <span>Jewelry</span> Masterclass",
    mc_hero_sub: "An intimate, in-depth program for aspiring jewelers, collectors, and enthusiasts.",
    mc_intro_title: "Unlock the Secrets of Fine Jewelry",
    mc_intro_p: "Over twelve immersive modules, you will explore the art, science, and business of jewelry — delivered by a true master of the craft. Small cohorts ensure personal attention and hands-on guidance.",
    mc_curriculum_tag: "Program Curriculum",
    mc_curriculum_title: "What You Will Master",
    mod1_title: "Foundations of Gemology",
    mod1_text: "The four Cs, optical properties, and the language of fine stones.",
    mod2_title: "Identifying & Grading Diamonds",
    mod2_text: "Hands-on practice with loupes, scopes, and certified reference stones.",
    mod3_title: "Colored Gemstones Deep Dive",
    mod3_text: "Rubies, sapphires, emeralds — origin, treatments, and market dynamics.",
    mod4_title: "Metallurgy & Craft",
    mod4_text: "Gold, platinum, alloys, and traditional goldsmithing techniques.",
    mod5_title: "Design & Heritage",
    mod5_text: "Historic styles, cultural influences, and building a design language.",
    mod6_title: "Valuation & Investment",
    mod6_text: "Appraisal methods, market cycles, and building a jewelry portfolio.",

    // About page
    about_hero_tag: "The Story",
    about_hero_title: "A <span>Lifelong</span> Passion for Perfection",
    about_intro_title: "Meet Auj Trust",
    about_p1: "Auj Trust is a team of experts and consultants specializing in the world of jewelry, with deep expertise in gemstone evaluation, luxury piece design, and understanding the finest details of the global jewelry market.",
    about_p2: "We provide professional consultations grounded in knowledge and hands-on experience, helping individuals and companies make smart decisions in purchasing, investment, and design.",
    about_timeline_tag: "The Journey",
    about_timeline_title: "Milestones of Mastery",
    t1_year: "2003",
    t1_title: "Apprenticeship Begins",
    t1_text: "Joined a master goldsmith's atelier in Amman, learning the traditional craft.",
    t2_year: "2010",
    t2_title: "Gemological Certification",
    t2_text: "Certified by leading international gemological institutes.",
    t3_year: "2015",
    t3_title: "Private Consultancy",
    t3_text: "Founded his independent consultancy serving collectors worldwide.",
    t4_year: "2020",
    t4_title: "Masterclass Launch",
    t4_text: "Launched the acclaimed Jewelry Masterclass program for new artisans.",
    t5_year: "2026",
    t5_title: "Global Recognition",
    t5_text: "Trusted consultant for royal and private collections across three continents.",
    stat1: "Years of Experience",
    stat2: "Private Clients",
    stat3: "Pieces Appraised",
    stat4: "Masterclass Students",

    // Contact page
    contact_hero_tag: "Get in Touch",
    contact_hero_title: "Let's Begin a <span>Conversation</span>",
    contact_info_title: "Inquire About Our Services Now",
    contact_info_p: "Every inquiry is treated with the utmost discretion. Please reach out via the form or through the channels below.",
    contact_email: "Email",
    contact_phone: "Phone",
    contact_location: "Location",
    contact_location_val: "Amman - Jordan",
    contact_form_title: "Send a Message",
    form_name: "Full Name",
    form_email: "Email Address",
    form_phone: "Phone Number",
    form_subject: "Subject",
    form_service: "Services of Interest",
    form_service_placeholder: "— Select one or more —",
    form_group_services: "Services",
    form_group_consultations: "Consultations",
    form_group_masterclass: "Masterclass",
    form_service_opt1: "Gem Appraisal",
    form_service_opt2: "Bespoke Design",
    form_service_opt3: "Investment Advisory",
    form_service_opt4: "Masterclass Enrollment",
    form_service_opt5: "Consulting Services",
    form_cons_opt1: "General Consultation",
    form_cons_opt2: "Comprehensive Development",
    form_cons_opt3: "Product Consulting",
    form_mc_opt1: "Jewelry Design Masterclass",
    form_mc_opt2: "BRANDi Business Workshop",
    form_mc_opt3: "Precious Gemstones & Pearls",
    form_mc_opt4: "Diamond Masterclass",
    form_mc_opt5: "Retail Jewelry Diploma",
    form_mc_opt6: "Online Jewelry Sales",
    service_notice_label: "You are requesting:",
    card_request: "Request Service →",
    card_learn_more: "View Details →",
    form_message: "Your Message",
    form_optional: "(optional)",
    form_submit: "Send Message",
    form_sending: "Sending…",
    form_success: "Your request has been received successfully. We will contact you soon.",
    form_error: "Something went wrong. Please try again or email us directly.",
    form_badge: "Premium Consultation",
    form_urgency: "Limited availability",
    contact_cta_title: "Book Now",
    contact_trust_line: "We will contact you within 24 hours",
    qc_whatsapp: "WhatsApp",
    qc_call: "Call Now",
    qc_email: "Email Us",

    // Masterclass Programs
    mc_programs_tag: "Our Programs",
    mc_programs_title: "Choose Your Path",
    mc_cert_section_tag: "Accreditation",
    mc_cert_section_title: "Internationally Certified Programs",
    mc_cert_idc: "Certified by the International Diamond Council (IDC)",
    mc_cert_jtr: "Certified by the Jewelry Technology Research Laboratory (JTR)",

    p1_tag: "Jewelry Design",
    p1_title: "Jewelry Design Masterclass",
    p1_desc: "A comprehensive 16-module journey into the art, science, and craft of jewelry design — from foundational concepts to a final capstone project, followed by 3 months of personal mentorship.",
    p1_modules: "16 Modules + 3-Month Mentorship",
    p1_m1: "The Intellectual Introduction to Jewelry Design",
    p1_m2: "History of Jewelry as Inspiration",
    p1_m3: "The Designer's Mindset & Design Thinking",
    p1_m4: "Concept Development & Ideation",
    p1_m5: "Aesthetic Design Elements in Jewelry",
    p1_m6: "Design Principles & Piece Balance",
    p1_m7: "Gemstones & Their Role in Design",
    p1_m8: "Metals & Their Impact on Form and Identity",
    p1_m9: "Hand Sketching & Visual Rendering",
    p1_m10: "Digital Design (CAD) — Role & Limits",
    p1_m11: "Design for Manufacturing & Production",
    p1_m12: "Designer–Craftsman–Manufacturer Relationship",
    p1_m13: "Jewelry Collections Development",
    p1_m14: "Jewelry Design & Visual Identity Building",
    p1_m15: "Design, Value & Pricing",
    p1_m16: "Final Capstone Project",

    p2_tag: "Business Workshop",
    p2_title: "BRANDi — Jewelry Business Workshop",
    p2_desc: "An intensive workshop giving you everything you need to become a jewelry entrepreneur — covering design, manufacturing, marketing, branding, and online & exhibition sales.",
    p2_duration: "3 Weeks · 2 Sessions/Week · 3-Month Weekly Follow-up",
    p2_t1: "The World of Jewelry",
    p2_t2: "Jewelry Design",
    p2_t3: "Growth Strategy",
    p2_t4: "Manufacturing & Production",
    p2_t5: "Marketing & Branding",
    p2_t6: "Online & Exhibition Sales",
    p2_t7: "Brand Development",

    p3_tag: "Gemology",
    p3_title: "Precious Gemstones & Pearls",
    p3_desc: "Everything you need to know about gemstones — sources, pricing, buying, selling, and trading. Covers 30+ natural stone types including ruby, sapphire, emerald, amber, alexandrite, aquamarine, topaz, turquoise, lapis lazuli, garnet, tourmaline, and many more.",
    p3_cert: "Certified by IDC & JTR",

    p4_tag: "Diamond Expertise",
    p4_title: "Diamond Masterclass",
    p4_desc: "Comprehensive knowledge in diamond science for trade and industry — from grading and global lab certifications to hands-on evaluation exercises and international sourcing.",
    p4_t1: "Comprehensive knowledge in diamond science",
    p4_t2: "The diamond evaluation process",
    p4_t3: "International diamond labs & grading certificates",
    p4_t4: "Color, Weight, Clarity & Cut (4Cs)",
    p4_t5: "Hands-on exercises with stone reference sets",
    p4_t6: "Diamond trade for retailers & dealers",
    p4_t7: "Natural & lab-grown diamond sources worldwide",

    p5_tag: "Professional Diploma",
    p5_title: "Comprehensive Retail Jewelry Diploma",
    p5_subtitle: "\"Certified Jewelry Consultant\" Diploma",
    p5_hours: "70 Hours of Specialized Lectures",
    p5_desc: "A full professional program covering all aspects of retail jewelry business — sales, compliance, brand building, marketing strategy, and investment.",
    p5_t1: "Introduction to Jewelry",
    p5_t2: "Security, Safety & Compliance",
    p5_t3: "Gold & Jewelry Sales Skills & Psychological Selling",
    p5_t4: "Customer Service Excellence for Jewelry Stores",
    p5_t5: "Anti-Money Laundering in the Gold & Jewelry Sector",
    p5_t6: "Brand Building in Jewelry",
    p5_t7: "Brand Marketing Strategies",
    p5_t8: "Starting & Investing in Jewelry — Full Feasibility Study",

    p6_tag: "Digital Sales",
    p6_title: "Online Jewelry Sales Masterclass",
    p6_desc: "Master the art of selling gold, silver, gemstones, and jewelry online — from building a marketing plan to logistics, payment solutions, and converting inquiries into sales.",
    p6_t1: "Building the Marketing Plan",
    p6_t2: "Targeted Marketing & Advertising",
    p6_t3: "Converting Inquiries to Sales",
    p6_t4: "Flexible Order Follow-up",
    p6_t5: "Handling Online Purchase Hesitation",
    p6_t6: "Jewelry Pricing for Online Sales",
    p6_t7: "Display Methods & Caption Writing",
    p6_t8: "Electronic Payment Solutions",
    p6_t9: "Sales Invoicing & Fast-Conversion Techniques",

    // About page — updated
    about_credentials_tag: "Credentials",
    about_credentials_title: "Internationally Accredited Expert",
    cred_jtr: "Certified by JTR — Jewelry Technology Research Laboratory",
    cred_idc: "Certified by IDC — International Diamond Council",
    cred_ceo: "CEO — Group of Companies",
    cred_expert: "Chairs a multidisciplinary team of specialists across all jewelry industry sectors",
    about_p3: "He combines refined taste with scientific precision, delivering an integrated vision that elevates the world of jewelry to a higher level of professionalism and distinction.",
    about_p4: "",
    about_companies_tag: "Trusted Partners",
    about_companies_title: "Brands We Have Served",
    about_countries_tag: "Global Footprint",
    about_countries_title: "Countries of Operation",

    // Footer
    footer_about_title: "Auj Trust",
    footer_about_text: "Jewelry expertise, consulting, and trusted partner for discerning collectors and businesses worldwide.",
    footer_links: "Quick Links",
    footer_services_title: "Services",
    footer_cons_title: "Consultations",
    footer_cons1: "General Consultation",
    footer_cons2: "Comprehensive Development",
    footer_cons3: "Product Consulting",
    footer_connect: "Connect",
    footer_rights: "© 2026 Auj Trust. All rights reserved.",
    footer_payments: "Secure Payment Methods",

    // Legal / Policies
    legal_hero_tag: "Legal Information",
    legal_hero_title: "Policies &amp; <span>Terms</span>",
    legal_toc_privacy: "Privacy Policy",
    legal_toc_delivery: "Delivery Policy",
    legal_toc_terms: "Terms &amp; Conditions",
    legal_toc_refund: "Refund &amp; Cancellation Policy",

    // Privacy Policy
    privacy_title: "Privacy Policy",
    privacy_intro: "With Auj Trust we value your privacy and are committed to protecting your personal data. This Privacy Policy outlines how we collect, use, and safeguard your information when you visit our website or enroll in our programs.",
    privacy_h1: "1. Information We Collect",
    privacy_p1: "We collect information that helps us provide a personalized and secure experience. This includes:",
    privacy_l1a: "Personal Information:",
    privacy_l1b: "Name, email address, phone number, and billing address provided during registration or inquiry.",
    privacy_l2a: "Payment Data:",
    privacy_l2b: "Processed securely through third-party payment gateways. We do not store your credit card details on our servers.",
    privacy_l3a: "Technical Data:",
    privacy_l3b: "IP address, browser type, and usage patterns collected via cookies to improve website performance.",
    privacy_h2: "2. How We Use Your Information",
    privacy_p2: "We use your data to:",
    privacy_l4: "Process your course enrollments and certification.",
    privacy_l5: "Provide consultancy services and specialized appraisals.",
    privacy_l6: "Send important updates, newsletters, and promotional offers (you may opt-out at any time).",
    privacy_l7: "Improve our website design and user experience.",
    privacy_h3: "3. Data Protection &amp; Security",
    privacy_p3: "We implement industry-standard security measures (SSL encryption) to protect your personal information from unauthorized access, disclosure, or alteration. Access to your data is strictly limited to authorized personnel involved in service delivery.",
    privacy_h4: "4. Third-Party Sharing",
    privacy_p4: "We do not sell, trade, or rent your personal information to third parties. We only share data with trusted partners essential to our operations, such as:",
    privacy_l8: "Payment processors.",
    privacy_l9: "Accreditation bodies (e.g., IDC, JTR) for issuing your certificates.",
    privacy_l10: "Email service providers for communication.",
    privacy_h5: "5. Your Rights",
    privacy_p5: "You have the right to:",
    privacy_l11: "Request access to the personal data we hold about you.",
    privacy_l12: "Request corrections to any inaccurate information.",
    privacy_l13: "Request the deletion of your data, subject to legal or contractual obligations.",

    // Delivery Policy
    delivery_title: "Delivery Policy &amp; Method",
    delivery_h1: "1. Digital Delivery",
    delivery_p1: "All projects offered by Auj Trust are delivered digitally. We do not ship physical products. Content is delivered through:",
    delivery_l1a: "Live Online Projects:",
    delivery_l1b: "Conducted via professional platforms (e.g., Zoom or Microsoft Teams).",
    delivery_l2a: "Digital Materials:",
    delivery_l2b: "PDF guides, templates, and feasibility studies are sent electronically, along with research results.",
    delivery_h2: "2. Delivery Timeline",
    delivery_l3a: "Live Diplomas:",
    delivery_l3b: "Access to the virtual meeting and schedule is sent at least 48 hours before the first meeting.",
    delivery_l4a: "Consulting Services:",
    delivery_l4b: "A scheduling link for your first session will be sent within 24 hours of booking.",
    delivery_h3: "3. Technical Requirements",
    delivery_p3: "To receive and access our services, the user is responsible for ensuring they have a stable internet connection and a valid email address. Huthaifa Alqeisi is not responsible for delivery failures caused by incorrect email entries.",

    // Terms & Conditions
    terms_title: "Terms &amp; Conditions",
    terms_intro: "These Terms and Conditions govern your use of our website and enrollment in our professional diplomas and consulting services. By accessing our platform or purchasing a service, you agree to be bound by these terms.",
    terms_h1: "1. Professional Services &amp; Enrollment",
    terms_l1a: "Eligibility:",
    terms_l1b: "By enrolling, you represent that you are at least 18 years of age and providing accurate information.",
    terms_l2a: "Service Scope:",
    terms_l2b: "Our services include specialized jewelry appraisal, brand consultancy, and the diploma series.",
    terms_h2: "2. Payment &amp; Installments",
    terms_l3a: "Fees:",
    terms_l3b: "All fees are displayed in USD.",
    terms_l4: "All fees are to be paid in advance.",
    terms_obligation_title: "Payment Obligation:",
    terms_obligation_text: "Choosing an installment plan is a commitment to pay the full tuition. Failure to pay the second installment will result in the suspension of access and the withholding of certifications.",
    terms_h3: "3. Intellectual Property",
    terms_l5a: "Copyright:",
    terms_l5b: "All materials, including videos, PDF guides, brand strategies, and feasibility studies, are the exclusive intellectual property of Huthaifa Alqeisi.",
    terms_l6a: "Personal Use Only:",
    terms_l6b: "Your enrollment grants you a limited, non-transferable license. You may not record, copy, redistribute, or sell any part of our curriculum or consultancy methods. Legal action will be taken against any unauthorized use of our intellectual property.",
    terms_h4: "4. Certifications",
    terms_p4: "Certificates (from IDC or JTR) are only issued to students who:",
    terms_l7: "Complete the required hours.",
    terms_l8: "Pass the necessary assessments.",
    terms_l9: "Have a zero-balance account (all installments paid).",
    terms_h5: "5. Limitation of Liability",
    terms_l10: "While we provide expert guidance and economic feasibility studies, Huthaifa Alqeisi does not guarantee specific financial profits. Success in the jewelry industry depends on individual implementation and market conditions.",
    terms_l11: "Our \"Specialized Appraisal\" is based on professional expertise and current market data at the time of the report.",
    terms_h6: "6. Cancellation &amp; Refunds",
    terms_p6: "All cancellations are subject to our Refund &amp; Cancellation Policy, including the 10% administrative fee for pre-start cancellations and the \"No Refund\" rule once a program has commenced.",
    terms_h7: "7. Code of Conduct",
    terms_p7: "We maintain a professional environment. Any harassment toward instructors or other students, or any attempt to disrupt a live meeting, will result in immediate removal from the program without a refund.",

    // Refund & Cancellation Policy
    refund_title: "Refund &amp; Cancellation Policy",
    refund_intro: "With Auj Trust, we value the commitment our clients make to their professional growth. Our cancellation policy is designed to manage our limited enrollment seats and expert scheduling fairly.",
    refund_h1: "1. General Cancellation",
    refund_p1: "Users may request to cancel their enrollment in any diploma or consulting project at any time. However, the timing of your request determines the financial outcome.",
    refund_h2: "2. Cancellation Prior to Program Commencement",
    refund_l1: "If a cancellation request is submitted before the official start date of the project or before access to recorded materials is granted, a 10% administrative fee will be applied.",
    refund_l2: "The remaining balance will be returned to the client.",
    refund_h3: "3. Cancellation After Commencement",
    refund_l3: "Once a project has officially started, or the user has accessed the digital learning platform, the enrollment is considered final.",
    refund_l4: "Cancellations made after the start date are not eligible for a return of funds, as the seat and resources have been fully allocated.",

    // Jewelry Elite Circle page EN
    nav_circle: "Jewelry Elite Circle",
    ec_hero_tag: "An Exclusive Professional Network",
    ec_hero_title: "<small>Jewelry</small><span>Elite Circle</span>",
    ec_hero_sub: "A curated network connecting every link of the jewelry value chain — suppliers - makers - designers - investors - and visionaries — across 16 specialized sectors",
    ec_hero_btn: "Request to Join",
    ec_intro_tag: "Why the Circle",
    ec_intro_title: "One Circle - Sixteen Sectors - Endless Opportunity",
    ec_intro_p: "The Jewelry Elite Circle brings the entire industry under one roof - Choose the sector that matches your business - connect with verified partners - and unlock offers - requests - and collaborations tailored to your field",
    ec_sectors_tag: "Explore the Field",
    ec_sectors_desc: "Select any field below to express your interest and join the network",
    ec_card_cta: "Join This Sector →",
    ec_s1_title: "Gemstone &amp; Pearl Supply",
    ec_s1_desc: "A dedicated platform for offers and requests for colored gemstones and pearls of various types - classifications - and quality grades",
    ec_s2_title: "Natural Diamond",
    ec_s2_desc: "A space for natural diamond merchants and suppliers to exchange offers - prices - certified certificates - and explore reliable sources",
    ec_s3_title: "Lab-Grown Diamonds (LGD)",
    ec_s3_desc: "A channel dedicated to the trade - supply - and discussion of the latest technologies and trends related to the lab-grown diamond market",
    ec_s4_title: "Machinery &amp; Tools Suppliers",
    ec_s4_desc: "A section to showcase and provide the latest equipment - 3D printers - and goldsmithing and maintenance tools needed by jewelry workshops and factories",
    ec_s5_title: "Gold &amp; Jewelry Factories and Workshops",
    ec_s5_desc: "An industrial platform that brings together factory owners and providers of manufacturing - casting - goldsmithing - and precious metal plating services to facilitate production processes",
    ec_s6_title: "Marketing Agencies",
    ec_s6_desc: "A channel to connect with specialists in digital marketing - content creation - advertising campaign management - and branding for the luxury and jewelry sector",
    ec_s7_title: "Jewelry Designers",
    ec_s7_desc: "A vibrant gathering place for designers to showcase their creations - discuss the latest design trends - and connect with factories and investors to turn models into real pieces",
    ec_s8_title: "Software &amp; ERP",
    ec_s8_desc: "A space dedicated to technical solutions - enterprise resource planning (ERP) systems - point-of-sale (POS) software - and inventory management that facilitate accounting and operational processes",
    ec_s9_title: "Investment Opportunities",
    ec_s9_desc: "A professional space to explore and discuss business partnerships - expansion opportunities - and available investments in the gold and jewelry sector",
    ec_s10_title: "Packaging &amp; Display Supplies",
    ec_s10_desc: "A section to showcase the latest luxury packaging solutions - boxes - bags - and display stands and props that highlight the brand identity in the best way",
    ec_s11_title: "Contractors",
    ec_s11_desc: "A platform to connect with contracting companies and specialized executers in equipping - building - and finishing jewelry showrooms and factories according to the required security and engineering standards",
    ec_s12_title: "Wholesale Supply",
    ec_s12_desc: "A space dedicated to merchants and suppliers to offer and request wholesale quantities of jewelry and ready-made gold pieces to supply retail stores",
    ec_s13_title: "Retail Shop Requirements",
    ec_s13_desc: "A section to discuss and provide all the daily operational and logistical needs required by jewelry showrooms and retail stores to ensure efficient workflow",
    ec_s14_title: "Startup Requirements",
    ec_s14_desc: "A dedicated space to support jewelry entrepreneurs and new ventures — covering licensing - sourcing - branding - and the essential building blocks needed to launch a successful jewelry business",
    ec_s15_title: "Consultants &amp; Experts",
    ec_s15_desc: "A channel dedicated to exchanging strategic consultations and specialized expertise in the management - operation - and development of jewelry businesses",
    ec_s16_title: "Interior / Showroom Design",
    ec_s16_desc: "A dedicated space to discuss the latest trends in jewelry showroom design - space planning - interior decor - and lighting that enhance the customer experience and highlight the beauty of the exhibits",
    ec_cta_title: "Ready to Join the <span>Circle</span>?",
    ec_cta_desc: "Tell us which field suits your interest and our team will add you within 24 hours",
    ec_cta_btn: "Request to Join"
  },

  ar: {
    nav_home: "الرئيسية",
    nav_services: "الخدمات",
    nav_consultations: "الاستشارات",
    nav_masterclass: "الماستركلاس",
    nav_contact: "تواصل معنا",

    // Consultations page AR
    cons_hero_tag: "الخبرة والإرشاد",
    cons_hero_title: "الاستشارات <span>التخصصية</span>",
    cons_hero_desc: "استشارات استراتيجية مبنية على عقود من الخبرة — نساعد الأفراد والمحلات والشركات على اتخاذ قرارات ذكية في التصميم والاستثمار والتطوير",
    cons_intro_p: "كل استشارة مصمّمة خصيصاً لأهدافك وتتسم بالخصوصية التامة. من جلسة تشخيصية واحدة إلى عقد تطوير شامل لمدة ستة أشهر، تجمع هذه البرامج بين الذوق الرفيع والدقة العلمية",
    cons_cta_title: "جاهز لحجز <span>استشارتك</span>؟",
    cons_cta_desc: "تواصل معنا اليوم — سيتم الرد خلال ٢٤ ساعة لتحديد موعد جلسة خاصة تناسب احتياجاتك",

    brand: "أوج الثقة",
    brand_sub: "خبرة في المجوهرات",
    cta_book: "احجز استشارة",
    cta_book_now: "احجز الآن",
    cta_learn: "اعرف المزيد",
    cta_enroll: "سجّل الآن",
    cta_contact: "تواصل معنا",

    hero_tag: "خبرة واستشارات المجوهرات",
    hero_title: "أوج <span>الثقة</span>",
    hero_sub: "من فكرة الى براند مجوهرات يترك بصمة",

    intro_tag: "عن أوج الثقة",
    intro_title: "أوج الثقة",
    intro_p1: "نحن الأوائل في العالم العربي في دمج المجوهرات بعلم النفس - إن نهجنا متجذر بعمق في دراسة علم النفس العيادي - حيث نتتبع كيف ينعكس اقتناء المجوهرات وارتداؤها على الذات والشخصية ويؤثر فيهما",
    intro_p2: "",

    services_tag: "ما نقدمه",
    services_title: "خدمات مميزة",
    s1_title: "تثمين المجوهرات",
    s1_text: "تثمين المجوهرات والاحجار الكريمة القديمة والمتوارثة من خلال خبرة عميقة في المجال وتقديم تقرير مفصل لكل قطعة يتم تثمينها",
    s2_title: "بناء براندات المجوهرات للشركات",
    s2_text: "نساعدك في بناء براند مجوهرات يعكس الفخامة والتميز",
    s3_title: "استشارات تطوير وبناء",
    s3_text: "جلسات استشارات تخصصية للمدراء والشركات والمصممين لبناء وتحسين العمل وزيادة الربحية",
    s4_title: "دورات تخصصية",
    s4_text: "دورات تخصصية في عالم المجوهرات معتمدة من مجلس الالماس العالمي ومختبرات تكنولوجيا المجوهرات",

    services_hero_tag: "الخبرة والاستشارة",
    services_hero_title: "خدمات مُصمّمة <span>للخبراء</span>",
    srv1_title: "تقييم الأحجار الخاص",
    srv1_desc: "تقييم دقيق وخاص لأحجارك الثمينة — من التحقق من المنشأ إلى التصنيف والتثمين",
    srv1_l1: "تقارير جيمولوجية معتمدة",
    srv1_l2: "تحليل المنشأ والمعالجة",
    srv1_l3: "تثمين حسب السوق",
    srv1_l4: "وثائق التأمين",
    srv2_title: "استشارات التصميم الخاص",
    srv2_desc: "من الفكرة إلى الإبداع، نصنع قطعاً فريدة تعكس إرثك وذوقك",
    srv2_l1: "جلسات تصميم خاصة",
    srv2_l2: "اختيار أمهر الحرفيين",
    srv2_l3: "معاينات ورسومات ثلاثية الأبعاد",
    srv2_l4: "إشراف كامل على الإنتاج",
    srv3_title: "الاستثمار والاقتناء",
    srv3_desc: "توجيه استراتيجي للمقتنين الباحثين عن أحجار نادرة وقطع تراثية كأصول طويلة المدى",
    srv3_l1: "التمثيل في المزادات العالمية",
    srv3_l2: "تنويع المحفظة",
    srv3_l3: "خدمات التوثيق",
    srv3_l4: "اقتناء من الممتلكات الخاصة",

    mc_hero_tag: "تعلّم من الخبير",
    mc_hero_title: "ماستركلاس <span>المجوهرات</span>",
    mc_hero_sub: "برنامج متعمّق وخاص للصاغة الطامحين والمقتنين والمهتمين",
    mc_intro_title: "اكتشف أسرار المجوهرات الراقية",
    mc_intro_p: "عبر اثنتي عشرة وحدة متعمّقة، ستستكشف فنّ وعلم وأعمال المجوهرات — مع أستاذ حقيقي في هذه الصنعة. الدفعات محدودة لضمان الاهتمام الشخصي",
    mc_curriculum_tag: "منهج البرنامج",
    mc_curriculum_title: "ما ستتقنه",
    mod1_title: "أساسيات علم الأحجار",
    mod1_text: "المعايير الأربعة، الخصائص البصرية، ولغة الأحجار النفيسة",
    mod2_title: "تمييز وتصنيف الألماس",
    mod2_text: "تدريب عملي بالعدسات والمجاهر وأحجار مرجعية معتمدة",
    mod3_title: "الأحجار الملوّنة بعمق",
    mod3_text: "الياقوت والسفير والزمرّد — المنشأ والمعالجة وديناميكيات السوق",
    mod4_title: "علم المعادن والحرفة",
    mod4_text: "الذهب والبلاتين والسبائك والتقنيات التقليدية للمعادن الثمينة",
    mod5_title: "التصميم والإرث",
    mod5_text: "الأساليب التاريخية، التأثيرات الثقافية، وبناء هوية تصميم",
    mod6_title: "التقييم والاستثمار",
    mod6_text: "طرق التثمين، دورات السوق، وبناء محفظة من المجوهرات",

    about_hero_tag: "القصة",
    about_hero_title: "شغفٌ <span>يمتد</span> لعمر كامل",
    about_intro_title: "تعرّف على حذيفة القيسي",
    about_p1: "حذيفة القيسي هو خبير ومستشار متخصص في عالم المجوهرات، يمتلك خبرة عميقة في تقييم الأحجار الكريمة، تصميم القطع الفاخرة، وفهم أدق تفاصيل سوق المجوهرات العالمي",
    about_p2: "يقدّم حذيفة استشارات احترافية مبنية على المعرفة والخبرة العملية، لمساعدة الأفراد والشركات على اتخاذ قرارات ذكية في الشراء، الاستثمار، والتصميم",
    about_timeline_tag: "الرحلة",
    about_timeline_title: "محطّات الإتقان",
    t1_year: "٢٠٠٣",
    t1_title: "بداية التدرّب",
    t1_text: "التحق بورشة معلّم صائغ في عمّان لتعلّم الحرفة التقليدية",
    t2_year: "٢٠١٠",
    t2_title: "شهادة علم الأحجار",
    t2_text: "حصل على شهادات من أبرز المعاهد الجيمولوجية الدولية",
    t3_year: "٢٠١٥",
    t3_title: "الاستشارة الخاصة",
    t3_text: "أسّس استشارته المستقلة لخدمة المقتنين حول العالم",
    t4_year: "٢٠٢٠",
    t4_title: "إطلاق الماستركلاس",
    t4_text: "أطلق برنامج ماستركلاس المجوهرات المعروف للصاغة الجدد",
    t5_year: "٢٠٢٦",
    t5_title: "حضور عالمي",
    t5_text: "مستشار موثوق لمجموعات ملكية وخاصة في ثلاث قارّات",
    stat1: "سنة من الخبرة",
    stat2: "عميل خاص",
    stat3: "قطعة تمّ تقييمها",
    stat4: "طالب في الماستركلاس",

    contact_hero_tag: "احجز الآن",
    contact_hero_title: "للحجز <span>والاستفسار</span>",
    contact_info_title: "استفسر عن خدماتنا الآن",
    contact_info_p: "نعامل كل استفسار بأقصى درجات الخصوصية. تواصل عبر النموذج أو القنوات أدناه",
    contact_email: "البريد الإلكتروني",
    contact_phone: "الهاتف",
    contact_location: "الموقع",
    contact_location_val: "عمّان - الأردن",
    contact_form_title: "أرسل رسالة",
    form_name: "الاسم الكامل",
    form_email: "البريد الإلكتروني",
    form_phone: "رقم الهاتف",
    form_subject: "الموضوع",
    form_service: "الخدمات المطلوبة",
    form_service_placeholder: "— اختر خدمة أو أكثر —",
    form_group_services: "الخدمات",
    form_group_consultations: "الاستشارات",
    form_group_masterclass: "الماستركلاس",
    form_service_opt1: "تقييم الأحجار",
    form_service_opt2: "التصميم الخاص",
    form_service_opt3: "استشارات استثمارية",
    form_service_opt4: "التسجيل في الماستركلاس",
    form_service_opt5: "خدمات الاستشارة",
    form_cons_opt1: "استشارة عامة",
    form_cons_opt2: "استشارات التطوير الشاملة",
    form_cons_opt3: "استشارات المنتجات",
    form_mc_opt1: "دورة تصميم المجوهرات",
    form_mc_opt2: "ورشة BRANDi للأعمال",
    form_mc_opt3: "الأحجار الكريمة واللؤلؤ",
    form_mc_opt4: "دورة الألماس",
    form_mc_opt5: "دبلوم مجوهرات التجزئة",
    form_mc_opt6: "بيع المجوهرات أونلاين",
    service_notice_label: "أنت تطلب:",
    card_request: "← اطلب الخدمة",
    card_learn_more: "← عرض التفاصيل",
    form_message: "رسالتك",
    form_optional: "(اختياري)",
    form_submit: "إرسال الرسالة",
    form_sending: "جاري الإرسال…",
    form_success: "تم استلام طلبك بنجاح، سيتم التواصل معك قريباً",
    form_error: "حدث خطأ ما. يرجى المحاولة مجدداً أو التواصل معنا مباشرة",
    form_badge: "استشارة مميزة",
    form_urgency: "عدد المقاعد محدود",
    contact_cta_title: "احجز الآن",
    contact_trust_line: "سيتم التواصل معك خلال ٢٤ ساعة",
    qc_whatsapp: "واتساب",
    qc_call: "اتصل الآن",
    qc_email: "راسلنا",

    // Masterclass Programs AR
    mc_programs_tag: "برامجنا",
    mc_programs_title: "اختر مسارك",
    mc_cert_section_tag: "الاعتماد الدولي",
    mc_cert_section_title: "برامج معتمدة دولياً",
    mc_cert_idc: "معتمد من مجلس الألماس العالمي (IDC)",
    mc_cert_jtr: "معتمد من مختبرات تكنولوجيا المجوهرات (JTR)",

    p1_tag: "تصميم المجوهرات",
    p1_title: "ماستركلاس تصميم المجوهرات",
    p1_desc: "رحلة شاملة عبر ١٦ محوراً في فن وعلم وحرفة تصميم المجوهرات — من الأسس الفكرية حتى المشروع التطبيقي النهائي، تليها ٣ أشهر من الإرشاد الشخصي مع الأستاذ حذيفة",
    p1_modules: "١٦ محوراً + متابعة ٣ أشهر",
    p1_m1: "المدخل الفكري لعالم تصميم المجوهرات",
    p1_m2: "تاريخ المجوهرات كمصدر للإلهام والتصميم",
    p1_m3: "عقلية مصمم المجوهرات والتفكير التصميمي",
    p1_m4: "تطوير الفكرة وبناء الـ Concept",
    p1_m5: "عناصر التصميم الجمالي في المجوهرات",
    p1_m6: "مبادئ التصميم وتوازن القطعة",
    p1_m7: "الأحجار الكريمة ودورها في التصميم",
    p1_m8: "المعادن وتأثيرها على الشكل والهوية",
    p1_m9: "الرسم اليدوي والتصور البصري",
    p1_m10: "التصميم الرقمي (CAD) وحدوده ودوره",
    p1_m11: "التصميم من أجل التصنيع والإنتاج",
    p1_m12: "العلاقة بين المصمم والصائغ والمصنع",
    p1_m13: "تصميم المجموعات (Jewelry Collections)",
    p1_m14: "تصميم المجوهرات وبناء الهوية البصرية",
    p1_m15: "التصميم والقيمة والتسعير",
    p1_m16: "مشروع تطبيقي نهائي (Capstone Project)",

    p2_tag: "ورشة الأعمال",
    p2_title: "BRANDi — ورشة أعمال المجوهرات",
    p2_desc: "ورشة عمل مكثفة تمنحك كل ما تحتاجه لتصبحي رائدة أعمال في مجال المجوهرات — تصميم وتصنيع وتسويق وبراندنج وبيع إلكتروني ومعارض",
    p2_duration: "٣ أسابيع · جلستان أسبوعياً · متابعة أسبوعية لمدة ٣ أشهر",
    p2_t1: "عالم المجوهرات",
    p2_t2: "تصميم المجوهرات",
    p2_t3: "بناء استراتيجية النمو",
    p2_t4: "التصنيع والإنتاج",
    p2_t5: "التسويق والبراندنج",
    p2_t6: "البيع أونلاين والمعارض",
    p2_t7: "تطوير البراند",

    p3_tag: "علم الأحجار",
    p3_title: "دورة الأحجار الكريمة واللؤلؤ",
    p3_desc: "كل ما تحتاجه من معلومات عن الأحجار ومصادرها وأسعارها وطرق بيعها وشرائها والتجارة بها. تشمل أكثر من ٣٠ نوعاً من الأحجار الطبيعية: الياقوت والزفير والزمرد والكهرمان والأمتيست والعقيق والألكسندريت والأكوامارين والسيترين والتوباز والفيروز واللازورد والمالاكايت والأونيكس والجارنت والتورمالين وغيرها",
    p3_cert: "معتمدة من IDC وJTR",

    p4_tag: "خبرة الألماس",
    p4_title: "ماستركلاس الألماس",
    p4_desc: "معرفة شاملة في مجال علم الألماس للتجارة والصناعة — من التصنيف والمختبرات العالمية إلى التمارين العملية ومصادر الألماس من مختلف الدول",
    p4_t1: "المعرفة الشاملة في علم الألماس",
    p4_t2: "كيف تتم عملية تقييم الألماس",
    p4_t3: "مختبرات الألماس العالمية وشهادات التقييم",
    p4_t4: "اللون والوزن والنقاء والقطع (المعايير الأربعة)",
    p4_t5: "تمارين عملية متنوعة على مجموعة من الأحجار",
    p4_t6: "تجارة الألماس للتجار وأصحاب المحلات",
    p4_t7: "مصادر الألماس الطبيعي والصناعي من دول متعددة",

    p5_tag: "دبلوم مهني",
    p5_title: "الدبلوم الشامل في المجوهرات للتجزئة",
    p5_subtitle: "دبلوم \"مستشار مجوهرات معتمد\"",
    p5_hours: "٧٠ ساعة من المحاضرات التخصصية",
    p5_desc: "برنامج مهني متكامل يغطي جميع جوانب أعمال مجوهرات التجزئة — مبيعات وامتثال وبناء علامة تجارية واستثمار",
    p5_t1: "مقدمة عن المجوهرات",
    p5_t2: "الحذر والأمان والالتزامات",
    p5_t3: "مهارات البيع للذهب والمجوهرات والبيع النفسي",
    p5_t4: "خدمة العملاء المتميزة لمحلات الذهب والمجوهرات",
    p5_t5: "مكافحة غسل الأموال الخاصة بقطاع الذهب",
    p5_t6: "بناء العلامة التجارية في الذهب والمجوهرات",
    p5_t7: "استراتيجيات تسويق العلامة التجارية",
    p5_t8: "بدء التجارة والاستثمار بالذهب مع دراسة جدوى متكاملة",

    p6_tag: "المبيعات الرقمية",
    p6_title: "دورة مهارات البيع أونلاين للذهب والمجوهرات",
    p6_desc: "اتقن فن بيع الذهب والفضة والأحجار الكريمة والمجوهرات أونلاين — من بناء الخطة التسويقية حتى الخدمات اللوجستية وحلول الدفع الإلكتروني",
    p6_t1: "بناء الخطة التسويقية",
    p6_t2: "التسويق والترويج والإعلانات الموجهة",
    p6_t3: "تحويل الاستفسار إلى بيع",
    p6_t4: "المتابعة المرنة للطلبات",
    p6_t5: "معالجة التردد في الشراء أونلاين",
    p6_t6: "تسعير المجوهرات للبيع أونلاين",
    p6_t7: "طرق العرض وكتابة الكابشن",
    p6_t8: "حلول وقنوات الدفع الإلكتروني الصحيحة",
    p6_t9: "فواتير البيع وتقنيات التحويل السريع",

    // About page AR — updated
    about_credentials_tag: "المؤهلات والاعتمادات",
    about_credentials_title: "خبير معتمد دولياً",
    cred_jtr: "معتمد من JTR — مختبرات تكنولوجيا المجوهرات",
    cred_idc: "معتمد من IDC — مجلس الألماس العالمي",
    cred_ceo: "المدير التنفيذي — مجموعة شركات",
    cred_expert: "يترأس فريقاً من الخبراء المتخصصين في جميع قطاعات صناعة المجوهرات",
    about_p3: "يجمع بين الذوق الرفيع والدقة العلمية، ليقدّم رؤية متكاملة ترتقي بعالم المجوهرات إلى مستوى أعلى من الاحترافية والتميّز",
    about_p4: "",
    about_companies_tag: "شركاؤنا",
    about_companies_title: "علامات تجارية خدمناها",
    about_countries_tag: "الحضور العالمي",
    about_countries_title: "الدول التي عملنا بها",

    footer_about_title: "حذيفة القيسي",
    footer_about_text: "خبير مجوهرات ومستشار معتمد، موثوق لدى المقتنين المتميّزين حول العالم",
    footer_links: "روابط سريعة",
    footer_services_title: "الخدمات",
    footer_cons_title: "الاستشارات",
    footer_cons1: "استشارة عامة",
    footer_cons2: "استشارات التطوير الشاملة",
    footer_cons3: "استشارات المنتجات",
    footer_connect: "تواصل معنا",
    footer_rights: "© ٢٠٢٦ أوج الثقة. جميع الحقوق محفوظة",
    footer_payments: "وسائل دفع آمنة ومعتمدة",

    // Legal / Policies
    legal_hero_tag: "المعلومات القانونية",
    legal_hero_title: "السياسات <span>والشروط</span>",
    legal_toc_privacy: "سياسة الخصوصية",
    legal_toc_delivery: "سياسة التسليم",
    legal_toc_terms: "الشروط والأحكام",
    legal_toc_refund: "سياسة الاسترداد والإلغاء",

    // Privacy Policy
    privacy_title: "سياسة الخصوصية",
    privacy_intro: "نحن مع حذيفة القيسي نُقدّر خصوصيتكم ونلتزم بحماية بياناتكم الشخصية. توضح سياسة الخصوصية هذه كيفية جمع معلوماتكم واستخدامها وحمايتها عند زيارة موقعنا الإلكتروني أو التسجيل في برامجنا",
    privacy_h1: "١. المعلومات التي نجمعها",
    privacy_p1: "نجمع المعلومات التي تساعدنا على تقديم تجربة شخصية وآمنة، وتشمل:",
    privacy_l1a: "المعلومات الشخصية:",
    privacy_l1b: "الاسم وعنوان البريد الإلكتروني ورقم الهاتف وعنوان الفوترة المُقدَّمة عند التسجيل أو الاستفسار",
    privacy_l2a: "بيانات الدفع:",
    privacy_l2b: "تُعالَج بأمان عبر بوابات دفع خارجية. لا نحتفظ ببيانات بطاقتكم الائتمانية على خوادمنا",
    privacy_l3a: "البيانات التقنية:",
    privacy_l3b: "عنوان IP ونوع المتصفح وأنماط الاستخدام المُجمَّعة عبر ملفات تعريف الارتباط لتحسين أداء الموقع",
    privacy_h2: "٢. كيف نستخدم معلوماتكم",
    privacy_p2: "نستخدم بياناتكم من أجل:",
    privacy_l4: "معالجة تسجيلات الدورات وإصدار الشهادات",
    privacy_l5: "تقديم خدمات الاستشارات والتقييمات المتخصصة",
    privacy_l6: "إرسال التحديثات والنشرات الإخبارية والعروض الترويجية (يمكنكم إلغاء الاشتراك في أي وقت)",
    privacy_l7: "تحسين تصميم الموقع وتجربة المستخدم",
    privacy_h3: "٣. حماية البيانات والأمان",
    privacy_p3: "نطبّق معايير أمان صناعية (تشفير SSL) لحماية معلوماتكم الشخصية من الوصول غير المصرّح به أو الإفصاح أو التعديل. يقتصر الوصول إلى بياناتكم على الموظفين المخوّلين المشاركين في تقديم الخدمة",
    privacy_h4: "٤. مشاركة الأطراف الخارجية",
    privacy_p4: "لا نبيع معلوماتكم الشخصية ولا نتاجر بها ولا نؤجّرها لأطراف ثالثة. نشارك البيانات فقط مع شركاء موثوقين ضروريين لعملياتنا، مثل:",
    privacy_l8: "معالجو المدفوعات",
    privacy_l9: "هيئات الاعتماد (مثل IDC وJTR) لإصدار شهاداتكم",
    privacy_l10: "مزودو خدمات البريد الإلكتروني للتواصل",
    privacy_h5: "٥. حقوقكم",
    privacy_p5: "يحق لكم:",
    privacy_l11: "طلب الاطلاع على بياناتكم الشخصية التي نحتفظ بها",
    privacy_l12: "طلب تصحيح أي معلومات غير دقيقة",
    privacy_l13: "طلب حذف بياناتكم، مع مراعاة الالتزامات القانونية أو التعاقدية",

    // Delivery Policy
    delivery_title: "سياسة وطريقة التسليم",
    delivery_h1: "١. التسليم الرقمي",
    delivery_p1: "تُسلَّم جميع مشاريع حذيفة القيسي رقمياً. لا نشحن منتجات مادية. يتم تقديم المحتوى عبر:",
    delivery_l1a: "المشاريع المباشرة عبر الإنترنت:",
    delivery_l1b: "تُنفَّذ عبر منصات احترافية (مثل Zoom أو Microsoft Teams)",
    delivery_l2a: "المواد الرقمية:",
    delivery_l2b: "تُرسَل الأدلة والقوالب ودراسات الجدوى بصيغة PDF إلكترونياً مع نتائج الأبحاث",
    delivery_h2: "٢. مواعيد التسليم",
    delivery_l3a: "الدبلومات المباشرة:",
    delivery_l3b: "يُرسَل رابط الاجتماع الافتراضي والجدول الزمني قبل ٤٨ ساعة على الأقل من الجلسة الأولى",
    delivery_l4a: "خدمات الاستشارة:",
    delivery_l4b: "يُرسَل رابط جدولة أول جلسة خلال ٢٤ ساعة من الحجز",
    delivery_h3: "٣. المتطلبات التقنية",
    delivery_p3: "لاستقبال خدماتنا والوصول إليها، يتحمّل المستخدم مسؤولية توفير اتصال إنترنت مستقر وعنوان بريد إلكتروني صحيح. لا يتحمّل حذيفة القيسي المسؤولية عن فشل التسليم الناجم عن إدخال بيانات بريد إلكتروني غير صحيحة",

    // Terms & Conditions
    terms_title: "الشروط والأحكام",
    terms_intro: "تحكم هذه الشروط والأحكام استخدامكم لموقعنا الإلكتروني والتسجيل في دبلوماتنا المهنية وخدمات الاستشارة. بالوصول إلى منصتنا أو شراء أي خدمة، فإنكم توافقون على الالتزام بهذه الشروط",
    terms_h1: "١. الخدمات المهنية والتسجيل",
    terms_l1a: "الأهلية:",
    terms_l1b: "بالتسجيل، تُقرّون بأنكم بلغتم ١٨ عاماً على الأقل وبأن المعلومات المُقدَّمة دقيقة",
    terms_l2a: "نطاق الخدمة:",
    terms_l2b: "تشمل خدماتنا تقييم المجوهرات المتخصص واستشارات العلامة التجارية وسلسلة الدبلومات",
    terms_h2: "٢. الدفع والأقساط",
    terms_l3a: "الرسوم:",
    terms_l3b: "جميع الرسوم معروضة بالدولار الأمريكي (USD)",
    terms_l4: "تُسدَّد جميع الرسوم مقدّماً",
    terms_obligation_title: "التزام الدفع:",
    terms_obligation_text: "الاشتراك في خطة التقسيط يُعدّ التزاماً بسداد كامل قيمة الرسوم. يترتّب على عدم سداد القسط الثاني تعليق الوصول وحجب الشهادات",
    terms_h3: "٣. الملكية الفكرية",
    terms_l5a: "حقوق النشر:",
    terms_l5b: "جميع المواد بما فيها مقاطع الفيديو وأدلة PDF واستراتيجيات العلامة التجارية ودراسات الجدوى هي حصراً ملكية فكرية لحذيفة القيسي",
    terms_l6a: "للاستخدام الشخصي فقط:",
    terms_l6b: "يمنحكم التسجيل ترخيصاً محدوداً وغير قابل للنقل. لا يحق لكم تسجيل أي محتوى أو نسخه أو إعادة توزيعه أو بيعه. سيُتّخذ الإجراء القانوني اللازم ضد أي استخدام غير مصرّح به لملكيتنا الفكرية",
    terms_h4: "٤. الشهادات",
    terms_p4: "تُصدَر الشهادات (من IDC أو JTR) فقط للطلاب الذين:",
    terms_l7: "أتمّوا الساعات المطلوبة",
    terms_l8: "اجتازوا التقييمات اللازمة",
    terms_l9: "ليس لديهم رصيد متأخر (جميع الأقساط مسدّدة)",
    terms_h5: "٥. تحديد المسؤولية",
    terms_l10: "على الرغم من تقديمنا إرشادات خبراء ودراسات جدوى اقتصادية، لا يضمن حذيفة القيسي تحقيق أرباح مالية محددة. يعتمد النجاح في صناعة المجوهرات على التطبيق الفردي وظروف السوق",
    terms_l11: "يستند «التقييم المتخصص» لدينا إلى الخبرة المهنية وبيانات السوق الحالية وقت إعداد التقرير",
    terms_h6: "٦. الإلغاء والاسترداد",
    terms_p6: "تخضع جميع حالات الإلغاء لسياسة الاسترداد والإلغاء الخاصة بنا، بما فيها رسوم إدارية بنسبة ١٠٪ لحالات الإلغاء قبل البدء وقاعدة «عدم الاسترداد» بعد انطلاق البرنامج",
    terms_h7: "٧. قواعد السلوك",
    terms_p7: "نحافظ على بيئة مهنية. أي تحرّش موجَّه نحو المدرّبين أو المشاركين، أو أي محاولة لتعطيل الجلسة المباشرة، سيؤدي إلى الإزالة الفورية من البرنامج دون استرداد للرسوم",

    // Refund & Cancellation Policy
    refund_title: "سياسة الاسترداد والإلغاء",
    refund_intro: "نُقدّر مع حذيفة القيسي الالتزام الذي يتخذه عملاؤنا نحو نموّهم المهني. صُمِّمت سياسة الإلغاء لدينا لإدارة مقاعد التسجيل المحدودة وجدول الخبراء بصورة عادلة",
    refund_h1: "١. الإلغاء العام",
    refund_p1: "يمكن لأي مستخدم طلب إلغاء تسجيله في أي دبلوما أو مشروع استشاري في أي وقت. غير أن توقيت طلب الإلغاء هو الذي يحدد النتيجة المالية",
    refund_h2: "٢. الإلغاء قبل بدء البرنامج",
    refund_l1: "إذا قُدِّم طلب الإلغاء قبل تاريخ البدء الرسمي للمشروع أو قبل منح حق الوصول إلى المواد المسجّلة، فستُطبَّق رسوم إدارية بنسبة ١٠٪",
    refund_l2: "يُعاد الرصيد المتبقي إلى العميل",
    refund_h3: "٣. الإلغاء بعد البدء",
    refund_l3: "بمجرد انطلاق المشروع رسمياً أو وصول المستخدم إلى منصة التعلّم الرقمية، يُعدّ التسجيل نهائياً",
    refund_l4: "لا يحق لمن يلغي بعد تاريخ البدء استرداد أي مبالغ، إذ تم تخصيص المقعد والموارد بالكامل",

    // Jewelry Elite Circle page AR
    nav_circle: "نخبة المجوهرات",
    ec_hero_tag: "شبكة مهنية حصرية",
    ec_hero_title: "<small>ملتقى</small><span>نخبة المجوهرات</span>",
    ec_hero_sub: "شبكة منتقاة تربط كل حلقة في سلسلة قيمة المجوهرات — الموردين والمصممين والمستثمرين وأصحاب الرؤى — عبر ١٦ مجال متخصص",
    ec_hero_btn: "اطلب الانضمام",
    ec_intro_tag: "لماذا النخبة",
    ec_intro_title: "دائرة واحدة - ستة عشر مجال - فرص لا حدود لها",
    ec_intro_p: "تجمع نخبة المجوهرات القطاع بأكمله تحت سقف واحد - اختر المجال الذي يناسب نشاطك وتواصل مع شركاء موثوقين واحصل على عروض وطلبات وشراكات مصممة خصيصا لمجالك ولإحتياجك",
    ec_sectors_tag: "استكشف المجالات",
    ec_sectors_title: "المجالات الـ ١٦",
    ec_sectors_desc: "اختر أي مجال أدناه للتعبير عن اهتمامك والانضمام إلى الشبكة",
    ec_card_cta: "انضم إلى هذا القطاع ←",

    ec_s1_title: "توريد الأحجار الكريمة واللؤلؤ",
    ec_s1_desc: "منصة مخصصة لعروض وطلبات الأحجار الكريمة الملونة واللؤلؤ بمختلف أنواعه وتصنيفاته ودرجات جودته",
    ec_s2_title: "الألماس الطبيعي",
    ec_s2_desc: "مساحة لتجار وموردي الألماس الطبيعي لتبادل العروض والأسعار والشهادات المعتمدة واستكشاف المصادر الموثوقة",
    ec_s3_title: "الألماس المصنع مخبريا",
    ec_s3_desc: "قناة مخصصة لتجارة وتوريد ومناقشة أحدث التقنيات والتوجهات المتعلقة بسوق الألماس المصنع مخبرياً",
    ec_s4_title: "موردو الآلات والأدوات",
    ec_s4_desc: "قسم لاستعراض وتوفير أحدث الأجهزة وطابعات ثلاثية الأبعاد ومعدات وأدوات الصياغة والصيانة التي تحتاجها ورش ومصانع المجوهرات",
    ec_s5_title: "مصانع وورش الذهب والمجوهرات",
    ec_s5_desc: "منصة صناعية تجمع أصحاب المصانع ومقدمي خدمات التصنيع والصب والصياغة وطلاء المعادن الثمينة لتسهيل العمليات الإنتاجية",
    ec_s6_title: "وكالات التسويق",
    ec_s6_desc: "قناة للتواصل مع المتخصصين في التسويق الرقمي وصناعة المحتوى وإدارة الحملات الإعلانية وبناء العلامات التجارية الخاصة بقطاع الرفاهية والمجوهرات",
    ec_s7_title: "مصممو المجوهرات",
    ec_s7_desc: "ملتقى حيوي للمصممين لعرض إبداعاتهم ومناقشة أحدث صيحات التصميم والتواصل مع المصانع والمستثمرين لتحويل النماذج إلى قطع مصنعة",
    ec_s8_title: "البرمجيات وأنظمة ERP",
    ec_s8_desc: "مساحة مخصصة للحلول التقنية وأنظمة تخطيط موارد المؤسسات وبرامج نقاط البيع وإدارة المخزون التي تسهل العمليات المحاسبية والتشغيلية",
    ec_s9_title: "الفرص الاستثمارية",
    ec_s9_desc: "مساحة مهنية لاستكشاف ومناقشة الشراكات التجارية وفرص التوسع والاستثمارات المتاحة في قطاع الذهب والمجوهرات",
    ec_s10_title: "مستلزمات التغليف والعرض",
    ec_s10_desc: "قسم لاستعراض أحدث حلول التغليف الفاخر والعلب والحقائب ومنصات ودعائم العرض التي تبرز هوية العلامة التجارية بأفضل صورة",
    ec_s11_title: "المقاولون",
    ec_s11_desc: "منصة للتواصل مع شركات المقاولات والمنفذين المتخصصين في تجهيز وبناء وتشطيب معارض ومصانع المجوهرات وفق المعايير الأمنية والهندسية المطلوبة",
    ec_s12_title: "توريد الجملة",
    ec_s12_desc: "مساحة مخصصة للتجار والموردين لعرض وطلب كميات الجملة من المجوهرات والقطع الذهبية الجاهزة لرفد متاجر التجزئة",
    ec_s13_title: "مستلزمات متاجر التجزئة",
    ec_s13_desc: "قسم مخصص لمناقشة وتوفير كافة الاحتياجات التشغيلية واللوجستية اليومية التي تتطلبها معارض ومتاجر تجزئة المجوهرات لضمان سير العمل بكفاءة",
    ec_s14_title: "متطلبات الشركات الناشئة",
    ec_s14_desc: "مساحة مخصصة لدعم رواد الأعمال والمشاريع الجديدة في قطاع المجوهرات — تشمل التراخيص والتوريد والعلامة التجارية وكل ما يلزم لإطلاق مشروع مجوهرات ناجح.",
    ec_s15_title: "الاستشاريون والخبراء",
    ec_s15_desc: "قناة مخصصة لتبادل الاستشارات الاستراتيجية والخبرات المتخصصة في إدارة وتشغيل وتطوير أعمال المجوهرات في السوق",
    ec_s16_title: "تصميم المعارض والديكور الداخلي",
    ec_s16_desc: "مساحة مخصصة لمناقشة أحدث توجهات تصميم معارض المجوهرات وتخطيط المساحات والديكور الداخلي والإضاءة التي تعزز من تجربة العملاء وتبرز جمال المعروضات",

    ec_cta_title: "هل أنت مستعد للانضمام إلى <span>النخبة</span>؟",
    ec_cta_desc: "أخبرنا اي مجال يناسب اهتمامك وسيقوم فريقنا بإضافتك خلال 24 ساعة",
    ec_cta_btn: "اطلب الانضمام"
  }
};

/* ---------- Language Switching ---------- */
function applyLanguage(lang) {
  const dict = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      // Use innerHTML so <span> highlights inside headings work
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.setAttribute('placeholder', dict[key]);
  });

  // Bilingual inline content (used on services page for large text blocks)
  document.querySelectorAll('.ar-text').forEach(el => {
    el.style.display = lang === 'ar' ? '' : 'none';
  });
  document.querySelectorAll('.en-text').forEach(el => {
    el.style.display = lang === 'en' ? '' : 'none';
  });

  const langBtn = document.getElementById('langToggle');
  if (langBtn) langBtn.textContent = lang === 'ar' ? 'EN' : 'ع';

  localStorage.setItem('lang', lang);
}

function toggleLanguage() {
  const current = localStorage.getItem('lang') || 'en';
  applyLanguage(current === 'en' ? 'ar' : 'en');
}

/* ---------- Theme Switching ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) themeBtn.textContent = theme === 'dark' ? '☀' : '☾';
  localStorage.setItem('theme', theme);
}

function toggleTheme() {
  const current = localStorage.getItem('theme') || 'light';
  applyTheme(current === 'light' ? 'dark' : 'light');
}

/* ---------- Mobile Menu ---------- */
function toggleMenu() {
  document.querySelector('.nav-links')?.classList.toggle('open');
}

/* ---------- Scroll Effects ---------- */
function handleScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}

/* Reveal on scroll using IntersectionObserver */
function initScrollReveal() {
  const items = document.querySelectorAll('.fade-in, .timeline-item');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(el => observer.observe(el));
}

/* ---------- Active Nav Link ---------- */
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === path) {
      link.classList.add('active');
    }
  });
}

/* ---------- Contact Form ---------- */
function handleContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const lang   = localStorage.getItem('lang') || 'en';
    const dict   = translations[lang];
    const btn    = form.querySelector('[type="submit"]');
    const sucEl  = document.getElementById('formSuccess');
    const errEl  = document.getElementById('formError');

    // Basic validation — name + phone required
    const name  = form.querySelector('[name="name"]');
    const phone = form.querySelector('[name="phone"]');
    if (!name?.value.trim() || !phone?.value.trim()) {
      if (errEl) {
        errEl.textContent = lang === 'ar'
          ? 'يرجى ملء الحقول المطلوبة (الاسم والهاتف).'
          : 'Please fill in the required fields (name and phone).';
        errEl.style.display = 'block';
        errEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }

    if (sucEl) sucEl.style.display = 'none';
    if (errEl) errEl.style.display = 'none';

    const origText      = btn.textContent;
    btn.disabled        = true;
    btn.textContent     = dict.form_sending || (lang === 'ar' ? 'جاري الإرسال…' : 'Sending…');

    try {
      const data = new FormData(form);
      data.append('_subject', 'New Inquiry — Auj Trust');
      data.append('_captcha', 'false');
      data.append('_template', 'table');

      const res = await fetch('https://formsubmit.co/ajax/Huthaifa.abdoallah@gmail.com', {
        method:  'POST',
        body:    data,
        headers: { Accept: 'application/json' }
      });

      if (res.ok) {
        if (sucEl) {
          const textEl = document.getElementById('formSuccessText');
          if (textEl) textEl.textContent = dict.form_success;
          else sucEl.textContent = dict.form_success;
          sucEl.style.display = 'flex';
          sucEl.classList.add('visible');
          sucEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        form.reset();
        clearStoredService();
        applyLanguage(lang);
      } else {
        throw new Error('server');
      }
    } catch {
      if (errEl) { errEl.textContent = dict.form_error; errEl.style.display = 'block'; }
    } finally {
      btn.disabled    = false;
      btn.textContent = origText;
    }
  });
}

/* ---------- Multi-select widget (services / consultations / masterclass) ---------- */
function initMultiSelect() {
  const ms = document.getElementById('multiServiceSelect');
  if (!ms) return null;

  const trigger     = ms.querySelector('.ms-trigger');
  const chipsBox    = ms.querySelector('.ms-chips');
  const placeholder = chipsBox.querySelector('.ms-placeholder');
  const dropdown    = ms.querySelector('.ms-dropdown');
  const hidden      = document.getElementById('formServiceValue');
  const subjEl      = document.getElementById('formSubject');

  function getCheckboxes() {
    return ms.querySelectorAll('.ms-option input[type="checkbox"]');
  }

  function saveToLocalStorage() {
    const selected = [];
    getCheckboxes().forEach(cb => {
      if (cb.checked) selected.push(cb.value);
    });
    try {
      localStorage.setItem(SELECTED_SERVICE_KEY, selected.join('||'));
    } catch (e) {}
  }

  function syncChips() {
    chipsBox.querySelectorAll('.ms-chip').forEach(el => el.remove());
    const selected = [];
    getCheckboxes().forEach(cb => {
      if (!cb.checked) return;
      const labelText = cb.parentElement.querySelector('span').textContent.trim();
      selected.push(cb.value);

      const chip = document.createElement('span');
      chip.className = 'ms-chip';
      const txt = document.createElement('span');
      txt.textContent = labelText;
      const x = document.createElement('span');
      x.className = 'ms-chip-x';
      x.dataset.val = cb.value;
      x.textContent = '×';
      chip.appendChild(txt);
      chip.appendChild(x);
      chipsBox.appendChild(chip);
    });
    placeholder.style.display = selected.length ? 'none' : '';
    if (hidden) hidden.value = selected.join(', ');
    if (subjEl) subjEl.value = selected.join(', ');
    saveToLocalStorage();
  }

  // Group accordion toggle
  ms.querySelectorAll('.ms-group-header').forEach(header => {
    header.addEventListener('click', (e) => {
      e.stopPropagation();
      header.closest('.ms-group').classList.toggle('open');
    });
  });

  trigger.addEventListener('click', (e) => {
    if (e.target.classList.contains('ms-chip-x')) return;
    ms.classList.toggle('open');
  });

  chipsBox.addEventListener('click', (e) => {
    if (!e.target.classList.contains('ms-chip-x')) return;
    e.stopPropagation();
    const val = e.target.dataset.val;
    getCheckboxes().forEach(cb => { if (cb.value === val) cb.checked = false; });
    syncChips();
  });

  dropdown.addEventListener('change', (e) => {
    if (e.target.matches('input[type="checkbox"]')) syncChips();
  });

  document.addEventListener('click', (e) => {
    if (!ms.contains(e.target)) ms.classList.remove('open');
  });

  // Re-render chip labels when language changes
  document.getElementById('langToggle')?.addEventListener('click', () => {
    setTimeout(syncChips, 60);
  });

  syncChips();

  // Pre-select an option (used by initContactFromURL); injects unknown values
  ms.preselect = (serviceName) => {
    const norm = (s) => (s || '').trim().toLowerCase();
    const target = norm(serviceName);
    let found = false;
    getCheckboxes().forEach(cb => {
      if (norm(cb.value) === target) { cb.checked = true; found = true; }
    });
    if (!found) {
      const label = document.createElement('label');
      label.className = 'ms-option';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = serviceName;
      input.checked = true;
      input.dataset.injected = 'true';
      const span = document.createElement('span');
      span.textContent = serviceName;
      label.appendChild(input);
      label.appendChild(span);
      dropdown.appendChild(label);
    }
    syncChips();
  };

  return ms;
}

/* ---------- Pre-fill form from URL param or localStorage ---------- */
const SELECTED_SERVICE_KEY = 'selectedServices';

function initContactFromURL() {
  const ms = document.getElementById('multiServiceSelect');
  if (!ms) return;

  const params  = new URLSearchParams(window.location.search);
  const fromURL = params.get('service');

  // Load accumulated list from storage
  let stored = [];
  try {
    const raw = localStorage.getItem(SELECTED_SERVICE_KEY);
    if (raw) stored = raw.split('||').map(s => s.trim()).filter(Boolean);
  } catch (e) {}

  // Add the new URL value if not already in the list
  if (fromURL && !stored.includes(fromURL)) {
    stored.push(fromURL);
    try { localStorage.setItem(SELECTED_SERVICE_KEY, stored.join('||')); } catch (e) {}
  }

  if (stored.length === 0) return;

  // Pre-select every accumulated service
  stored.forEach(name => {
    if (typeof ms.preselect === 'function') ms.preselect(name);
  });

  // Show "You are requesting: X, Y …" notice
  const notice     = document.getElementById('serviceNotice');
  const noticeName = document.getElementById('serviceNoticeName');
  if (notice && noticeName) {
    noticeName.textContent = stored.join(', ');
    notice.style.display = 'flex';
  }

  // Scroll to form section and highlight
  const section = document.getElementById('contact-section');
  if (section) {
    setTimeout(() => {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const formEl = document.getElementById('contactForm');
      if (formEl) {
        formEl.classList.add('form-highlight');
        setTimeout(() => formEl.classList.remove('form-highlight'), 2000);
      }
    }, 350);
  }
}

/* Clear the persisted service after a successful submission */
function clearStoredService() {
  try { localStorage.removeItem(SELECTED_SERVICE_KEY); } catch (e) {}
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  const savedLang = localStorage.getItem('lang') || 'en';

  applyTheme(savedTheme);
  applyLanguage(savedLang);

  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
  document.getElementById('langToggle')?.addEventListener('click', toggleLanguage);
  document.getElementById('menuToggle')?.addEventListener('click', toggleMenu);

  window.addEventListener('scroll', handleScroll);
  handleScroll();

  setActiveNav();
  initScrollReveal();
  handleContactForm();
  initMultiSelect();
  initContactFromURL();
});
