
    /* =====================================================================
       1. STATE & CONSTANTS
       ===================================================================== */
    let currentLang = 'en'; // 'en' | 'ur'
    let currentTab = 'services';
    let selectedCategory = 'all';
    let activeDetailServiceId = null;
    let activeDetailTierIdx = 0;

    let chartCategoryInstance = null;
    let chartCityInstance = null;

    const STORAGE_KEY_CHECKLIST = 'haqfee_checklist_v1';

    /* =====================================================================
       2. BILINGUAL UI DICTIONARY (100% EN <-> UR)
       ===================================================================== */
    const UI = {
      en: {
        brandTitle: 'HaqFee Pakistan',
        brandSubtitle: 'Official Fees • Zero Bribes',
        navWizardBtn: 'First-Time Wizard',
        langToggle: 'اردو',
        quaidQuote: '"One of the biggest curses from which India is suffering... is bribery and corruption. That really is a poison. We must put that down with an iron hand."',
        quaidAuthor: '— Quaid-e-Azam (Aug 11, 1947)',
        tabs: [
          { id: 'services', label: 'Services & Guide', icon: 'book-open' },
          { id: 'checker', label: 'Fee Checker', icon: 'calculator' },
          { id: 'checklist', label: 'Document Checklist', icon: 'clipboard-check' },
          { id: 'report', label: 'Report Overcharge', icon: 'megaphone' },
          { id: 'rights', label: 'Rights & Helplines', icon: 'shield' }
        ],
        heroBadge: 'Verified Official Schedules • Last Checked: Dec 2026',
        heroTitle: 'Know the Official Fee. Refuse Bribes & Touts.',
        heroDesc: 'An English & Urdu public-service guide for first-time CNIC, Passport, and Punjab Driving Licence applicants. Check official fees, prepare documents, and expose overcharging.',
        searchPlaceholder: 'Search CNIC, Passport, Learner, B-Form, Urgent...',
        heroWizardBtn: 'First-Time Wizard',
        categories: [
          { id: 'all', label: 'All Services (9)' },
          { id: 'nadra', label: 'NADRA (CNIC / B-Form)' },
          { id: 'passport', label: 'Passport (DGIP)' },
          { id: 'dlims', label: 'Driving Licence (Punjab)' }
        ],
        startingFrom: 'Official Fee from',
        processingTime: 'Time',
        viewGuide: 'View Steps & Fees',
        verifiedBadge: 'Verified Dec 2026',
        noServicesFound: 'No matching services found. Try another search term.',
        // Detail Modal
        selectTier: 'Select Processing / Validity Tier',
        officialFee: 'Official Fee',
        estTime: 'Processing Time',
        paymentChannels: 'Official Payment Channels (Never pay cash to agents)',
        officeSteps: 'Official Office Steps',
        redFlagsTitle: 'Common Agent Tricks & Red Flags',
        btnCheckFee: 'Check an Asked Fee',
        btnOpenChecklist: 'Document Checklist',
        btnShowProof: 'Show Official Fee Card',
        sourceLabel: 'Official Source',
        // Proof Card
        proofHeader: 'OFFICIAL GOVERNMENT FEE CARD',
        proofSub: 'HaqFee Pakistan — Citizen Integrity Reference',
        proofDisclaimer: 'Pay ONLY via official PSID / Bank Challan / e-Sahulat counter and demand a computerized receipt.',
        close: 'Close',
        // Wizard
        wizardTitle: 'First-Time Applicant Wizard',
        wizardStep1: 'Step 1: What do you need to apply for?',
        wizardStep2: 'Step 2: Choose your specific document:',
        wizardBack: 'Back',
        // Fee Checker
        checkerTitle: 'Fee Checker — "Is This Too High?"',
        checkerSubtitle: 'Enter the amount an agent or person asked you to pay and instantly see if you are being overcharged.',
        checkerBadge: 'Instant Overcharge Detector',
        lblChkService: '1. Select Service',
        lblChkTier: '2. Select Speed / Validity Tier',
        lblChkOfficialRef: 'Official Government Fee',
        lblChkAsked: '3. Amount You Were Asked to Pay (PKR)',
        lblQuickTest: 'Quick test:',
        lblChkCourier: 'Include legitimate courier / e-Sahulat delivery (~PKR 250)',
        lblChkCourierDesc: 'Adds PKR 250 allowance if you opted for home delivery or e-Sahulat biometric fee.',
        chkPromptTitle: 'Enter an asked amount to check',
        chkPromptDesc: 'Type the amount requested by an agent, shop, or counter staff on the left to compare it with the official government fee.',
        verdictFairTitle: 'Official & Fair Amount',
        verdictFairDesc: 'This matches the official government fee. Still, ALWAYS pay at the official bank/PSID counter and insist on a computerized receipt.',
        verdictSlightTitle: 'Slight Extra Charge Detected',
        verdictSlightDesc: 'This is 1%–15% above the official fee. Ask for an itemized official government challan (PSID) before paying anything extra.',
        verdictAlertTitle: 'OVERCHARGE ALERT — Likely Agent Fee / Bribe!',
        verdictAlertDesc: 'Do NOT pay middlemen! You can complete this yourself at the official counter or online portal and save your hard-earned money.',
        lblAskedAmt: 'Asked Amount',
        lblExtraOvercharge: 'Extra Overcharge',
        btnReportThis: 'Report This Overcharge Anonymously',
        // Checklist
        checklistTitle: 'Interactive Document Checklist',
        checklistSubtitle: 'Tick off your required original documents and photocopies before visiting the office to avoid repeat trips.',
        btnResetChecklist: 'Reset',
        btnPrintChecklist: 'Print Checklist',
        lblClSelect: 'Choose Service',
        lblClProgress: 'Readiness Progress',
        clReadyTitle: 'Ready for Office Visit! Zero Repeat Trips.',
        clReadyDesc: 'You have all required documents ready. Go directly to the official token counter and ignore touts outside.',
        proTip: 'Pro Tip',
        // Report & Dashboard
        kpiTotalReports: 'Anonymous Reports',
        kpiTotalExtra: 'Total Extra PKR Flagged',
        kpiAvgExtra: 'Avg. Overcharge',
        kpiTopService: 'Most Overcharged',
        repFormTitle: 'Report an Overcharge',
        repPrivacyBadge: '100% Anonymous — No name, CNIC, phone number, or IP address is collected or stored.',
        lblRepService: 'Service',
        lblRepTier: 'Tier / Validity',
        lblRepCity: 'City',
        lblRepOffice: 'Specific Office / Area (Optional)',
        phRepOffice: 'e.g. NADRA Mega Center Shimla Pahari',
        lblRepOfficial: 'Official Fee (PKR)',
        lblRepAsked: 'Amount Asked (PKR)',
        lblRepExtraCalc: 'Calculated Extra Overcharge:',
        lblRepWho: 'Who Asked for Extra Money?',
        lblRepNote: 'Optional Note (No personal info)',
        phRepNote: 'e.g. Agent outside gate claimed system is down...',
        btnSubmitReport: 'Submit Anonymous Report',
        reportSaveError: 'The report could not be saved. Check your connection and try again.',
        loadError: 'Some guide data could not be loaded. Refresh the page to try again.',
        chart1Title: 'Avg. Overcharge (PKR) by Category',
        chart2Title: 'Reports Breakdown by City',
        feedTitle: 'Live Community Transparency Feed',
        feedSubtitle: 'Includes 12 community sample reports + your submitted reports',
        btnExportCsv: 'Export CSV',
        allCities: 'All Cities',
        allCategories: 'All Categories',
        askedLabel: 'Asked',
        officialLabel: 'Official',
        extraLabel: 'Extra',
        confirmTitle: 'Report Submitted Anonymously!',
        confirmDesc: 'Thank you for standing up for integrity. Your report has been added to the live transparency dashboard.',
        confirmRef: 'Anonymous Reference ID',
        confirmHelplineNote: 'You can also file an official complaint via Pakistan Citizen Portal or call Punjab Anti-Corruption (0800-09999).',
        // Rights & Helplines
        rightsScriptsTitle: 'What to Say When Asked for Extra Money',
        rightsScriptsSub: 'Polite yet firm responses you can use or show at any public office. Tap to copy.',
        copyBtn: 'Copy',
        copiedMsg: 'Copied to clipboard!',
        rightsPortalsTitle: 'Official Digital Self-Service Portals',
        rightsPortalsSub: 'Skip lines and avoid agents completely by applying or generating PSID online.',
        visitPortal: 'Open Portal',
        rightsHelplinesTitle: 'Official Anti-Corruption & Complaint Helplines',
        rightsHelplinesSub: 'Report bribery, touts, or staff misconduct directly to official government authorities.',
        // Footer
        footerBrand: 'HaqFee Pakistan (حق فیس)',
        footerTeam: 'Built by Team C4coders — Digital Pakistan Mini Hackathon: Web (Problem 3: Integrity & Honest Public Services)',
        footerDisclaimer: 'Disclaimer: Fee schedules are compiled from official public notifications (NADRA, DGIP, DLIMS Punjab) as of Dec 2026. Citizens should always verify final PSID amounts on official government portals.',
        footerCopy: '© 2026 Team C4coders. Open Civic-Tech Initiative.',
        footerTagline: 'Pakistan Zindabad • Integrity First'
      },
      ur: {
        brandTitle: 'حق فیس پاکستان',
        brandSubtitle: 'سرکاری فیس • رشوت سے پاک پاکستان',
        navWizardBtn: 'پہلی بار رہنما',
        langToggle: 'English',
        quaidQuote: '"سب سے بڑی لعنتوں میں سے ایک جس کا سامنا ہمیں ہے، وہ رشوت ستانی اور بدعنوانی ہے۔ یہ واقعی ایک زہر ہے۔ ہمیں اسے آہنی ہاتھوں سے کچلنا ہوگا۔"',
        quaidAuthor: '— قائداعظم محمد علی جناح (11 اگست 1947)',
        tabs: [
          { id: 'services', label: 'خدمات اور رہنمائی', icon: 'book-open' },
          { id: 'checker', label: 'فیس چیکر', icon: 'calculator' },
          { id: 'checklist', label: 'دستاویزات چیک لسٹ', icon: 'clipboard-check' },
          { id: 'report', label: 'زائد فیس رپورٹ', icon: 'megaphone' },
          { id: 'rights', label: 'حقوق اور ہیلپ لائنز', icon: 'shield' }
        ],
        heroBadge: 'تصدیق شدہ سرکاری فیسیں • آخری جانچ: دسمبر 2026',
        heroTitle: 'سرکاری فیس جانیں۔ رشوت اور ایجنٹوں کو نہ کہیں۔',
        heroDesc: 'شناختی کارڈ، پاسپورٹ اور پنجاب ڈرائیونگ لائسنس کے لیے پہلی بار درخواست دینے والوں کی مکمل اردو و انگریزی رہنمائی۔ سرکاری فیس چیک کریں اور زائد وصولی رپورٹ کریں۔',
        searchPlaceholder: 'شناختی کارڈ، پاسپورٹ، لرنر، بے فارم، ارجنٹ تلاش کریں...',
        heroWizardBtn: 'پہلی بار رہنما',
        categories: [
          { id: 'all', label: 'تمام خدمات (9)' },
          { id: 'nadra', label: 'نادرا (شناختی کارڈ / بے فارم)' },
          { id: 'passport', label: 'پاسپورٹ (DGIP)' },
          { id: 'dlims', label: 'ڈرائیونگ لائسنس (پنجاب)' }
        ],
        startingFrom: 'سرکاری فیس از',
        processingTime: 'مدت',
        viewGuide: 'فیس اور مراحل دیکھیں',
        verifiedBadge: 'تصدیق شدہ دسمبر 2026',
        noServicesFound: 'کوئی سروس نہیں ملی۔ براہ کرم کوئی اور لفظ تلاش کریں۔',
        // Detail Modal
        selectTier: 'کیٹیگری / مدت منتخب کریں',
        officialFee: 'سرکاری فیس',
        estTime: 'تخمینی وقت',
        paymentChannels: 'فیس جمع کروانے کے سرکاری ذرائع (ایجنٹ کو نقد رقم نہ دیں)',
        officeSteps: 'دفتر کے سرکاری مراحل',
        redFlagsTitle: 'ایجنٹوں کے عام دھوکے اور احتیاطی تدابیر',
        btnCheckFee: 'مانگی گئی فیس چیک کریں',
        btnOpenChecklist: 'دستاویزات چیک لسٹ',
        btnShowProof: 'سرکاری فیس کارڈ دکھائیں',
        sourceLabel: 'سرکاری ویب سائٹ',
        // Proof Card
        proofHeader: 'سرکاری فیس کارڈ',
        proofSub: 'حق فیس پاکستان — شہری آگاہی حوالہ',
        proofDisclaimer: 'فیس صرف سرکاری PSID / بینک چالان / ای سہولت کاؤنٹر پر جمع کروائیں اور کمپیوٹرائزڈ رسید ضرور لیں۔',
        close: 'بند کریں',
        // Wizard
        wizardTitle: 'پہلی بار درخواست گزار رہنما',
        wizardStep1: 'مرحلہ 1: آپ کس سروس کے لیے درخواست دینا چاہتے ہیں؟',
        wizardStep2: 'مرحلہ 2: اپنی مطلوبہ دستاویز منتخب کریں:',
        wizardBack: 'واپس',
        // Fee Checker
        checkerTitle: 'فیس چیکر — "کیا یہ رقم زیادہ ہے؟"',
        checkerSubtitle: 'ایجنٹ یا کسی شخص کی مانگی گئی رقم درج کریں اور فوراً جانیں کہ آپ سے کتنے زائد پیسے مانگے جا رہے ہیں۔',
        checkerBadge: 'فوری زائد فیس چیکر',
        lblChkService: '1. سروس منتخب کریں',
        lblChkTier: '2. کیٹیگری / مدت منتخب کریں',
        lblChkOfficialRef: 'سرکاری فیس',
        lblChkAsked: '3. آپ سے مانگی گئی رقم (روپے)',
        lblQuickTest: 'فوری ٹیسٹ:',
        lblChkCourier: 'جائز کوریئر / ای سہولت چارجز شامل کریں (~250 روپے)',
        lblChkCourierDesc: 'اگر آپ نے ہوم ڈیلیوری یا ای سہولت بائیومیٹرک منتخب کیا ہے تو 250 روپے کا مارجن شامل کریں۔',
        chkPromptTitle: 'جانچنے کے لیے مانگی گئی رقم درج کریں',
        chkPromptDesc: 'سرکاری فیس سے موازنہ کرنے کے لیے بائیں جانب ایجنٹ یا کاؤنٹر سے مانگی گئی رقم لکھیں۔',
        verdictFairTitle: 'سرکاری اور درست فیس',
        verdictFairDesc: 'یہ رقم سرکاری فیس کے مطابق ہے۔ پھر بھی ہمیشہ سرکاری بینک/PSID کاؤنٹر پر فیس جمع کروائیں اور رسید لیں۔',
        verdictSlightTitle: 'معمولی زائد رقم کا شبہ',
        verdictSlightDesc: 'یہ سرکاری فیس سے 1% تا 15% زیادہ ہے۔ ادائیگی سے پہلے تفصیلی سرکاری چالان (PSID) کا مطالبہ کریں۔',
        verdictAlertTitle: 'زائد فیس الرٹ — ممکنہ ایجنٹ فیس / رشوت!',
        verdictAlertDesc: 'ایجنٹوں کو پیسے نہ دیں! آپ خود سرکاری کاؤنٹر یا آن لائن پورٹل سے یہ کام کروا کر اپنے پیسے بچا سکتے ہیں۔',
        lblAskedAmt: 'مانگی گئی رقم',
        lblExtraOvercharge: 'زائد رقم',
        btnReportThis: 'اس زائد فیس کی گمنام رپورٹ کریں',
        // Checklist
        checklistTitle: 'دستاویزات چیک لسٹ',
        checklistSubtitle: 'دفتر جانے سے پہلے تمام اصل دستاویزات اور فوٹو کاپیاں چیک کر لیں تاکہ بار بار چکر نہ لگانے پڑیں۔',
        btnResetChecklist: 'ری سیٹ',
        btnPrintChecklist: 'پرنٹ کریں',
        lblClSelect: 'سروس منتخب کریں',
        lblClProgress: 'تیاری کی صورتحال',
        clReadyTitle: 'دفتر جانے کے لیے مکمل تیار!',
        clReadyDesc: 'آپ کے پاس تمام ضروری دستاویزات موجود ہیں۔ سیدھے سرکاری ٹوکن کاؤنٹر پر جائیں اور باہر کھڑے ایجنٹوں کو نظر انداز کریں۔',
        proTip: 'اہم مشورہ',
        // Report & Dashboard
        kpiTotalReports: 'کل گمنام رپورٹس',
        kpiTotalExtra: 'کل زائد رقم (روپے)',
        kpiAvgExtra: 'اوسط زائد وصولی',
        kpiTopService: 'سب سے زیادہ متاثرہ سروس',
        repFormTitle: 'زائد فیس کی گمنام رپورٹ',
        repPrivacyBadge: '100% گمنام — آپ کا نام، شناختی کارڈ، فون نمبر یا آئی پی محفوظ نہیں کیا جاتا۔',
        lblRepService: 'سروس',
        lblRepTier: 'کیٹیگری / مدت',
        lblRepCity: 'شہر',
        lblRepOffice: 'دفتر یا علاقہ (اختیاری)',
        phRepOffice: 'مثلاً نادرا میگا سینٹر شملہ پہاڑی',
        lblRepOfficial: 'سرکاری فیس (روپے)',
        lblRepAsked: 'مانگی گئی رقم (روپے)',
        lblRepExtraCalc: 'زائد وصولی کا حساب:',
        lblRepWho: 'زائد رقم کس نے مانگی؟',
        lblRepNote: 'اضافی نوٹ (ذاتی معلومات نہ لکھیں)',
        phRepNote: 'مثلاً گیٹ کے باہر ایجنٹ نے کہا سسٹم بند ہے...',
        btnSubmitReport: 'گمنام رپورٹ جمع کروائیں',
        reportSaveError: 'رپورٹ محفوظ نہیں ہو سکی۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔',
        loadError: 'کچھ رہنما معلومات لوڈ نہیں ہو سکیں۔ دوبارہ کوشش کے لیے صفحہ تازہ کریں۔',
        chart1Title: 'کیٹیگری کے لحاظ سے اوسط زائد فیس (روپے)',
        chart2Title: 'شہروں کے لحاظ سے رپورٹس',
        feedTitle: 'لائیو کمیونٹی شفافیت فیڈ',
        feedSubtitle: '12 نمونہ کمیونٹی رپورٹس + آپ کی جمع کردہ رپورٹس',
        btnExportCsv: 'CSV ڈاؤن لوڈ',
        allCities: 'تمام شہر',
        allCategories: 'تمام کیٹیگریز',
        askedLabel: 'مانگی گئی',
        officialLabel: 'سرکاری',
        extraLabel: 'زائد',
        confirmTitle: 'رپورٹ کامیابی سے جمع ہوگئی!',
        confirmDesc: 'دیانتداری کے لیے آواز اٹھانے کا شکریہ۔ آپ کی رپورٹ لائیو شفافیت ڈیش بورڈ میں شامل کر دی گئی ہے۔',
        confirmRef: 'گمنام حوالہ نمبر',
        confirmHelplineNote: 'آپ پاکستان سٹیزن پورٹل یا پنجاب اینٹی کرپشن (0800-09999) پر بھی باضابطہ شکایت درج کروا سکتے ہیں۔',
        // Rights & Helplines
        rightsScriptsTitle: 'زائد پیسے مانگنے پر کیا کہیں؟',
        rightsScriptsSub: 'شائستہ مگر مضبوط جملے جو آپ کسی بھی سرکاری دفتر میں بول یا دکھا سکتے ہیں۔ کاپی کرنے کے لیے کلک کریں۔',
        copyBtn: 'کاپی کریں',
        copiedMsg: 'کلپ بورڈ پر کاپی ہوگیا!',
        rightsPortalsTitle: 'سرکاری آن لائن پورٹلز',
        rightsPortalsSub: 'لائنوں اور ایجنٹوں سے بچنے کے لیے آن لائن درخواست دیں یا PSID بنائیں۔',
        visitPortal: 'پورٹل کھولیں',
        rightsHelplinesTitle: 'سرکاری اینٹی کرپشن اور شکایت ہیلپ لائنز',
        rightsHelplinesSub: 'رشوت، ایجنٹ مافیا یا بدسلوکی کی شکایت براہِ راست سرکاری اداروں کو کریں۔',
        // Footer
        footerBrand: 'حق فیس پاکستان (HaqFee)',
        footerTeam: 'ٹیم C4coders کی کاوش — ڈیجیٹل پاکستان منی ہیکاتھون: ویب (مسئلہ 3: دیانتداری اور شفاف عوامی خدمات)',
        footerDisclaimer: 'نوٹ: فیسوں کی تفصیلات دسمبر 2026 تک کے سرکاری نوٹیفکیشنز (نادرا، پاسپورٹ، پنجاب ڈرائیونگ لائسنس) سے لی گئی ہیں۔ حتمی فیس ہمیشہ سرکاری پورٹل پر تصدیق کریں۔',
        footerCopy: '© 2026 ٹیم C4coders۔ عوامی آگاہی منصوبہ۔',
        footerTagline: 'پاکستان زندہ باد • دیانتداری اولین ترجیح'
      }
    };

    /* =====================================================================
       3. OFFICIAL SERVICES DATABASE (9 SERVICES, FULL EN & UR)
       ===================================================================== */
    let SERVICES = [];
    let CITIES = [];
    let WHO_ASKED = [];
    let SCRIPTS = [];
    let PORTALS = [];
    let HELPLINES = [];
    let REPORTS = [];

    /* =====================================================================
       5. STORAGE HELPERS
       ===================================================================== */
    function getReports() {
      return REPORTS;
    }

    function getChecklistState() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY_CHECKLIST) || '{}');
      } catch (e) { return {}; }
    }

    function saveChecklistState(state) {
      try { localStorage.setItem(STORAGE_KEY_CHECKLIST, JSON.stringify(state)); } catch (e) {}
    }

    /* =====================================================================
       6. CORE UI & LANGUAGE ENGINE
       ===================================================================== */
    function t(key) { return UI[currentLang][key]; }
    function formatPKR(n) { return 'PKR ' + Number(n || 0).toLocaleString('en-PK'); }

    function toggleLanguage() {
      currentLang = currentLang === 'en' ? 'ur' : 'en';
      document.documentElement.dir = currentLang === 'ur' ? 'rtl' : 'ltr';
      document.documentElement.lang = currentLang;
      applyTranslations();
    }

    function applyTranslations() {
      // Header & Quote
      document.getElementById('brand-title').textContent = t('brandTitle');
      document.getElementById('brand-subtitle').textContent = t('brandSubtitle');
      document.getElementById('nav-wizard-btn').textContent = t('navWizardBtn');
      document.getElementById('lang-toggle-label').textContent = t('langToggle');
      document.getElementById('quaid-quote-text').textContent = t('quaidQuote');
      document.getElementById('quaid-quote-author').textContent = t('quaidAuthor');

      // Hero
      document.getElementById('hero-badge').textContent = t('heroBadge');
      document.getElementById('hero-title').textContent = t('heroTitle');
      document.getElementById('hero-desc').textContent = t('heroDesc');
      document.getElementById('service-search').placeholder = t('searchPlaceholder');
      document.getElementById('hero-wizard-btn').textContent = t('heroWizardBtn');

      // Checker static labels
      document.getElementById('checker-title').textContent = t('checkerTitle');
      document.getElementById('checker-subtitle').textContent = t('checkerSubtitle');
      document.getElementById('checker-badge').textContent = t('checkerBadge');
      document.getElementById('lbl-chk-service').textContent = t('lblChkService');
      document.getElementById('lbl-chk-tier').textContent = t('lblChkTier');
      document.getElementById('lbl-chk-official-ref').textContent = t('lblChkOfficialRef');
      document.getElementById('lbl-chk-asked').textContent = t('lblChkAsked');
      document.getElementById('lbl-quick-test').textContent = t('lblQuickTest');
      document.getElementById('lbl-chk-courier').textContent = t('lblChkCourier');
      document.getElementById('lbl-chk-courier-desc').textContent = t('lblChkCourierDesc');

      // Checklist static labels
      document.getElementById('checklist-title').textContent = t('checklistTitle');
      document.getElementById('checklist-subtitle').textContent = t('checklistSubtitle');
      document.getElementById('btn-reset-checklist').textContent = t('btnResetChecklist');
      document.getElementById('btn-print-checklist').textContent = t('btnPrintChecklist');
      document.getElementById('lbl-cl-select').textContent = t('lblClSelect');
      document.getElementById('lbl-cl-progress').textContent = t('lblClProgress');
      document.getElementById('cl-ready-title').textContent = t('clReadyTitle');
      document.getElementById('cl-ready-desc').textContent = t('clReadyDesc');

      // Report static labels
      document.getElementById('rep-form-title').textContent = t('repFormTitle');
      document.getElementById('rep-privacy-badge').textContent = t('repPrivacyBadge');
      document.getElementById('lbl-rep-service').textContent = t('lblRepService');
      document.getElementById('lbl-rep-tier').textContent = t('lblRepTier');
      document.getElementById('lbl-rep-city').textContent = t('lblRepCity');
      document.getElementById('lbl-rep-office').textContent = t('lblRepOffice');
      document.getElementById('rep-office').placeholder = t('phRepOffice');
      document.getElementById('lbl-rep-official').textContent = t('lblRepOfficial');
      document.getElementById('lbl-rep-asked').textContent = t('lblRepAsked');
      document.getElementById('lbl-rep-extra-calc').textContent = t('lblRepExtraCalc');
      document.getElementById('lbl-rep-who').textContent = t('lblRepWho');
      document.getElementById('lbl-rep-note').textContent = t('lblRepNote');
      document.getElementById('rep-note').placeholder = t('phRepNote');
      document.getElementById('btn-submit-report').textContent = t('btnSubmitReport');
      document.getElementById('chart1-title').textContent = t('chart1Title');
      document.getElementById('chart2-title').textContent = t('chart2Title');
      document.getElementById('feed-title').textContent = t('feedTitle');
      document.getElementById('feed-subtitle').textContent = t('feedSubtitle');
      document.getElementById('btn-export-csv').textContent = t('btnExportCsv');

      // Rights static labels
      document.getElementById('rights-scripts-title').textContent = t('rightsScriptsTitle');
      document.getElementById('rights-scripts-sub').textContent = t('rightsScriptsSub');
      document.getElementById('rights-portals-title').textContent = t('rightsPortalsTitle');
      document.getElementById('rights-portals-sub').textContent = t('rightsPortalsSub');
      document.getElementById('rights-helplines-title').textContent = t('rightsHelplinesTitle');
      document.getElementById('rights-helplines-sub').textContent = t('rightsHelplinesSub');

      // Footer
      document.getElementById('footer-brand').textContent = t('footerBrand');
      document.getElementById('footer-team').textContent = t('footerTeam');
      document.getElementById('footer-disclaimer').textContent = t('footerDisclaimer');
      document.getElementById('footer-copy').textContent = t('footerCopy');
      document.getElementById('footer-tagline').textContent = t('footerTagline');

      // Re-render all dynamic sections
      renderNavTabs();
      renderCategoryPills();
      renderServicesGrid();
      populateServiceDropdowns();
      calculateFeeCheck();
      renderChecklist();
      renderDashboard();
      renderRightsSection();
      if (activeDetailServiceId) renderServiceDetailModal(activeDetailServiceId, activeDetailTierIdx);
      lucide.createIcons();
    }

    function renderNavTabs() {
      const container = document.getElementById('main-tabs');
      container.innerHTML = t('tabs').map(tab => {
        const active = tab.id === currentTab;
        return `
          <button onclick="switchTab('${tab.id}')"
            class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition
            ${active ? 'bg-pak-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-pak-900'}">
            <i data-lucide="${tab.icon}" class="w-4 h-4"></i>
            <span>${tab.label}</span>
          </button>
        `;
      }).join('');
    }

    function switchTab(tabId) {
      currentTab = tabId;
      document.querySelectorAll('.tab-section').forEach(sec => sec.classList.add('hidden'));
      document.getElementById('tab-' + tabId).classList.remove('hidden');
      renderNavTabs();
      if (tabId === 'report') {
        setTimeout(() => renderCharts(getReports()), 50);
      }
      lucide.createIcons();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /* =====================================================================
       7. TAB 1: SERVICES & GUIDE
       ===================================================================== */
    function renderCategoryPills() {
      const container = document.getElementById('category-pills');
      container.innerHTML = t('categories').map(cat => {
        const active = cat.id === selectedCategory;
        return `
          <button onclick="selectedCategory='${cat.id}'; renderCategoryPills(); renderServicesGrid();"
            class="px-3.5 py-2 rounded-xl text-xs font-bold border transition
            ${active ? 'bg-pak-900 text-white border-pak-900 shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:border-pak-600 hover:text-pak-800'}">
            ${cat.label}
          </button>
        `;
      }).join('');
    }

    function renderServicesGrid() {
      const query = (document.getElementById('service-search').value || '').toLowerCase().trim();
      const grid = document.getElementById('services-grid');

      const filtered = SERVICES.filter(s => {
        if (selectedCategory !== 'all' && s.category !== selectedCategory) return false;
        if (!query) return true;
        const haystack = (
          s.title.en + ' ' + s.title.ur + ' ' + s.shortDesc.en + ' ' + s.shortDesc.ur + ' ' + s.category
        ).toLowerCase();
        return haystack.includes(query);
      });

      if (!filtered.length) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 bg-white rounded-3xl border border-slate-200 text-slate-500 font-semibold">${t('noServicesFound')}</div>`;
        return;
      }

      grid.innerHTML = filtered.map(s => {
        const minFee = Math.min(...s.tiers.map(tr => tr.fee));
        const catColor = s.category === 'nadra' ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
          : s.category === 'passport' ? 'bg-blue-50 text-blue-800 border-blue-200'
          : 'bg-amber-50 text-amber-800 border-amber-200';
        return `
          <div onclick="openServiceDetail('${s.id}')" class="bg-white rounded-3xl border border-slate-200 p-5 hover:border-pak-600 hover:shadow-md transition cursor-pointer flex flex-col justify-between group">
            <div>
              <div class="flex items-start justify-between gap-2 mb-3">
                <div class="w-11 h-11 rounded-2xl ${catColor} border flex items-center justify-center shrink-0">
                  <i data-lucide="${s.icon}" class="w-5 h-5"></i>
                </div>
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold">
                  <i data-lucide="badge-check" class="w-3.5 h-3.5 text-pak-700"></i>
                  ${t('verifiedBadge')}
                </span>
              </div>
              <h3 class="font-extrabold text-slate-900 text-base group-hover:text-pak-800 transition">${s.title[currentLang]}</h3>
              <p class="text-xs text-slate-600 mt-1.5 line-clamp-2">${s.shortDesc[currentLang]}</p>
            </div>

            <div class="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <div>
                <span class="block text-[10px] font-bold uppercase tracking-wider text-slate-400">${t('startingFrom')}</span>
                <span class="text-lg font-extrabold text-pak-900">${minFee === 0 ? (currentLang === 'en' ? 'FREE (PKR 0)' : 'مفت (0 روپے)') : formatPKR(minFee)}</span>
              </div>
              <span class="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-pak-50 text-pak-800 group-hover:bg-pak-800 group-hover:text-white text-xs font-bold transition">
                <span>${t('viewGuide')}</span>
                <i data-lucide="${currentLang === 'ur' ? 'arrow-left' : 'arrow-right'}" class="w-3.5 h-3.5"></i>
              </span>
            </div>
          </div>
        `;
      }).join('');
      lucide.createIcons();
    }

    /* =====================================================================
       8. SERVICE DETAIL MODAL & OFFICIAL FEE PROOF CARD
       ===================================================================== */
    function openServiceDetail(serviceId, tierIdx = 0) {
      activeDetailServiceId = serviceId;
      activeDetailTierIdx = tierIdx;
      renderServiceDetailModal(serviceId, tierIdx);
      document.getElementById('service-detail-modal').classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    }

    function closeServiceDetail() {
      activeDetailServiceId = null;
      document.getElementById('service-detail-modal').classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }

    function renderServiceDetailModal(serviceId, tierIdx) {
      const s = SERVICES.find(x => x.id === serviceId);
      if (!s) return;
      const tier = s.tiers[tierIdx] || s.tiers[0];
      activeDetailTierIdx = tierIdx;

      document.getElementById('service-detail-content').innerHTML = `
        <div class="sticky top-0 z-10 bg-pak-900 text-white px-6 py-4 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <i data-lucide="${s.icon}" class="w-5 h-5 text-emerald-300"></i>
            </div>
            <div>
              <h3 class="font-extrabold text-base sm:text-lg leading-tight">${s.title[currentLang]}</h3>
              <a href="${s.sourceUrl}" target="_blank" rel="noopener" class="text-xs text-emerald-200 hover:underline inline-flex items-center gap-1">
                <span>${t('sourceLabel')}: ${s.sourceName}</span>
                <i data-lucide="external-link" class="w-3 h-3"></i>
              </a>
            </div>
          </div>
          <button onclick="closeServiceDetail()" class="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center transition">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <div class="p-5 sm:p-6 space-y-6">
          <!-- Tier Selector -->
          <div>
            <p class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">${t('selectTier')}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${s.tiers.map((tr, idx) => `
                <button onclick="renderServiceDetailModal('${s.id}', ${idx})"
                  class="p-3 rounded-2xl border text-start transition flex items-center justify-between gap-2
                  ${idx === tierIdx ? 'bg-pak-50 border-pak-800 ring-2 ring-pak-800/20' : 'bg-white border-slate-200 hover:border-pak-500'}">
                  <span class="text-xs font-bold text-slate-800">${tr.name[currentLang]}</span>
                  <span class="text-sm font-extrabold text-pak-900 shrink-0">${formatPKR(tr.fee)}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Selected Fee & Time Highlight -->
          <div class="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div>
              <span class="text-xs font-bold text-slate-500 block">${t('officialFee')}</span>
              <span class="text-2xl font-extrabold text-pak-900">${formatPKR(tier.fee)}</span>
            </div>
            <div>
              <span class="text-xs font-bold text-slate-500 block">${t('estTime')}</span>
              <span class="text-lg font-extrabold text-slate-800">${tier.time[currentLang]}</span>
            </div>
          </div>

          <!-- Official Payment Channels -->
          <div>
            <p class="text-xs font-bold text-slate-600 mb-2">${t('paymentChannels')}</p>
            <div class="flex flex-wrap gap-2">
              ${s.paymentChannels[currentLang].map(ch => `
                <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold">
                  <i data-lucide="credit-card" class="w-3.5 h-3.5"></i> ${ch}
                </span>
              `).join('')}
            </div>
          </div>

          <!-- Office Steps Timeline -->
          <div>
            <h4 class="text-sm font-extrabold text-slate-900 mb-3 flex items-center gap-2">
              <i data-lucide="list-ordered" class="w-4 h-4 text-pak-800"></i> ${t('officeSteps')}
            </h4>
            <ol class="space-y-2.5">
              ${s.steps[currentLang].map((step, i) => `
                <li class="flex items-start gap-3 text-sm text-slate-700 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                  <span class="w-6 h-6 rounded-full bg-pak-800 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">${i + 1}</span>
                  <span>${step}</span>
                </li>
              `).join('')}
            </ol>
          </div>

          <!-- Red Flags Callout -->
          <div class="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex items-start gap-3">
            <i data-lucide="alert-triangle" class="w-5 h-5 text-amber-600 shrink-0 mt-0.5"></i>
            <div>
              <h5 class="text-xs font-extrabold text-amber-900 uppercase tracking-wider">${t('redFlagsTitle')}</h5>
              <p class="text-xs sm:text-sm text-amber-900/90 mt-1">${s.redFlags[currentLang]}</p>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
            <button onclick="jumpToChecker('${s.id}', ${tierIdx})" class="py-3 px-4 rounded-xl bg-pak-800 hover:bg-pak-900 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition">
              <i data-lucide="calculator" class="w-4 h-4"></i> ${t('btnCheckFee')}
            </button>
            <button onclick="jumpToChecklist('${s.id}')" class="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition">
              <i data-lucide="clipboard-check" class="w-4 h-4"></i> ${t('btnOpenChecklist')}
            </button>
            <button onclick="openProofCard('${s.id}', ${tierIdx})" class="py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition">
              <i data-lucide="smartphone" class="w-4 h-4"></i> ${t('btnShowProof')}
            </button>
          </div>
        </div>
      `;
      lucide.createIcons();
    }

    function openProofCard(serviceId, tierIdx) {
      const s = SERVICES.find(x => x.id === serviceId);
      const tier = s.tiers[tierIdx] || s.tiers[0];
      document.getElementById('proof-card-content').innerHTML = `
        <div class="bg-pak-900 text-white p-5 text-center">
          <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/15 mb-2">
            <i data-lucide="shield-check" class="w-7 h-7 text-emerald-300"></i>
          </div>
          <p class="text-xs font-extrabold tracking-widest uppercase text-amber-300">${t('proofHeader')}</p>
          <p class="text-[11px] text-emerald-200 mt-0.5">${t('proofSub')}</p>
        </div>
        <div class="p-6 text-center space-y-4">
          <div>
            <h3 class="font-extrabold text-slate-900 text-lg">${s.title[currentLang]}</h3>
            <p class="text-xs font-bold text-slate-500 mt-1">${tier.name[currentLang]}</p>
          </div>
          <div class="py-4 px-6 rounded-2xl bg-pak-50 border-2 border-pak-800 inline-block">
            <span class="block text-xs font-bold text-pak-800 uppercase">${t('officialFee')}</span>
            <span class="text-3xl font-extrabold text-pak-900">${formatPKR(tier.fee)}</span>
          </div>
          <div class="text-xs text-slate-600 space-y-1">
            <p><strong>${t('estTime')}:</strong> ${tier.time[currentLang]}</p>
            <p><strong>${t('sourceLabel')}:</strong> ${s.sourceName} (${s.lastChecked[currentLang]})</p>
          </div>
          <p class="text-[11px] bg-amber-50 text-amber-900 p-3 rounded-xl border border-amber-200 font-semibold">${t('proofDisclaimer')}</p>
          <button onclick="document.getElementById('proof-card-modal').classList.add('hidden')" class="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition">
            ${t('close')}
          </button>
        </div>
      `;
      document.getElementById('proof-card-modal').classList.remove('hidden');
      lucide.createIcons();
    }

    function jumpToChecker(serviceId, tierIdx) {
      closeServiceDetail();
      switchTab('checker');
      document.getElementById('chk-service').value = serviceId;
      onCheckerServiceChange(tierIdx);
    }

    function jumpToChecklist(serviceId) {
      closeServiceDetail();
      switchTab('checklist');
      document.getElementById('cl-service-select').value = serviceId;
      renderChecklist();
    }

    /* =====================================================================
       9. FIRST-TIME APPLICANT 2-CLICK WIZARD
       ===================================================================== */
    function openWizardModal() {
      renderWizardStep1();
      document.getElementById('wizard-modal').classList.remove('hidden');
    }

    function closeWizardModal() {
      document.getElementById('wizard-modal').classList.add('hidden');
    }

    function renderWizardStep1() {
      const cats = [
        { id: 'nadra', icon: 'id-card', en: 'CNIC / B-Form (NADRA)', ur: 'شناختی کارڈ / بے فارم (نادرا)' },
        { id: 'passport', icon: 'book', en: 'Pakistani Passport (DGIP)', ur: 'پاکستانی پاسپورٹ (DGIP)' },
        { id: 'dlims', icon: 'car', en: 'Punjab Driving Licence (DLIMS)', ur: 'پنجاب ڈرائیونگ لائسنس (DLIMS)' }
      ];
      document.getElementById('wizard-content').innerHTML = `
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <i data-lucide="wand-2" class="w-5 h-5 text-pak-800"></i> ${t('wizardTitle')}
          </h3>
          <button onclick="closeWizardModal()" class="p-1.5 rounded-lg hover:bg-slate-100"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <p class="text-sm font-semibold text-slate-600 mb-4">${t('wizardStep1')}</p>
        <div class="space-y-2.5">
          ${cats.map(c => `
            <button onclick="renderWizardStep2('${c.id}')" class="w-full p-4 rounded-2xl border border-slate-200 hover:border-pak-800 hover:bg-pak-50 flex items-center justify-between transition text-start">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-pak-100 text-pak-800 flex items-center justify-center"><i data-lucide="${c.icon}" class="w-5 h-5"></i></div>
                <span class="font-bold text-slate-800 text-sm">${c[currentLang]}</span>
              </div>
              <i data-lucide="${currentLang === 'ur' ? 'chevron-left' : 'chevron-right'}" class="w-5 h-5 text-slate-400"></i>
            </button>
          `).join('')}
        </div>
      `;
      lucide.createIcons();
    }

    function renderWizardStep2(catId) {
      const list = SERVICES.filter(s => s.category === catId);
      document.getElementById('wizard-content').innerHTML = `
        <div class="flex items-center justify-between mb-4">
          <button onclick="renderWizardStep1()" class="inline-flex items-center gap-1 text-xs font-bold text-pak-800 hover:underline">
            <i data-lucide="${currentLang === 'ur' ? 'arrow-right' : 'arrow-left'}" class="w-4 h-4"></i> ${t('wizardBack')}
          </button>
          <button onclick="closeWizardModal()" class="p-1.5 rounded-lg hover:bg-slate-100"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <p class="text-sm font-semibold text-slate-600 mb-4">${t('wizardStep2')}</p>
        <div class="space-y-2.5">
          ${list.map(s => `
            <button onclick="closeWizardModal(); openServiceDetail('${s.id}')" class="w-full p-3.5 rounded-2xl border border-slate-200 hover:border-pak-800 hover:bg-pak-50 flex items-center justify-between transition text-start">
              <div>
                <span class="font-bold text-slate-900 text-sm block">${s.title[currentLang]}</span>
                <span class="text-xs text-slate-500">${t('startingFrom')} ${formatPKR(Math.min(...s.tiers.map(x => x.fee)))}</span>
              </div>
              <i data-lucide="${currentLang === 'ur' ? 'arrow-left' : 'arrow-right'}" class="w-4 h-4 text-pak-800"></i>
            </button>
          `).join('')}
        </div>
      `;
      lucide.createIcons();
    }

    /* =====================================================================
       10. TAB 2: FEE CHECKER
       ===================================================================== */
    function populateServiceDropdowns() {
      const chkSel = document.getElementById('chk-service');
      const clSel = document.getElementById('cl-service-select');
      const repSel = document.getElementById('rep-service');

      const prevChk = chkSel.value || SERVICES[0].id;
      const prevCl = clSel.value || SERVICES[0].id;
      const prevRep = repSel.value || SERVICES[0].id;

      const optionsHtml = SERVICES.map(s => `<option value="${s.id}">${s.title[currentLang]}</option>`).join('');
      chkSel.innerHTML = optionsHtml;
      clSel.innerHTML = optionsHtml;
      repSel.innerHTML = optionsHtml;

      chkSel.value = prevChk;
      clSel.value = prevCl;
      repSel.value = prevRep;

      // Cities & Who Asked
      const repCity = document.getElementById('rep-city');
      const prevCity = repCity.value || 'Lahore';
      repCity.innerHTML = CITIES.map(c => `<option value="${c}">${c}</option>`).join('');
      repCity.value = prevCity;

      const repWho = document.getElementById('rep-who');
      const prevWho = repWho.value || 'agent';
      repWho.innerHTML = WHO_ASKED.map(w => `<option value="${w.id}">${w[currentLang]}</option>`).join('');
      repWho.value = prevWho;

      // Feed filters
      const fCity = document.getElementById('feed-filter-city');
      const prevFCity = fCity.value || 'all';
      fCity.innerHTML = `<option value="all">${t('allCities')}</option>` + CITIES.map(c => `<option value="${c}">${c}</option>`).join('');
      fCity.value = prevFCity;

      const fCat = document.getElementById('feed-filter-cat');
      const prevFCat = fCat.value || 'all';
      fCat.innerHTML = `<option value="all">${t('allCategories')}</option>` +
        `<option value="nadra">NADRA</option><option value="passport">Passport</option><option value="dlims">Driving Licence</option>`;
      fCat.value = prevFCat;

      onCheckerServiceChange();
      onReportServiceChange();
    }

    function onCheckerServiceChange(preferredTierIdx = 0) {
      const s = SERVICES.find(x => x.id === document.getElementById('chk-service').value) || SERVICES[0];
      const tierSel = document.getElementById('chk-tier');
      tierSel.innerHTML = s.tiers.map((tr, i) => `<option value="${i}">${tr.name[currentLang]} — ${formatPKR(tr.fee)}</option>`).join('');
      tierSel.value = preferredTierIdx < s.tiers.length ? preferredTierIdx : 0;
      calculateFeeCheck();
    }

    function setQuickAsked(val) {
      document.getElementById('chk-asked-input').value = val;
      calculateFeeCheck();
    }

    function calculateFeeCheck() {
      const s = SERVICES.find(x => x.id === document.getElementById('chk-service').value) || SERVICES[0];
      const tierIdx = Number(document.getElementById('chk-tier').value || 0);
      const tier = s.tiers[tierIdx] || s.tiers[0];
      const includeCourier = document.getElementById('chk-courier-toggle').checked;
      const officialTotal = tier.fee + (includeCourier ? 250 : 0);

      document.getElementById('chk-official-display').textContent = formatPKR(officialTotal);
      document.getElementById('chk-source-note').textContent = `${s.sourceName} • ${tier.time[currentLang]}`;

      const askedRaw = document.getElementById('chk-asked-input').value;
      const panel = document.getElementById('chk-result-panel');

      if (askedRaw === '' || Number(askedRaw) < 0) {
        panel.innerHTML = `
          <div class="my-auto text-center py-10 space-y-3">
            <div class="w-16 h-16 rounded-3xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <i data-lucide="scale" class="w-8 h-8"></i>
            </div>
            <h3 class="text-lg font-extrabold text-slate-800">${t('chkPromptTitle')}</h3>
            <p class="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">${t('chkPromptDesc')}</p>
          </div>
        `;
        lucide.createIcons();
        return;
      }

      const asked = Number(askedRaw);
      const extra = Math.max(0, asked - officialTotal);
      const pct = officialTotal > 0 ? Math.round((extra / officialTotal) * 100) : (extra > 0 ? 100 : 0);

      let status = 'fair'; // fair | slight | alert
      if (extra > 0 && pct <= 15 && officialTotal > 0) status = 'slight';
      else if (extra > 0) status = 'alert';

      const styles = {
        fair: { bg: 'bg-emerald-50 border-emerald-300', iconBg: 'bg-emerald-600', icon: 'check-circle-2', text: 'text-emerald-900', title: t('verdictFairTitle'), desc: t('verdictFairDesc') },
        slight: { bg: 'bg-amber-50 border-amber-300', iconBg: 'bg-amber-500', icon: 'alert-circle', text: 'text-amber-900', title: t('verdictSlightTitle'), desc: t('verdictSlightDesc') },
        alert: { bg: 'bg-rose-50 border-rose-300', iconBg: 'bg-rose-600', icon: 'shield-alert', text: 'text-rose-900', title: t('verdictAlertTitle'), desc: t('verdictAlertDesc') }
      }[status];

      const maxBar = Math.max(officialTotal, asked, 1);
      const offWidth = Math.round((officialTotal / maxBar) * 100);
      const askWidth = Math.round((asked / maxBar) * 100);

      panel.innerHTML = `
        <div class="space-y-5">
          <!-- Verdict Banner -->
          <div class="p-4 rounded-2xl border ${styles.bg} flex items-start gap-3.5">
            <div class="w-10 h-10 rounded-xl ${styles.iconBg} text-white flex items-center justify-center shrink-0">
              <i data-lucide="${styles.icon}" class="w-5 h-5"></i>
            </div>
            <div>
              <h3 class="font-extrabold text-base ${styles.text}">${styles.title}</h3>
              <p class="text-xs sm:text-sm ${styles.text} opacity-90 mt-1">${styles.desc}</p>
            </div>
          </div>

          <!-- 3 Number Cards -->
          <div class="grid grid-cols-3 gap-3">
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-[11px] font-bold text-slate-500 block">${t('officialFee')}</span>
              <span class="text-base sm:text-xl font-extrabold text-pak-900">${formatPKR(officialTotal)}</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <span class="text-[11px] font-bold text-slate-500 block">${t('lblAskedAmt')}</span>
              <span class="text-base sm:text-xl font-extrabold text-slate-900">${formatPKR(asked)}</span>
            </div>
            <div class="p-3.5 rounded-2xl ${extra > 0 ? 'bg-rose-50 border-rose-200' : 'bg-emerald-50 border-emerald-200'} border">
              <span class="text-[11px] font-bold ${extra > 0 ? 'text-rose-700' : 'text-emerald-700'} block">${t('lblExtraOvercharge')}</span>
              <span class="text-base sm:text-xl font-extrabold ${extra > 0 ? 'text-rose-700' : 'text-emerald-700'}">+${formatPKR(extra)} ${extra > 0 ? `(${pct}%)` : ''}</span>
            </div>
          </div>

          <!-- Visual Comparison Bars -->
          <div class="space-y-3 pt-1">
            <div>
              <div class="flex justify-between text-xs font-bold mb-1">
                <span class="text-pak-800">${t('officialFee')}</span>
                <span>${formatPKR(officialTotal)}</span>
              </div>
              <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div class="h-full bg-pak-800 rounded-full transition-all duration-300" style="width:${offWidth}%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-xs font-bold mb-1">
                <span class="${extra > 0 ? 'text-rose-700' : 'text-slate-700'}">${t('lblAskedAmt')}</span>
                <span>${formatPKR(asked)}</span>
              </div>
              <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div class="h-full ${extra > 0 ? 'bg-rose-600' : 'bg-emerald-500'} rounded-full transition-all duration-300" style="width:${askWidth}%"></div>
              </div>
            </div>
          </div>
        </div>

        ${extra > 0 ? `
          <div class="mt-6 pt-4 border-t border-slate-100">
            <button onclick="prefillReportFromChecker('${s.id}', ${tierIdx}, ${asked})"
              class="w-full py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-sm transition flex items-center justify-center gap-2">
              <i data-lucide="megaphone" class="w-4 h-4"></i>
              <span>${t('btnReportThis')}</span>
            </button>
          </div>
        ` : ''}
      `;
      lucide.createIcons();
    }

    function prefillReportFromChecker(serviceId, tierIdx, askedAmount) {
      switchTab('report');
      document.getElementById('rep-service').value = serviceId;
      onReportServiceChange(tierIdx);
      document.getElementById('rep-asked').value = askedAmount;
      updateReportExtraPreview();
    }

    /* =====================================================================
       11. TAB 3: DOCUMENT CHECKLIST
       ===================================================================== */
    function renderChecklist() {
      const sId = document.getElementById('cl-service-select').value || SERVICES[0].id;
      const s = SERVICES.find(x => x.id === sId) || SERVICES[0];
      const state = getChecklistState();
      const checkedIndices = state[s.id] || [];

      const total = s.documents.length;
      const done = checkedIndices.length;
      const pct = total ? Math.round((done / total) * 100) : 0;

      document.getElementById('cl-progress-text').textContent = `${done} / ${total} (${pct}%)`;
      document.getElementById('cl-progress-bar').style.width = `${pct}%`;

      const readyBanner = document.getElementById('cl-ready-banner');
      if (pct === 100 && total > 0) readyBanner.classList.remove('hidden');
      else readyBanner.classList.add('hidden');

      document.getElementById('cl-items-container').innerHTML = s.documents.map((doc, idx) => {
        const isChecked = checkedIndices.includes(idx);
        return `
          <label class="flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition
            ${isChecked ? 'bg-emerald-50/70 border-emerald-300' : 'bg-white border-slate-200 hover:border-pak-600'}">
            <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleChecklistItem('${s.id}', ${idx})"
              class="mt-1 w-5 h-5 accent-pak-800 rounded shrink-0" />
            <div class="flex-1">
              <span class="font-bold text-sm sm:text-base ${isChecked ? 'line-through text-slate-500' : 'text-slate-900'}">${doc[currentLang]}</span>
              <p class="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                <span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold text-[10px]">${t('proTip')}</span>
                <span>${doc.tip[currentLang]}</span>
              </p>
            </div>
          </label>
        `;
      }).join('');
      lucide.createIcons();
    }

    function toggleChecklistItem(serviceId, idx) {
      const state = getChecklistState();
      const arr = state[serviceId] || [];
      if (arr.includes(idx)) state[serviceId] = arr.filter(i => i !== idx);
      else state[serviceId] = [...arr, idx];
      saveChecklistState(state);
      renderChecklist();
    }

    function resetCurrentChecklist() {
      const sId = document.getElementById('cl-service-select').value;
      const state = getChecklistState();
      state[sId] = [];
      saveChecklistState(state);
      renderChecklist();
    }

    /* =====================================================================
       12. TAB 4: ANONYMOUS REPORTING & LIVE TRANSPARENCY DASHBOARD
       ===================================================================== */
    function onReportServiceChange(preferredTierIdx = 0) {
      const s = SERVICES.find(x => x.id === document.getElementById('rep-service').value) || SERVICES[0];
      const tierSel = document.getElementById('rep-tier');
      tierSel.innerHTML = s.tiers.map((tr, i) => `<option value="${i}">${tr.name[currentLang]}</option>`).join('');
      tierSel.value = preferredTierIdx < s.tiers.length ? preferredTierIdx : 0;
      updateReportOfficialFee();
    }

    function updateReportOfficialFee() {
      const s = SERVICES.find(x => x.id === document.getElementById('rep-service').value) || SERVICES[0];
      const tier = s.tiers[Number(document.getElementById('rep-tier').value || 0)] || s.tiers[0];
      document.getElementById('rep-official').value = tier.fee;
      updateReportExtraPreview();
    }

    function updateReportExtraPreview() {
      const off = Number(document.getElementById('rep-official').value || 0);
      const asked = Number(document.getElementById('rep-asked').value || 0);
      const box = document.getElementById('rep-extra-preview');
      if (asked > off) {
        box.classList.remove('hidden');
        document.getElementById('rep-extra-amount').textContent = '+' + formatPKR(asked - off);
      } else {
        box.classList.add('hidden');
      }
    }

    async function submitOverchargeReport(e) {
      e.preventDefault();
      const s = SERVICES.find(x => x.id === document.getElementById('rep-service').value) || SERVICES[0];
      const askedFee = Number(document.getElementById('rep-asked').value || 0);
      let savedReport;
      try {
        const response = await fetch('/api/haqfee/reports', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            serviceId: s.id,
            tierIndex: Number(document.getElementById('rep-tier').value || 0),
            city: document.getElementById('rep-city').value,
            office: document.getElementById('rep-office').value.trim(),
            askedFee,
            who: document.getElementById('rep-who').value,
            note: document.getElementById('rep-note').value.trim(),
            language: currentLang
          })
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'report_save_failed');
        savedReport = result.report;
      } catch {
        showToast(t('reportSaveError'));
        return;
      }

      REPORTS.unshift(savedReport);
      const refId = savedReport.id;

      document.getElementById('overcharge-form').reset();
      onReportServiceChange();
      renderDashboard();

      // Show Confirmation Modal
      document.getElementById('report-confirm-content').innerHTML = `
        <div class="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
          <i data-lucide="check-circle-2" class="w-8 h-8"></i>
        </div>
        <h3 class="text-xl font-extrabold text-slate-900">${t('confirmTitle')}</h3>
        <p class="text-xs sm:text-sm text-slate-600 mt-1.5">${t('confirmDesc')}</p>
        <div class="my-4 p-3 rounded-xl bg-slate-100 border border-slate-200">
          <span class="text-[11px] font-bold text-slate-500 block">${t('confirmRef')}</span>
          <span class="text-lg font-extrabold text-pak-900 tracking-wider">${refId}</span>
        </div>
        <p class="text-xs text-amber-800 bg-amber-50 p-3 rounded-xl border border-amber-200 mb-4">${t('confirmHelplineNote')}</p>
        <button onclick="document.getElementById('report-confirm-modal').classList.add('hidden')" class="w-full py-3 rounded-xl bg-pak-800 text-white font-bold text-sm hover:bg-pak-900 transition">
          ${t('close')}
        </button>
      `;
      document.getElementById('report-confirm-modal').classList.remove('hidden');
      lucide.createIcons();
    }

    function renderDashboard() {
      const reports = getReports();
      const totalReports = reports.length;
      const totalExtra = reports.reduce((sum, r) => sum + (r.extra || 0), 0);
      const avgExtra = totalReports ? Math.round(totalExtra / totalReports) : 0;

      // Most overcharged category
      const catCounts = { nadra: 0, passport: 0, dlims: 0 };
      reports.forEach(r => { if (catCounts[r.category] !== undefined) catCounts[r.category]++; });
      const topCat = Object.entries(catCounts).sort((a, b) => b[1] - a[1])[0][0];
      const topCatLabel = topCat === 'nadra' ? 'NADRA' : topCat === 'passport' ? 'Passport' : 'Driving Licence';

      document.getElementById('dashboard-kpis').innerHTML = `
        <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span class="text-xs font-bold text-slate-500 block">${t('kpiTotalReports')}</span>
          <span class="text-2xl font-extrabold text-slate-900 mt-1 block">${totalReports}</span>
        </div>
        <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span class="text-xs font-bold text-slate-500 block">${t('kpiTotalExtra')}</span>
          <span class="text-2xl font-extrabold text-rose-600 mt-1 block">${formatPKR(totalExtra)}</span>
        </div>
        <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span class="text-xs font-bold text-slate-500 block">${t('kpiAvgExtra')}</span>
          <span class="text-2xl font-extrabold text-amber-600 mt-1 block">${formatPKR(avgExtra)}</span>
        </div>
        <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span class="text-xs font-bold text-slate-500 block">${t('kpiTopService')}</span>
          <span class="text-xl font-extrabold text-pak-800 mt-1 block">${topCatLabel}</span>
        </div>
      `;

      renderReportsFeed();
      if (currentTab === 'report') renderCharts(reports);
    }

    function renderCharts(reports) {
      const cats = ['nadra', 'passport', 'dlims'];
      const catLabels = currentLang === 'en' ? ['NADRA', 'Passport', 'Driving Licence'] : ['نادرا', 'پاسپورٹ', 'ڈرائیونگ لائسنس'];
      const catAvgs = cats.map(category => {
        const categoryReports = reports.filter(report => report.category === category);
        return categoryReports.length
          ? Math.round(categoryReports.reduce((sum, report) => sum + report.extra, 0) / categoryReports.length)
          : 0;
      });

      const categoryContext = document.getElementById('chart-category').getContext('2d');
      if (chartCategoryInstance) chartCategoryInstance.destroy();
      chartCategoryInstance = new Chart(categoryContext, {
        type: 'bar',
        data: {
          labels: catLabels,
          datasets: [{
            label: 'PKR',
            data: catAvgs,
            backgroundColor: ['#046A38', '#2563EB', '#D97706'],
            borderRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true } }
        }
      });

      const cityCounts = {};
      reports.forEach(report => { cityCounts[report.city] = (cityCounts[report.city] || 0) + 1; });
      const topCities = Object.entries(cityCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
      const cityContext = document.getElementById('chart-city').getContext('2d');
      if (chartCityInstance) chartCityInstance.destroy();
      chartCityInstance = new Chart(cityContext, {
        type: 'doughnut',
        data: {
          labels: topCities.map(city => city[0]),
          datasets: [{
            data: topCities.map(city => city[1]),
            backgroundColor: ['#01411C', '#059669', '#D97706', '#E11D48', '#2563EB', '#64748B'],
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'right', labels: { boxWidth: 10, font: { size: 11 } } } }
        }
      });
    }

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      })[char]);
    }

    function renderReportsFeed() {
      const fCity = document.getElementById('feed-filter-city').value || 'all';
      const fCat = document.getElementById('feed-filter-cat').value || 'all';
      const reports = getReports().filter(r => {
        if (fCity !== 'all' && r.city !== fCity) return false;
        if (fCat !== 'all' && r.category !== fCat) return false;
        return true;
      });

      const container = document.getElementById('reports-feed-list');
      if (!reports.length) {
        container.innerHTML = `<p class="text-center text-xs text-slate-400 py-8">${t('noServicesFound')}</p>`;
        return;
      }

      container.innerHTML = reports.map(r => {
        const svc = SERVICES.find(s => s.id === r.serviceId);
        const whoObj = WHO_ASKED.find(w => w.id === r.who) || WHO_ASKED[0];
        return `
          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded-lg bg-pak-100 text-pak-900 text-[11px] font-extrabold">${escapeHtml(r.city)}</span>
                <span class="text-xs font-bold text-slate-800">${svc ? svc.title[currentLang] : escapeHtml(r.serviceId)}</span>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-xs font-extrabold">+${formatPKR(r.extra)} ${t('extraLabel')}</span>
            </div>
            <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-600">
              <span><strong>${t('officialLabel')}:</strong> ${formatPKR(r.officialFee)}</span>
              <span><strong>${t('askedLabel')}:</strong> ${formatPKR(r.askedFee)}</span>
              <span>• ${whoObj[currentLang]}</span>
              <span>• ${escapeHtml(r.office)}</span>
            </div>
            ${r.note ? `<p class="text-xs text-slate-600 italic">"${escapeHtml(r.note)}"</p>` : ''}
            <div class="flex items-center justify-between text-[10px] text-slate-400 font-semibold">
              <span>${escapeHtml(r.id)}</span>
              <span>${escapeHtml(r.date)}</span>
            </div>
          </div>
        `;
      }).join('');
    }

    function exportReportsCSV() {
      const reports = getReports();
      const headers = ['Ref_ID', 'City', 'Office', 'Category', 'Service_ID', 'Official_PKR', 'Asked_PKR', 'Extra_PKR', 'Who_Asked', 'Note'];
      const rows = reports.map(r => [
        r.id, r.city, `"${(r.office || '').replace(/"/g, '""')}"`, r.category, r.serviceId,
        r.officialFee, r.askedFee, r.extra, r.who, `"${(r.note || '').replace(/"/g, '""')}"`
      ].join(','));
      const csv = [headers.join(','), ...rows].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'HaqFee_Pakistan_Transparency_Reports.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    /* =====================================================================
       13. TAB 5: RIGHTS, SCRIPTS, PORTALS & HELPLINES
       ===================================================================== */
    function renderRightsSection() {
      document.getElementById('scripts-grid').innerHTML = SCRIPTS.map((sc, idx) => `
        <div class="p-5 rounded-2xl bg-pak-50/70 border border-pak-100 flex flex-col justify-between gap-4">
          <div>
            <span class="text-xs font-extrabold text-pak-800 uppercase tracking-wider">${sc.title[currentLang]}</span>
            <p class="text-sm font-semibold text-slate-800 mt-2 leading-relaxed">${sc[currentLang]}</p>
          </div>
          <button onclick="copyText(${idx})" class="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-pak-200 hover:bg-pak-800 hover:text-white text-xs font-bold text-pak-900 transition">
            <i data-lucide="copy" class="w-3.5 h-3.5"></i> ${t('copyBtn')}
          </button>
        </div>
      `).join('');

      document.getElementById('portals-grid').innerHTML = PORTALS.map(p => `
        <a href="${p.url}" target="_blank" rel="noopener" class="p-4 rounded-2xl border border-slate-200 hover:border-pak-800 hover:shadow-md transition flex flex-col justify-between gap-3 group">
          <div>
            <h4 class="font-extrabold text-slate-900 text-sm group-hover:text-pak-800">${p.name}</h4>
            <p class="text-xs text-slate-500 mt-1">${p.desc[currentLang]}</p>
          </div>
          <span class="inline-flex items-center gap-1 text-xs font-bold text-pak-800">
            ${t('visitPortal')} <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
          </span>
        </a>
      `).join('');

      document.getElementById('helplines-grid').innerHTML = HELPLINES.map(h => `
        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
          <div>
            <h4 class="font-extrabold text-slate-900 text-sm">${h.name[currentLang]}</h4>
            <p class="text-xs text-slate-500 mt-0.5">${h.desc[currentLang]}</p>
            <span class="inline-block mt-2 text-base font-extrabold text-rose-700">${h.num}</span>
          </div>
          <button onclick="copyString('${h.num}')" class="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-pak-800 text-slate-700 transition shrink-0" title="${t('copyBtn')}">
            <i data-lucide="copy" class="w-4 h-4"></i>
          </button>
        </div>
      `).join('');
      lucide.createIcons();
    }

    function copyText(idx) {
      copyString(SCRIPTS[idx][currentLang]);
    }

    function copyString(str) {
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      showToast(t('copiedMsg'));
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      document.getElementById('toast-msg').textContent = msg;
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 2200);
    }

    async function loadAppData() {
      const endpoints = ['/api/haqfee/services', '/api/haqfee/guide', '/api/haqfee/reports'];
      const responses = await Promise.all(endpoints.map(async endpoint => {
        const response = await fetch(endpoint);
        if (!response.ok) throw new Error(`Failed to load ${endpoint}: ${response.status}`);
        return response.json();
      }));
      SERVICES = responses[0];
      ({ cities: CITIES, whoAsked: WHO_ASKED, scripts: SCRIPTS, portals: PORTALS, helplines: HELPLINES } = responses[1]);
      REPORTS = responses[2];
      applyTranslations();
    }

    /* =====================================================================
       14. INITIALIZATION
       ===================================================================== */
    window.addEventListener('DOMContentLoaded', () => {
      loadAppData().catch(error => {
        console.error('Unable to load HaqFee data.', error);
        showToast(t('loadError'));
      });
    });
  