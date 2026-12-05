const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwPjncdEN1a16L1zCNQdbtgPvXOAetL8KW2sgHlijqXDiYxygu_kztnwumIpO4cLznkhA/exec';

const mathDatabase = {
    ssc: {
        className: "নবম-দশম শ্রেণি (SSC)",
        papers: {
            general: {
                bookKey: "general",
                paperName: "সাধারণ গণিত",
                fullTitle: "নবম-দশম শ্রেণি — সাধারণ গণিত",
                chapters: [
                    { num: "অধ্যায় ১", sheetTab: "chapter1", title: "বাস্তব সংখ্যা", formula: "ℝ = ℚ ∪ ℚ'", topics: "মূলদ ও অমূলদ সংখ্যা, আবৃত্ত দশমিক ভগ্নাংশ" },
                    { num: "অধ্যায় ২", sheetTab: "chapter2", title: "সেট ও ফাংশন", formula: "A ∪ B, f(x)", topics: "সেটের প্রকারভেদ, ভেনচিত্র, অন্বয় ও ফাংশন" },
                    { num: "অধ্যায় ৩", sheetTab: "chapter3", title: "বীজগাণিতিক রাশি", formula: "(a + b)³", topics: "বর্গ ও ঘনের সূত্রাবলি, উৎপাদকে বিশ্লেষণ, ভাগশেষ উপপাদ্য" },
                    { num: "অধ্যায় ৪", sheetTab: "chapter4", title: "সূচক ও লগারিদম", formula: "logₐ(MN)", topics: "সূচকের সূত্রাবলি, সাধারণ ও স্বাভাবিক লগারিদম" },
                    { num: "অধ্যায় ৭", sheetTab: "chapter7", title: "ব্যবহারিক জ্যামিতি", formula: "△ABC", topics: "ত্রিভুজ ও চতুর্ভুজ অঙ্কন সংক্রান্ত সম্পাদ্য" },
                    { num: "অধ্যায় ৮", sheetTab: "chapter8", title: "বৃত্ত", formula: "C = 2πr", topics: "বৃত্তের জ্যা, স্পর্শক ও বৃত্তসংক্রান্ত উপপাদ্য" },
                    { num: "অধ্যায় ৯", sheetTab: "chapter9", title: "ত্রিকোণমিতিক অনুপাত", formula: "sin²θ + cos²θ = 1", topics: "সূক্ষ্মকোণের ত্রিকোণমিতিক অনুপাত ও অভেদাবলি" },
                    { num: "অধ্যায় ১০", sheetTab: "chapter10", title: "দূরত্ব ও উচ্চতা", formula: "tan θ = লম্ব/ভূমি", topics: "উন্নতি কোণ, অবনতি কোণ ও বাস্তবভিত্তিক সমস্যা" },
                    { num: "অধ্যায় ১৩", sheetTab: "chapter13", title: "সসীম ধারা", formula: "Sₙ = n/2{2a+(n-1)d}", topics: "সমান্তর ধারা ও গুণোত্তর ধারার সমষ্টি নির্ণয়" },
                    { num: "অধ্যায় ১৬", sheetTab: "chapter16", title: "পরিমিতি", formula: "V = πr²h", topics: "ত্রিভুজ, চতুর্ভুজ, বৃত্ত ও ঘনবস্তুর ক্ষেত্রফল ও আয়তন" },
                    { num: "অধ্যায় ১৭", sheetTab: "chapter17", title: "পরিসংখ্যান", formula: "x̄ = ∑fᵢxᵢ / n", topics: "গড়, মধ্যক, প্রচুরক, অজিভ রেখা ও গণসংখ্যা বহুভুজ" }
                ]
            },
            higher: {
                bookKey: "higher",
                paperName: "উচ্চতর গণিত",
                fullTitle: "নবম-দশম শ্রেণি — উচ্চতর গণিত",
                chapters: [
                    { num: "অধ্যায় ১", sheetTab: "chapter1", title: "সেট ও ফাংশন", formula: "f⁻¹(x)", topics: "এক-এক ফাংশন, সার্বিক ফাংশন ও বিপরীত ফাংশন" },
                    { num: "অধ্যায় ২", sheetTab: "chapter2", title: "বীজগাণিতিক রাশি", formula: "P(x) = 0", topics: "বহুপদী, চক্রক্রমিক রাশি ও আংশিক ভগ্নাংশ" },
                    { num: "অধ্যায় ৩", sheetTab: "chapter3", title: "জ্যামিতি", formula: "AB² + AC² = 2(AD²+BD²)", topics: "অ্যাপোলোনিয়াসের উপপাদ্য ও নববিন্দু বৃত্ত" },
                    { num: "অধ্যায় ৫", sheetTab: "chapter5", title: "সমীকরণ", formula: "x = (-b ± √D)/2a", topics: "দ্বিঘাত সমীকরণের মূল ও নিশ্চায়ক" },
                    { num: "অধ্যায় ৭", sheetTab: "chapter7", title: "অসীম ধারা", formula: "S∞ = a / (1 - r)", topics: "অসীম গুণোত্তর ধারার সমষ্টি ও আবৃত্ত দশমিক" },
                    { num: "অধ্যায় ৮", sheetTab: "chapter8", title: "ত্রিকোণমিতি", formula: "s = rθ", topics: "রেডিয়ান পরিমাপ ও ত্রিকোণমিতিক সমীকরণ সমাধান" },
                    { num: "অধ্যায় ৯", sheetTab: "chapter9", title: "সূচকীয় ও লগারিদমীয় ফাংশন", formula: "y = eˣ", topics: "ডোমেন, রেঞ্জ ও লেখচিত্র অঙ্কন" },
                    { num: "অধ্যায় ১০", sheetTab: "chapter10", title: "দ্বিপদী বিস্তৃতি", formula: "(1 + y)ⁿ", topics: "প্যাসকেলের ত্রিভুজ ও দ্বিপদী উপপাদ্য" },
                    { num: "অধ্যায় ১১", sheetTab: "chapter11", title: "স্থানাঙ্ক জ্যামিতি", formula: "y = mx + c", topics: "দুই বিন্দুর দূরত্ব, ত্রিভুজের ক্ষেত্রফল ও সরলরেখার ঢাল" },
                    { num: "অধ্যায় ১২", sheetTab: "chapter12", title: "সমতলীয় ভেক্টর", formula: "u⃗ + v⃗", topics: "ভেক্টর যোগের ত্রিভুজ বিধি ও অবস্থান ভেক্টর" },
                    { num: "অধ্যায় ১৪", sheetTab: "chapter14", title: "সম্ভাবনা", formula: "P(A) = n(A)/n(S)", topics: "নমুনাক্ষেত্র, প্রোবাবিলিটি ট্রি ও সম্ভাবনার সূত্র" }
                ]
            }
        }
    },
    hsc: {
        className: "একাদশ-দ্বাদশ শ্রেণি (HSC)",
        papers: {
            paper1: {
                bookKey: "paper1",
                paperName: "উচ্চতর গণিত ১ম পত্র",
                fullTitle: "একাদশ-দ্বাদশ শ্রেণি — উচ্চতর গণিত ১ম পত্র",
                chapters: [
                    { num: "অধ্যায় ১", sheetTab: "chapter1", title: "ম্যাট্রিক্স ও নির্ণায়ক", formula: "|A| ≠ 0, A⁻¹", topics: "ম্যাট্রিক্সের প্রকারভেদ, বিপরীত ম্যাট্রিক্স ও ক্রেমারের নিয়ম" },
                    { num: "অধ্যায় ২", sheetTab: "chapter2", title: "ভেক্টর", formula: "A⃗ · B⃗, A⃗ × B⃗", topics: "স্কেলার ও ভেক্টর গুণন, লম্ব অভিক্ষেপ ও সামান্তরিকের ক্ষেত্রফল" },
                    { num: "অধ্যায় ৩", sheetTab: "chapter3", title: "সরলরেখা", formula: "x cos α + y sin α = p", topics: "কার্তেসীয় ও পোলার স্থানাঙ্ক, সরলরেখার সমীকরণ ও মধ্যবর্তী কোণ" },
                    { num: "অধ্যায় ৪", sheetTab: "chapter4", title: "বৃত্ত", formula: "x² + y² + 2gx + 2fy + c = 0", topics: "বৃত্তের সমীকরণ, স্পর্শক ও অভিলম্বের শর্তাবলি" },
                    { num: "অধ্যায় ৫", sheetTab: "chapter5", title: "বিন্যাস ও সমাবেশ", formula: "ⁿPᵣ , ⁿCᵣ", topics: "গণনার যোজন ও গুণন বিধি, বিন্যাস ও সমাবেশের প্রয়োগ" },
                    { num: "অধ্যায় ৬", sheetTab: "chapter6", title: "ত্রিকোণমিতিক অনুপাত", formula: "sin(A ± B)", topics: "যৌগিক কোণের ত্রিকোণমিতিক অনুপাত ও গুণফল সূত্র" },
                    { num: "অধ্যায় ৭", sheetTab: "chapter7", title: "সংযুক্ত কোণের ত্রিকোণমিতিক অনুপাত", formula: "sin 2A = 2sinA cosA", topics: "গুণিতক ও উপগুণিতক কোণ, ত্রিভুজের ধর্মাবলি" },
                    { num: "অধ্যায় ৮", sheetTab: "chapter8", title: "ফাংশন ও ফাংশনের লেখচিত্র", formula: "(f ∘ g)(x)", topics: "সংযোজিত ফাংশন, ডোমেন-রেঞ্জ ও লেখচিত্র বিশ্লেষণ" },
                    { num: "অধ্যায় ৯", sheetTab: "chapter9", title: "অন্তরীকরণ (Differentiation)", formula: "dy/dx = lim Δy/Δx", topics: "লিমিট, মূল নিয়মে অন্তরজ, স্পর্শক ও গুরুমান-লঘুমান" },
                    { num: "অধ্যায় ১০", sheetTab: "chapter10", title: "যোগজীকরণ (Integration)", formula: "∫ f(x) dx", topics: "অনির্দিষ্ট ও নির্দিষ্ট যোগজ, ক্ষেত্রফল নির্ণয়" }
                ]
            },
            paper2: {
                bookKey: "paper2",
                paperName: "উচ্চতর গণিত ২য় পত্র",
                fullTitle: "একাদশ-দ্বাদশ শ্রেণি — উচ্চতর গণিত ২য় পত্র",
                chapters: [
                    { num: "অধ্যায় ১", sheetTab: "chapter1", title: "বাস্তব সংখ্যা ও অসমতা", formula: "|x - a| < δ", topics: "পরমমান, অসমতার সমাধান ও সংখ্যারেখায় প্রকাশ" },
                    { num: "অধ্যায় ২", sheetTab: "chapter2", title: "যোগাশ্রয়ী প্রোগ্রাম", formula: "Max Z = ax + by", topics: "অসমতার লেখচিত্র, অনুকূল এলাকা ও চরম মান নির্ণয়" },
                    { num: "অধ্যায় ৩", sheetTab: "chapter3", title: "জটিল সংখ্যা", formula: "z = x + iy, i² = -1", topics: "মডুলাস, আর্গুমেন্ট, পোলার আকার ও এককের ঘনমূল" },
                    { num: "অধ্যায় ৪", sheetTab: "chapter4", title: "বহুপদী ও বহুপদী সমীকরণ", formula: "α + β = -b/a", topics: "মূল ও সহগের সম্পর্ক, প্রতিসম রাশি ও দ্বিঘাত সমীকরণ গঠন" },
                    { num: "অধ্যায় ৫", sheetTab: "chapter5", title: "দ্বিপদী বিস্তৃতি", formula: "Tᵣ₊₁ = ⁿCᵣ xⁿ⁻ʳ aʳ", topics: "সাধারণ পদ, মধ্যপদ ও ঋণাত্মক সূচকের বিস্তৃতি" },
                    { num: "অধ্যায় ৬", sheetTab: "chapter6", title: "কনিক (Conics)", formula: "x²/a² + y²/b² = 1", topics: "পরাবৃত্ত, উপবৃত্ত ও অধিবৃত্তের সমীকরণ ও উপকেন্দ্র" },
                    { num: "অধ্যায় ৭", sheetTab: "chapter7", title: "বিপরীত ত্রিকোণমিতিক ফাংশন", formula: "sin⁻¹x + cos⁻¹x = π/2", topics: "বিপরীত বৃত্তীয় ফাংশন ও ত্রিকোণমিতিক সমীকরণের সাধারণ সমাধান" },
                    { num: "অধ্যায় ৮", sheetTab: "chapter8", title: "স্থিতিবিদ্যা (Statics)", formula: "R² = P² + Q² + 2PQcosα", topics: "বলের সামান্তরিক সূত্র, লামির উপপাদ্য ও সমান্তরাল বল" },
                    { num: "অধ্যায় ৯", sheetTab: "chapter9", title: "সমতলে বস্তুকণার গতি", formula: "R = u² sin2α / g", topics: "আপেক্ষিক বেগ, ত্বরণ ও প্রাসের গতিপথ বিশ্লেষণ" },
                    { num: "অধ্যায় ১০", sheetTab: "chapter10", title: "বিস্তার পরিমাপ ও সম্ভাবনা", formula: "σ = √(∑(xᵢ - x̄)²/n)", topics: "পরিমিত ব্যবধান, ভেদাঙ্ক ও শর্তাধীন সম্ভাবনা" }
                ]
            }
        }
    }
};

const $ = id => document.getElementById(id);

const homeViewEl = $('home-view');
const chapterViewEl = $('chapter-page-view');
const problemListEl = $('problemList');

const overlay = $('sheetOverlay');
const sheetTitle = $('sheetTitle');
const pageBadge = $('pageBadge');
const backBtn = $('backBtn');
const canvas = $('paperCanvas');
const togglePlayBtn = $('togglePlayBtn');
const manualStepCheck = $('manualStepCheck');
const nextStepBtn = $('nextStepBtn');
const statusEl = $('status');
const bar = $('bar');

let currentClass = 'ssc';
let currentPaper = 'general';
let activeBookKey = 'general';
let activeChapter = null;

let problemsData = [];
let speed = 20;
let running = false;
let paused = false;
let finished = false;
let waitingForNextStep = false;
let generation = 0;

let activeItems = [];
let itemIndex = 0;
let charIndex = 0;
let currentPage = 1;
let openTimer = null;

let currentEl = null;
let pauseWaiters = [];
let stepWaiters = [];

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function nextFrame() {
    return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

function isMobilePortrait() {
    return window.matchMedia('(max-width: 860px) and (orientation: portrait), (max-width: 540px)').matches;
}

function splitCharacters(text) {
    if (typeof Intl.Segmenter !== 'undefined') {
        const segmenter = new Intl.Segmenter('bn', { granularity: 'grapheme' });
        return [...segmenter.segment(text)].map(x => x.segment);
    }
    return Array.from(text);
}

function waitIfPaused() {
    if (!paused) return Promise.resolve();
    return new Promise(resolve => pauseWaiters.push(resolve));
}

function resumeWaiters() {
    const waiting = [...pauseWaiters];
    pauseWaiters = [];
    waiting.forEach(resolve => resolve());
}

function waitForNextStep() {
    waitingForNextStep = true;
    nextStepBtn.disabled = false;
    statusEl.textContent = 'পরবর্তী ধাপের জন্য Next Step চাপুন';
    return new Promise(resolve => stepWaiters.push(resolve));
}

function triggerNextStep() {
    if (!waitingForNextStep) return;
    waitingForNextStep = false;
    nextStepBtn.disabled = true;
    const waiting = [...stepWaiters];
    stepWaiters = [];
    waiting.forEach(resolve => resolve());
}

function clearStepWaiters() {
    waitingForNextStep = false;
    nextStepBtn.disabled = true;
    const waiting = [...stepWaiters];
    stepWaiters = [];
    waiting.forEach(resolve => resolve());
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function isUserLoggedIn() {
    const studentName = sessionStorage.getItem('studentName');
    return Boolean(studentName && studentName.trim() !== '');
}

function updateAuthHeader() {
    const container = $('authHeaderControls');
    if (!container) return;

    const studentName = sessionStorage.getItem('studentName');
    const studentClass = sessionStorage.getItem('studentClass');

    if (studentName) {
        container.innerHTML = `
            <div class="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold">
                <i class="fa-solid fa-user-check text-emerald-600"></i>
                <span>${escapeHtml(studentName)}${studentClass ? ` (${escapeHtml(studentClass)})` : ''}</span>
            </div>
            <button onclick="logoutStudent()" class="bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-700 text-xs sm:text-sm font-semibold px-3 py-2 rounded-xl border border-slate-200 transition flex items-center gap-1.5" title="লগআউট">
                <i class="fa-solid fa-right-from-bracket"></i>
                <span class="hidden sm:inline">লগআউট</span>
            </button>
        `;
    } else {
        container.innerHTML = `
            <a href="register.html" class="border border-primary-200 text-primary-700 hover:bg-primary-50 text-sm font-semibold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5">
                <i class="fa-solid fa-right-to-bracket"></i>
                <span>লগইন</span>
            </a>
            <a href="#class-selector" onclick="navigateToSection('class-selector')" class="bg-primary-600 hover:bg-primary-700 text-white text-sm sm:text-base font-semibold px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl shadow-sm transition flex items-center gap-2">
                <i class="fa-solid fa-book-open"></i>
                <span class="hidden sm:inline">পড়া শুরু করো</span>
                <span class="sm:hidden">অধ্যায়</span>
            </a>
        `;
    }
}

function logoutStudent() {
    sessionStorage.removeItem('studentName');
    sessionStorage.removeItem('studentClass');
    sessionStorage.removeItem('studentPhone');
    updateAuthHeader();
    backToHome();
}

function navigateToSection(sectionId) {
    if (overlay.classList.contains('active')) {
        closeSolutionSheet();
    }
    chapterViewEl.classList.add('hidden');
    homeViewEl.classList.remove('hidden');

    setTimeout(() => {
        const el = $(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, 30);
}

function selectClassFromHero(classKey) {
    selectMainClass(classKey);
    navigateToSection('class-selector');
}

function selectMainClass(classKey) {
    currentClass = classKey;
    currentPaper = classKey === 'ssc' ? 'general' : 'paper1';
    $('chapter-search').value = '';

    const sscBtn = $('btn-class-ssc');
    const hscBtn = $('btn-class-hsc');
    const sscIcon = $('icon-class-ssc');
    const hscIcon = $('icon-class-hsc');
    const sscCheck = $('check-class-ssc');
    const hscCheck = $('check-class-hsc');

    if (classKey === 'ssc') {
        sscBtn.className = "group text-left p-6 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between bg-white border-primary-600 shadow-md ring-4 ring-primary-50";
        sscIcon.className = "w-14 h-14 rounded-2xl bg-primary-600 text-white flex items-center justify-center text-2xl font-serif font-bold shadow-sm transition";
        sscCheck.className = "w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center";

        hscBtn.className = "group text-left p-6 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between bg-white border-slate-200 hover:border-primary-300 shadow-sm";
        hscIcon.className = "w-14 h-14 rounded-2xl bg-slate-100 text-slate-700 group-hover:bg-primary-100 group-hover:text-primary-700 flex items-center justify-center text-2xl font-serif font-bold transition";
        hscCheck.className = "w-8 h-8 rounded-full border-2 border-slate-200 text-transparent flex items-center justify-center";
    } else {
        hscBtn.className = "group text-left p-6 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between bg-white border-primary-600 shadow-md ring-4 ring-primary-50";
        hscIcon.className = "w-14 h-14 rounded-2xl bg-primary-600 text-white flex items-center justify-center text-2xl font-serif font-bold shadow-sm transition";
        hscCheck.className = "w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center";

        sscBtn.className = "group text-left p-6 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between bg-white border-slate-200 hover:border-primary-300 shadow-sm";
        sscIcon.className = "w-14 h-14 rounded-2xl bg-slate-100 text-slate-700 group-hover:bg-primary-100 group-hover:text-primary-700 flex items-center justify-center text-2xl font-serif font-bold transition";
        sscCheck.className = "w-8 h-8 rounded-full border-2 border-slate-200 text-transparent flex items-center justify-center";
    }

    renderPaperTabs();
    renderChapters();
}

function renderPaperTabs() {
    const tabsContainer = $('paper-tabs');
    const papers = mathDatabase[currentClass].papers;
    tabsContainer.innerHTML = '';

    Object.keys(papers).forEach(paperKey => {
        const isActive = paperKey === currentPaper;
        const btn = document.createElement('button');
        btn.onclick = () => {
            currentPaper = paperKey;
            $('chapter-search').value = '';
            renderPaperTabs();
            renderChapters();
        };

        btn.className = isActive
            ? "px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base bg-primary-600 text-white shadow-sm transition flex items-center gap-2"
            : "px-5 py-2.5 rounded-xl font-semibold text-sm sm:text-base bg-slate-100 text-slate-700 hover:bg-slate-200 transition flex items-center gap-2";

        btn.innerHTML = `
            <i class="fa-solid ${isActive ? 'fa-book-open' : 'fa-book'}"></i>
            <span>${papers[paperKey].paperName}</span>
        `;
        tabsContainer.appendChild(btn);
    });
}

function renderChapters() {
    const grid = $('chapters-grid');
    const emptyState = $('empty-state');
    const searchQuery = $('chapter-search').value.trim().toLowerCase();
    const loggedIn = isUserLoggedIn();

    const subjectData = mathDatabase[currentClass].papers[currentPaper];
    $('current-subject-title').innerHTML = `
        <span class="w-2.5 h-7 bg-emerald-500 rounded-full inline-block"></span>
        <span>${subjectData.fullTitle}</span>
    `;

    const filteredChapters = subjectData.chapters.filter(ch =>
        ch.title.toLowerCase().includes(searchQuery) ||
        ch.num.toLowerCase().includes(searchQuery) ||
        ch.sheetTab.toLowerCase().includes(searchQuery) ||
        ch.topics.toLowerCase().includes(searchQuery)
    );

    const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    const countBn = String(filteredChapters.length).replace(/\d/g, d => bengaliDigits[d]);
    $('chapter-count-badge').textContent = `মোট ${countBn}টি অধ্যায়`;

    grid.innerHTML = '';

    if (filteredChapters.length === 0) {
        grid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    grid.classList.remove('hidden');
    emptyState.classList.add('hidden');

    filteredChapters.forEach((chapter, index) => {
        const card = document.createElement('div');
        card.style.animationDelay = `${index * 40}ms`;
        card.className = "bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm card-hover flex flex-col justify-between cursor-pointer group fade-in";
        card.onclick = () => openChapterPage(chapter);

        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-primary-50 text-primary-700 font-bold text-xs sm:text-sm border border-primary-100">
                        ${chapter.num}
                    </span>
                    <span class="font-serif text-xs sm:text-sm font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">
                        ${chapter.formula}
                    </span>
                </div>

                <h4 class="font-serif text-xl font-bold text-slate-900 group-hover:text-primary-600 transition mb-2">
                    ${chapter.title}
                </h4>

                <p class="text-slate-500 text-sm leading-relaxed mb-5">
                    ${chapter.topics}
                </p>
            </div>

            <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span class="text-xs font-medium ${loggedIn ? 'text-emerald-600' : 'text-amber-600'} flex items-center gap-1">
                    <i class="fa-solid ${loggedIn ? 'fa-unlock' : 'fa-lock'}"></i>
                    <span>${loggedIn ? 'উন্মুক্ত' : 'লগইন প্রয়োজন'}</span>
                </span>
                <span class="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 group-hover:text-emerald-600 transition">
                    <span>অধ্যায় খুলুন</span>
                    <i class="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                </span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterChapters() {
    renderChapters();
}

function clearSearch() {
    $('chapter-search').value = '';
    renderChapters();
}

function openChapterPage(chapter) {
    if (!isUserLoggedIn()) {
        sessionStorage.setItem('pendingChapter', JSON.stringify({
            classKey: currentClass,
            paperKey: currentPaper,
            sheetTab: chapter.sheetTab
        }));
        window.location.href = 'register.html';
        return;
    }

    const classInfo = mathDatabase[currentClass];
    const paperInfo = classInfo.papers[currentPaper];
    activeBookKey = paperInfo.bookKey;
    activeChapter = chapter;

    $('cp-class-name').textContent = classInfo.className;
    $('cp-paper-name').textContent = paperInfo.paperName;
    $('cp-chapter-badge').textContent = chapter.num;
    $('cp-tab-name').textContent = chapter.sheetTab;
    $('cp-title').textContent = `${chapter.num}: ${chapter.title}`;
    $('cp-desc').textContent = `আলোচ্য বিষয়: ${chapter.topics}`;
    $('cp-formula').textContent = chapter.formula;

    homeViewEl.classList.add('hidden');
    chapterViewEl.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    loadChapterProblems(activeBookKey, chapter, false);
}

function refreshCurrentChapter() {
    if (activeChapter && activeBookKey) {
        loadChapterProblems(activeBookKey, activeChapter, true);
    }
}

function backToHome() {
    if (overlay.classList.contains('active')) {
        closeSolutionSheet();
    }
    chapterViewEl.classList.add('hidden');
    homeViewEl.classList.remove('hidden');
    renderChapters();
    const selectorEl = $('class-selector');
    if (selectorEl) {
        selectorEl.scrollIntoView({ behavior: 'smooth' });
    }
}

async function loadChapterProblems(bookKey, chapter, forceRefresh = false) {
    const cacheKey = `math_sheet_${bookKey}_${chapter.sheetTab}_v3`;
    problemListEl.innerHTML = `<div class="state-box">গুগল শিট (${escapeHtml(chapter.sheetTab)}) থেকে "${escapeHtml(chapter.num)}: ${escapeHtml(chapter.title)}"-এর প্রশ্ন ও সমাধান লোড হচ্ছে...</div>`;

    if (!forceRefresh) {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
            try {
                const parsed = JSON.parse(cached);
                if (Array.isArray(parsed) && parsed.length) {
                    problemsData = parsed;
                    renderProblemCards(problemsData);
                    return;
                }
            } catch (_) {}
        }
    }

    try {
        const url = `${APPS_SCRIPT_URL}?book=${encodeURIComponent(bookKey)}&tab=${encodeURIComponent(chapter.sheetTab)}`;
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        if (json.status !== 'success' || !Array.isArray(json.problems)) {
            throw new Error(json.message || 'অবৈধ ডেটা ফরম্যাট');
        }

        problemsData = json.problems;
        if (problemsData.length) {
            sessionStorage.setItem(cacheKey, JSON.stringify(problemsData));
        }
        renderProblemCards(problemsData);
    } catch (err) {
        problemListEl.innerHTML = `
            <div class="state-box error">
                <strong>ডেটা লোড করা যায়নি:</strong> ${escapeHtml(err.message)}<br>
                <button class="retry-btn" id="retryLoadBtn">↻ আবার চেষ্টা করুন</button>
            </div>`;
        $('retryLoadBtn')?.addEventListener('click', () => loadChapterProblems(bookKey, chapter, true));
    }
}

async function renderProblemCards(list) {
    if (!list.length) {
        problemListEl.innerHTML = `<div class="state-box">এই অধ্যায়ের (${escapeHtml(activeChapter?.sheetTab || '')}) শিটে এখনো কোনো প্রশ্ন যুক্ত করা হয়নি।</div>`;
        return;
    }

    problemListEl.innerHTML = '';
    list.forEach((prob, idx) => {
        const article = document.createElement('article');
        article.className = 'problem-card';
        article.innerHTML = `
            <span class="problem-badge">${escapeHtml(prob.badge || `সমস্যা ${idx + 1}`)}</span>
            <p class="problem-text">${escapeHtml(prob.question || prob.boardTitle || '')}</p>
            <button class="solve-btn" data-problem="${idx}">▶ সমাধান দেখুন</button>
        `;
        problemListEl.appendChild(article);
    });

    document.querySelectorAll('.solve-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.problem);
            openSolutionSheet(idx);
        });
    });

    await renderMath(problemListEl);
}

/* --- Canvas Shape Drawing (circle & line) --- */
function drawCanvasShape(shapeContainer, item) {
    const type = String(item.type || '').toLowerCase();
    const width = 260;
    const height = 150;

    const cvs = document.createElement('canvas');
    cvs.width = width;
    cvs.height = height;
    shapeContainer.appendChild(cvs);

    const ctx = cvs.getContext('2d');
    const strokeColor = item.color || '#1d4ed8';
    ctx.strokeStyle = strokeColor;
    ctx.fillStyle = strokeColor;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.setLineDash(item.dashed ? [6, 5] : []);

    if (type === 'circle') {
        const rawR = Number(item.r ?? item.w ?? 12);
        const radius = Math.max(12, Math.min(Math.min(width, height) * 0.42, rawR * 6));
        const cx = width / 2;
        const cy = height / 2;

        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        // কেন্দ্র বিন্দু
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
        ctx.fill();
    } else if (type === 'line') {
        const x1Pct = Number(item.x ?? 10);
        const y1Pct = Number(item.y ?? 50);
        const x2Pct = (item.x2 !== null && item.x2 !== undefined && item.x2 !== '')
            ? Number(item.x2)
            : x1Pct + 20;
        const y2Pct = (item.y2 !== null && item.y2 !== undefined && item.y2 !== '')
            ? Number(item.y2)
            : y1Pct;

        // শতকরা স্থানাঙ্ক থেকে ক্যানভাস পিক্সেলে রূপান্তর
        const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
        const px1 = clamp(((x1Pct % 100) / 100) * width, 16, width - 16);
        const py1 = clamp(((y1Pct % 100) / 100) * height, 16, height - 16);
        let px2 = clamp(((x2Pct % 100) / 100) * width, 16, width - 16);
        let py2 = clamp(((y2Pct % 100) / 100) * height, 16, height - 16);

        // খুব ছোট বা শূন্য দৈর্ঘ্য হলে দৃশ্যমান রেখা নিশ্চিত করা
        if (Math.hypot(px2 - px1, py2 - py1) < 20) {
            px2 = Math.min(width - 16, px1 + 90);
        }

        ctx.beginPath();
        ctx.moveTo(px1, py1);
        ctx.lineTo(px2, py2);
        ctx.stroke();

        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(px1, py1, 3.5, 0, Math.PI * 2);
        ctx.arc(px2, py2, 3.5, 0, Math.PI * 2);
        ctx.fill();
    }

    if (item.caption) {
        const cap = document.createElement('div');
        cap.className = 'caption';
        cap.textContent = item.caption;
        shapeContainer.appendChild(cap);
    }
}

async function renderMediaContent(picContainer, item) {
    if (item.svg && String(item.svg).trim().startsWith('<svg')) {
        picContainer.innerHTML = item.svg;
    } else if (item.imageUrl) {
        const img = document.createElement('img');
        img.src = item.imageUrl;
        img.alt = item.caption || 'চিত্র';
        img.loading = 'eager';
        picContainer.appendChild(img);

        await new Promise(resolve => {
            if (img.complete) return resolve();
            img.onload = resolve;
            img.onerror = resolve;
            setTimeout(resolve, 2500);
        });
    }

    if (item.caption) {
        const cap = document.createElement('div');
        cap.className = 'caption';
        cap.textContent = item.caption;
        picContainer.appendChild(cap);
    }
}

function updatePageBadge() {
    pageBadge.textContent = `পৃষ্ঠা ${currentPage}`;
}

function createPositionedNode(item) {
    const wrapper = document.createElement('div');
    wrapper.className = 'sheet-node';
    if (item.box) wrapper.classList.add('has-box');
    if (item.underline) wrapper.classList.add('has-underline');
    if (item.type === 'hint') wrapper.style.zIndex = '20';

    wrapper.style.left = `${item.x ?? 4}%`;
    wrapper.style.top = `${item.y ?? 5}%`;
    wrapper.style.width = `${item.w ?? 28}%`;
    wrapper.style.textAlign = item.align || 'left';

    canvas.appendChild(wrapper);
    return wrapper;
}

async function renderMath(el) {
    let retries = 0;
    while (typeof renderMathInElement !== 'function' && retries < 30) {
        await sleep(100);
        retries++;
    }
    if (typeof renderMathInElement !== 'function') return false;

    renderMathInElement(el, {
        delimiters: [
            { left: '\\[', right: '\\]', display: true },
            { left: '$$', right: '$$', display: true },
            { left: '\\(', right: '\\)', display: false },
            { left: '$', right: '$', display: false }
        ],
        throwOnError: false
    });
    return true;
}

async function typeText(el, text, id) {
    const characters = splitCharacters(text);
    el.classList.add('typing');

    while (charIndex < characters.length) {
        if (id !== generation) return false;
        await waitIfPaused();
        if (id !== generation) return false;

        el.appendChild(document.createTextNode(characters[charIndex]));
        charIndex++;

        await nextFrame();
        if (id !== generation) return false;
        await sleep(speed);
    }

    el.classList.remove('typing');
    return id === generation;
}

async function wipeToPage(nextPage, id) {
    if (id !== generation) return;
    statusEl.textContent = `নতুন পাতা শুরু হচ্ছে (পৃষ্ঠা ${nextPage})...`;

    canvas.classList.add('wiping');
    await sleep(380);
    if (id !== generation) return;

    canvas.innerHTML = '';
    currentPage = nextPage;
    updatePageBadge();

    canvas.classList.remove('wiping');
    await nextFrame();
    await sleep(180);
}

function updateProgress() {
    const total = activeItems.length;
    if (!total) return;
    bar.style.width = Math.min(100, (itemIndex / total) * 100) + '%';
}

async function process() {
    const id = generation;

    while (itemIndex < activeItems.length) {
        if (id !== generation) return;
        await waitIfPaused();
        if (id !== generation) return;

        const item = activeItems[itemIndex];
        const targetPage = item.page || 1;

        if (targetPage > currentPage) {
            await sleep(500);
            if (id !== generation) return;
            await wipeToPage(targetPage, id);
            if (id !== generation) return;
        }

        if (!currentEl) {
            if (item.delay && Number(item.delay) > 0) {
                await sleep(Number(item.delay));
                if (id !== generation) return;
            }

            const wrapper = createPositionedNode(item);
            charIndex = 0;

            const alignLabel = item.align === 'center' ? 'মাঝে' : item.align === 'right' ? 'ডানে' : 'বামে';
            statusEl.textContent = item.type === 'hint'
                ? `শিক্ষকের ব্যাখ্যা...`
                : `পৃষ্ঠা ${currentPage} · খাতার ${alignLabel} অংশে লেখা হচ্ছে...`;

            if (item.type === 'circle' || item.type === 'line') {
                const shapeBox = document.createElement('div');
                shapeBox.className = 'node-shape node-picture';
                wrapper.appendChild(shapeBox);

                drawCanvasShape(shapeBox, item);
                await nextFrame();
                if (id !== generation) return;
                shapeBox.classList.add('show');
                await sleep(350);
            } else if (item.type === 'image') {
                const pic = document.createElement('div');
                pic.className = 'node-picture';
                wrapper.appendChild(pic);

                await renderMediaContent(pic, item);
                if (id !== generation) return;

                await nextFrame();
                if (id !== generation) return;
                pic.classList.add('show');
                await sleep(350);
            } else if (item.type === 'math') {
                const mathEl = document.createElement('div');
                mathEl.className = 'node-math';
                mathEl.textContent = `\\[${item.text}\\]`;
                wrapper.appendChild(mathEl);

                await renderMath(mathEl);
                await nextFrame();
                if (id !== generation) return;
                await sleep(420);
            } else {
                const textEl = document.createElement('div');
                textEl.className =
                    item.type === 'title' ? 'node-title' :
                    item.type === 'data' ? 'node-data' :
                    item.type === 'result' ? 'node-result' :
                    item.type === 'note' ? 'node-note' :
                    item.type === 'hint' ? 'node-hint' : 'node-text';

                wrapper.appendChild(textEl);
                currentEl = textEl;

                const done = await typeText(currentEl, item.text, id);
                if (!done) return;

                await renderMath(currentEl);

                if (item.type === 'hint') {
                    const holdTime = item.hold ?? 2500;
                    let elapsed = 0;
                    const stepMs = 100;

                    while (elapsed < holdTime) {
                        if (id !== generation) return;
                        await waitIfPaused();
                        if (id !== generation) return;
                        await sleep(stepMs);
                        elapsed += stepMs;
                    }

                    if (id !== generation) return;
                    textEl.classList.add('fade-out');
                    await sleep(460);
                    if (id !== generation) return;
                    wrapper.remove();
                } else {
                    await sleep(220);
                }
            }
        }

        currentEl = null;
        itemIndex++;
        updateProgress();

        if (itemIndex < activeItems.length && manualStepCheck.checked && !isMobilePortrait()) {
            await waitForNextStep();
            if (id !== generation) return;
        }
    }

    if (id === generation) {
        running = false;
        paused = false;
        finished = true;
        waitingForNextStep = false;
        nextStepBtn.disabled = true;
        statusEl.textContent = 'সমাধান সম্পন্ন ✓';
        togglePlayBtn.textContent = '↻ আবার শুরু';
        bar.style.width = '100%';
    }
}

function handleTogglePlay() {
    if (running) {
        paused = true;
        running = false;
        togglePlayBtn.textContent = '▶ চালু করুন';
        statusEl.textContent = 'বিরতিতে আছে';
        return;
    }

    if (paused) {
        paused = false;
        running = true;
        togglePlayBtn.textContent = 'Ⅱ থামান';
        statusEl.textContent = waitingForNextStep
            ? 'পরবর্তী ধাপের জন্য Next Step চাপুন'
            : 'আবার লেখা চলছে...';
        resumeWaiters();
        return;
    }

    if (finished) {
        resetSheetState();
    }

    running = true;
    generation++;
    togglePlayBtn.textContent = 'Ⅱ থামান';
    statusEl.textContent = 'খাতায় লেখা শুরু হচ্ছে...';
    process();
}

function resetSheetState() {
    generation++;
    if (openTimer) { clearTimeout(openTimer); openTimer = null; }

    running = false;
    paused = false;
    finished = false;
    resumeWaiters();
    clearStepWaiters();

    itemIndex = 0;
    charIndex = 0;
    currentPage = 1;
    currentEl = null;

    canvas.classList.remove('wiping');
    canvas.innerHTML = '';
    updatePageBadge();

    bar.style.width = '0%';
    statusEl.textContent = 'প্রস্তুত';
    togglePlayBtn.textContent = '▶ চালু করুন';
}

function openSolutionSheet(problemIndex) {
    const problem = problemsData[problemIndex];
    if (!problem) return;

    resetSheetState();
    activeItems = problem.items || [];
    sheetTitle.textContent = problem.boardTitle || 'সমাধান খাতা';

    document.body.style.overflow = 'hidden';
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');

    openTimer = setTimeout(() => {
        openTimer = null;
        if (overlay.classList.contains('active')) handleTogglePlay();
    }, 280);
}

function closeSolutionSheet() {
    generation++;
    if (openTimer) { clearTimeout(openTimer); openTimer = null; }

    running = false;
    paused = false;
    resumeWaiters();
    clearStepWaiters();

    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

backBtn.addEventListener('click', closeSolutionSheet);
togglePlayBtn.addEventListener('click', handleTogglePlay);
nextStepBtn.addEventListener('click', triggerNextStep);

manualStepCheck.addEventListener('change', () => {
    if (!manualStepCheck.checked && waitingForNextStep) {
        triggerNextStep();
    }
});

window.addEventListener('resize', () => {
    if (isMobilePortrait() && waitingForNextStep) {
        manualStepCheck.checked = false;
        triggerNextStep();
    }
});

$('speed').addEventListener('change', e => {
    speed = Number(e.target.value);
});

window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
        closeSolutionSheet();
    }
});

window.addEventListener('DOMContentLoaded', () => {
    updateAuthHeader();
    renderPaperTabs();
    renderChapters();

    const pendingRaw = sessionStorage.getItem('pendingChapter');
    if (pendingRaw && isUserLoggedIn()) {
        sessionStorage.removeItem('pendingChapter');
        try {
            const pending = JSON.parse(pendingRaw);
            if (pending.classKey && mathDatabase[pending.classKey]) {
                selectMainClass(pending.classKey);
                if (pending.paperKey && mathDatabase[pending.classKey].papers[pending.paperKey]) {
                    currentPaper = pending.paperKey;
                    renderPaperTabs();
                    renderChapters();
                }
                const targetChapter = mathDatabase[pending.classKey]
                    ?.papers[currentPaper]
                    ?.chapters.find(c => c.sheetTab === pending.sheetTab);
                if (targetChapter) {
                    openChapterPage(targetChapter);
                }
            }
        } catch (_) {}
    }
});