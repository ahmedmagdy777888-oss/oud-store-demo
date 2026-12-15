'use strict';
/* ===== أبو مالك، نسخة تجريبية ثابتة. كل البيانات وهمية للعرض فقط ===== */

/* ===== إعدادات المتجر: عدّل هذه القيم قبل الإطلاق ===== */
const CONFIG = {
    demo: true,                       // اجعلها false عند تشغيل الدفع والطلبات الحقيقية
    whatsapp: '966500000000',         // رقم واتساب بالصيغة الدولية بدون + (مثال فقط، استبدله)
    phone: '+966 50 000 0000',
    email: 'hello@abumalik.example',
    instagram: '', snapchat: '', tiktok: '', x: '',
    cr: '',                           // رقم السجل التجاري
    vat: '',                          // الرقم الضريبي
    adminPin: '1234',                 // رمز تجريبي؛ لوحة التحكم الحقيقية تحتاج تسجيل دخول من خادم
};

const PHOTO_KEYS = ['p-bakhoor','p-blend','p-maamoul','p-moroki','p-kalimantan','p-chips','p-mabkhara','p-burner2','p-giftset','p-discovery','p-oil'];
const VECTOR_PHOTOS = { 'p-oil': 'img/p-oil.svg' };
const PHOTOS = {};
PHOTO_KEYS.forEach(k => { PHOTOS[k] = VECTOR_PHOTOS[k] || 'img/' + k + '-480.webp'; });
const HERO = 'img/hero-1600.webp';
function photo(key, attrs) {
    const a = Object.assign({ decoding: 'async' }, attrs);
    if (VECTOR_PHOTOS[key]) return h('img', Object.assign(a, { src: VECTOR_PHOTOS[key] }));
    return h('img', Object.assign(a, {
        src: 'img/' + key + '-800.webp',
        srcset: 'img/' + key + '-480.webp 480w, img/' + key + '-800.webp 800w',
        sizes: a.sizes || '(max-width: 600px) 50vw, 300px',
        width: '800', height: '800',
    }));
}
const waLink = text => 'https://wa.me/' + CONFIG.whatsapp + (text ? '?text=' + encodeURIComponent(text) : '');

const PHOTO_OPTIONS = [
    { value: 'p-bakhoor', label: 'بخور في مرطبان' },
    { value: 'p-blend', label: 'بخور بالعنبر والزعفران' },
    { value: 'p-maamoul', label: 'معمول في طبق نحاسي' },
    { value: 'p-moroki', label: 'أخشاب عود مروكي' },
    { value: 'p-kalimantan', label: 'أخشاب عود كلمنتان' },
    { value: 'p-chips', label: 'أخشاب عود هندي' },
    { value: 'p-mabkhara', label: 'مبخرة نحاسية ذهبية' },
    { value: 'p-burner2', label: 'مبخرة رخام عصرية' },
    { value: 'p-giftset', label: 'طقم ضيافة' },
    { value: 'p-discovery', label: 'طقم اكتشاف' },
    { value: 'p-oil', label: 'زجاجة دهن (توضيحية)' },
];

const CATEGORIES = [
    { key: 'bakhoor', name: 'البخور المعطر', photo: 'p-bakhoor', blurb: 'خلطات الدار المنقوعة على مهل، دخانها يُعرف من باب البيت.' },
    { key: 'maamoul', name: 'المعمول', photo: 'p-maamoul', blurb: 'معمول يُعجن ويُكبس بالطريقة القديمة، قطعة واحدة تكفي الدار.' },
    { key: 'chips', name: 'أخشاب العود', photo: 'p-moroki', blurb: 'مروكي وكلمنتان وهندي بدرجات موثقة، للجمر الصافي.' },
    { key: 'oils', name: 'دهن العود', photo: 'p-oil', blurb: 'دهن عود خالص يُقطَّر من الخشب نفسه، قطرة واحدة تكفي يومك.' },
    { key: 'sets', name: 'الأطقم والهدايا', photo: 'p-giftset', blurb: 'أطقم ضيافة واكتشاف تُغلَّف كما تستحق الهدية.' },
    { key: 'burners', name: 'المباخر', photo: 'p-mabkhara', blurb: 'نحاس مطلي بالذهب ورخام عصري، إكسسوار المجلس الأول.' },
];

const DEFAULT_PRODUCTS = [
    { id: 'royal-bakhoor', audience: 'occasion', name: 'بخور أبو مالك الملكي', category: 'bakhoor', price: 240, oldPrice: 290, unit: '50 جم', variants: [{ unit: '50 جم', price: 240, oldPrice: 290 }, { unit: '100 جم', price: 450, oldPrice: 560 }], photo: 'p-bakhoor', badge: 'الأكثر مبيعاً', stock: 60, sold: 186, rating: 4.9, reviews: 231,
      desc: 'رقائق العود تنقع في زيوتها أربعة أسابيع على مهل، فإذا مسّها الجمر فاض الدخان عبقاً يملأ المجلس ويعلق بالثياب طوال المساء.',
      notes: 'عود وعنبر وورد طائفي ولمسة مسك. دخان أبيض كثيف، وفوحانه يُعرف من باب الدار.' },
    { id: 'amber-blend', audience: 'daily', name: 'بخور العنبر والزعفران', category: 'bakhoor', price: 195, unit: '50 جم', variants: [{ unit: '50 جم', price: 195 }, { unit: '100 جم', price: 370 }], photo: 'p-blend', badge: 'جديد', stock: 45, sold: 74, rating: 4.8, reviews: 96,
      desc: 'خلطة الدار الأقرب إلى القلب: عنبر يدفئ الدخان وزعفران يكسوه روح الضيافة، لمجلس يومي لا يشبه غيره.',
      notes: 'حلاوة دافئة ودخان متوسط الكثافة، خيار التبخير اليومي بعد العصر.' },
    { id: 'maamoul', audience: 'daily', name: 'معمول المجلس', category: 'maamoul', price: 160, unit: '250 جم', variants: [{ unit: '250 جم', price: 160 }, { unit: '500 جم', price: 300 }], photo: 'p-maamoul', stock: 70, sold: 402, rating: 4.8, reviews: 521,
      desc: 'معمول يُعجن ويُكبس على الطريقة القديمة. قطعة واحدة على الجمر تكفي لتعطير الدار من بابها إلى سطحها.',
      notes: 'بطيء الذوبان طويل الفوحان، رفيق المجالس اليومية والضيوف المفاجئين.' },
    { id: 'moroki', audience: 'occasion', name: 'عود مروكي سوبر', category: 'chips', price: 540, oldPrice: 620, unit: '100 جم', variants: [{ unit: '100 جم', price: 540, oldPrice: 620 }, { unit: '50 جم', price: 290 }, { unit: '250 جم', price: 1290 }], photo: 'p-moroki', badge: 'درجة أولى', stock: 22, sold: 143, rating: 4.8, reviews: 175,
      desc: 'قطع مروكي دهنية الملمس من مرتفعات آسيا، تشتعل سريعاً وتفيض بحلاوة خشبية يعرفها أهل الذوق.',
      notes: 'حلاوة واضحة مع نفحات دخانية ناعمة، درجة تُقدَّم للضيوف الكرام.' },
    { id: 'kalimantan', audience: 'occasion', name: 'عود كلمنتان فاخر', category: 'chips', price: 410, unit: '100 جم', variants: [{ unit: '100 جم', price: 410 }, { unit: '50 جم', price: 220 }], photo: 'p-kalimantan', stock: 18, sold: 58, rating: 4.7, reviews: 143,
      desc: 'من غابات كلمنتان العتيقة، أخشاب تُقطَّع بيد الخبراء فتمنح دخاناً أبيض كثيفاً ورائحة ترابية راقية.',
      notes: 'طابع ترابي خشبي هادئ، لمن يحب الرائحة الكلاسيكية غير الحادة.' },
    { id: 'hindi-chips', audience: 'occasion', name: 'عود هندي معتّق', category: 'chips', price: 720, unit: '100 جم', variants: [{ unit: '100 جم', price: 720 }, { unit: '50 جم', price: 380 }], photo: 'p-chips', badge: 'للخبراء', stock: 9, sold: 41, rating: 4.9, reviews: 88,
      desc: 'أخشاب هندية قضت سنوات في التعتيق حتى اسودّت بالدهن، لمن يطلب الدخان الثقيل الذي يبقى في المكان بعد رحيل الضيوف.',
      notes: 'نفاذ قوي بطابع فاخر عميق، يُستخدم بحبات قليلة على جمر هادئ.' },
    { id: 'oil-cambodi', audience: 'occasion', name: 'دهن عود كمبودي', category: 'oils', price: 650, unit: '3 مل (ربع تولة)', variants: [{ unit: '3 مل (ربع تولة)', price: 650 }, { unit: '12 مل (تولة)', price: 2400 }], photo: 'p-oil', badge: 'جديد', stock: 14, sold: 37, rating: 4.9, reviews: 44,
      desc: 'دهن عود كمبودي يُقطَّر من أخشاب معتّقة، يفتح بحلاوة فاكهية ثم يستقر على خشب دافئ يدوم من الصباح إلى المساء.',
      notes: 'حلاوة كمبودية واضحة، ثبات أكثر من 12 ساعة على الجلد. قطرة على المعصم وخلف الأذن تكفي.' },
    { id: 'oil-hindi', audience: 'occasion', name: 'دهن عود هندي أسامي', category: 'oils', price: 890, unit: '3 مل (ربع تولة)', variants: [{ unit: '3 مل (ربع تولة)', price: 890 }, { unit: '12 مل (تولة)', price: 3300 }], photo: 'p-oil', badge: 'للخبراء', stock: 8, sold: 21, rating: 4.8, reviews: 29,
      desc: 'دهن هندي أسامي بطابعه الحيواني العميق الذي يعرفه أهل العود، لمن يريد حضوراً لا يُنسى في المجلس.',
      notes: 'دخاني جلدي عميق، يُستخدم بكمية قليلة جداً.' },
    { id: 'oil-daily', audience: 'daily', name: 'مخلّط أبو مالك اليومي', category: 'oils', price: 180, unit: '6 مل', photo: 'p-oil', stock: 40, sold: 133, rating: 4.7, reviews: 158,
      desc: 'مخلّط دهن عود مع ورد طائفي وعنبر، ألطف من الدهن الخالص ومناسب للدوام واليوم العادي.',
      notes: 'ورد ناعم فوق قاعدة عود، فوحان متوسط وثبات 6 إلى 8 ساعات.' },
    { id: 'mabkhara', audience: 'gift', name: 'مبخرة نحاسية مطلية بالذهب', category: 'burners', price: 185, unit: 'قطعة', photo: 'p-mabkhara', stock: 35, sold: 98, rating: 4.9, reviews: 112,
      desc: 'نحاس منقوش بزخارف هندسية ومطلي بالذهب، تحمل الجمر بثبات وتجلس في المجلس كأنها قطعة من تراثه.',
      notes: 'ارتفاع 22 سم، قاعدة عازلة للحرارة، تتحمل الفحم الطبيعي والكهربائي.' },
    { id: 'burner-modern', audience: 'gift', name: 'مبخرة رخام ونحاس', category: 'burners', price: 230, unit: 'قطعة', photo: 'p-burner2', badge: 'جديد', stock: 20, sold: 26, rating: 4.7, reviews: 31,
      desc: 'رخام أبيض ونحاس مصقول في تصميم عصري هادئ، لمن يحب دخانه تقليدياً ومبخرته على ذوق اليوم.',
      notes: 'قاعدة رخامية ثابتة ووعاء نحاسي قابل للفك والتنظيف.' },
    { id: 'giftset', audience: 'gift', name: 'طقم الضيافة الملكي', category: 'sets', price: 690, oldPrice: 820, unit: 'طقم 3 قطع', variants: undefined, photos: ['p-giftset', 'p-bakhoor', 'p-maamoul', 'p-mabkhara'], photo: 'p-giftset', badge: 'هدية مثالية', stock: 16, sold: 52, rating: 5.0, reviews: 87,
      desc: 'علبة مخملية تضم بخور أبو مالك الملكي 50 جم، ومعمول المجلس 125 جم، ومبخرة نحاسية صغيرة. تُغلَّف وتُبعث ببطاقة إهداء بخط اليد.',
      notes: 'الطقم الأكثر اختياراً للأعياد والترقيات والزيارات الرسمية.' },
    { id: 'discovery', audience: 'all', name: 'طقم اكتشاف البخور', category: 'sets', price: 120, unit: '6 عينات', variants: undefined, photos: ['p-discovery', 'p-bakhoor', 'p-blend', 'p-maamoul'], photo: 'p-discovery', stock: 80, sold: 310, rating: 4.8, reviews: 412,
      desc: 'ست عينات من أشهر خلطات البخور والمعمول في مرطبانات صغيرة أنيقة. جرّبها على جمرك قبل أن تختار حجمك الكبير.',
      notes: 'تُخصم قيمته من أول طلب كامل فوق 300 ر.س.' },
];

const ORDER_STATUSES = ['جديد', 'قيد التجهيز', 'تم الشحن', 'مكتمل', 'ملغي'];

const SEED_ORDERS = [
    { id: 'DO-1041', customer: 'عبدالله المطيري', city: 'الرياض', items: 'بخور أبو مالك الملكي × 2', total: 480, method: 'مدى', status: 'جديد', date: '9 ديسمبر' },
    { id: 'DO-1040', customer: 'نورة القحطاني', city: 'جدة', items: 'طقم الضيافة الملكي × 1، معمول المجلس × 1', total: 850, method: 'Apple Pay', status: 'قيد التجهيز', date: '8 ديسمبر' },
    { id: 'DO-1039', customer: 'محمد العتيبي', city: 'الدمام', items: 'عود هندي معتّق × 1', total: 720, method: 'تمارا', status: 'تم الشحن', date: '7 ديسمبر' },
    { id: 'DO-1038', customer: 'سارة الشمري', city: 'الخبر', items: 'طقم اكتشاف البخور × 1', total: 120, method: 'الدفع عند الاستلام', status: 'مكتمل', date: '6 ديسمبر' },
    { id: 'DO-1037', customer: 'خالد الدوسري', city: 'مكة المكرمة', items: 'عود مروكي سوبر × 2', total: 1080, method: 'فيزا', status: 'مكتمل', date: '5 ديسمبر' },
];

const DEFAULT_SETTINGS = { storeName: 'أبو مالك', announcement: 'شحن مجاني للطلبات فوق 300 ر.س داخل السعودية', shippingFee: 25, freeAbove: 300 };

const PAYMENT_METHODS = [
    { value: 'mada', label: 'مدى' },
    { value: 'applepay', label: 'Apple Pay' },
    { value: 'card', label: 'فيزا / ماستركارد' },
    { value: 'stcpay', label: 'STC Pay' },
    { value: 'tamara', label: 'تمارا (4 دفعات)' },
    { value: 'cod', label: 'الدفع عند الاستلام' },
];

const methodLabel = v => (PAYMENT_METHODS.find(m => m.value === v) || {}).label || v;
const catName = k => (CATEGORIES.find(c => c.key === k) || {}).name || k;

/* ===== state, persisted on this device only ===== */
function load(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
}
function persist(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

let products = load('oud-products.v3', DEFAULT_PRODUCTS);
let cart = load('oud-cart.v3', []);
let orders = load('oud-orders.v3', SEED_ORDERS);
let settings = load('oud-settings.v3', DEFAULT_SETTINGS);

const setProducts = v => { products = v; persist('oud-products.v3', v); };
const setCart = v => { cart = v; persist('oud-cart.v3', v); };
const setOrders = v => { orders = v; persist('oud-orders.v3', v); };
const setSettings = v => { settings = v; persist('oud-settings.v3', v); };

/* session-only UI state */
let selectedId = null;
let shopCat = 'all';
let shopAud = 'all';
let wishlist = load('oud-wishlist.v1', []);
const toggleWish = id => {
    wishlist = wishlist.includes(id) ? wishlist.filter(w => w !== id) : [...wishlist, id];
    persist('oud-wishlist.v1', wishlist);
};
let adminOk = false;
const ui = {
    shopSort: 'popular', shopQuery: '',
    cartMethod: 'mada', cartName: '', cartPhone: '', cartCity: '', cartAddress: '', cartErrors: {}, placed: null,
    pdpVariant: 0, pdpPhoto: 0, pdpQty: 1, menuOpen: false, filtersOpen: false,
    pin: '', adminTab: 'dash',
    addShow: false, editId: null,
    addForm: { name: '', category: 'bakhoor', price: '', unit: '', desc: '', notes: '', badge: '', stock: '10', photo: 'p-bakhoor' },
    editForm: null,
    settingsForm: null,
    added: {},
};

/* كل منتج له حجم افتراضي، وبعض المنتجات لها أحجام إضافية (variants) */
function variantOf(p, v) {
    if (p.variants && p.variants.length) return p.variants[v] || p.variants[0];
    return { unit: p.unit, price: p.price, oldPrice: p.oldPrice };
}
const sameLine = (i, id, v) => i.id === id && (i.v || 0) === (v || 0);
function addToCart(id, qty, v) {
    v = v || 0;
    const existing = cart.find(i => sameLine(i, id, v));
    if (existing) setCart(cart.map(i => sameLine(i, id, v) ? { ...i, qty: Math.min(i.qty + qty, 20) } : i));
    else setCart([...cart, { id, qty, v }]);
    const prod = products.find(pr => pr.id === id);
    showToast('أُضيف إلى السلة' + (prod ? ': ' + prod.name : ''));
}

let toastTimer = null;
function showToast(msg) {
    let t = document.querySelector('.oud-toast');
    if (!t) { t = h('div', { class: 'oud-toast', role: 'status' }); document.body.append(t); }
    t.replaceChildren(h('span', { class: 'oud-toast-check', 'aria-hidden': 'true' }, '✓'), msg);
    requestAnimationFrame(() => t.classList.add('oud-toast-in'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('oud-toast-in'), 2400);
}

let revealIO = null;
function setupReveals() {
    if (!('IntersectionObserver' in window)) return;
    if (revealIO) revealIO.disconnect();
    revealIO = new IntersectionObserver(es => {
        es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('oud-in'); revealIO.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.oud-section').forEach(sec => {
        const grid = sec.querySelector(':scope > .oud-grid');
        if (grid) {
            Array.from(grid.children).forEach((c, i) => {
                c.classList.add('oud-reveal');
                c.style.transitionDelay = (Math.min(i % 4, 3) * 70) + 'ms';
                revealIO.observe(c);
            });
        } else {
            sec.classList.add('oud-reveal');
            revealIO.observe(sec);
        }
    });
}
const cartCount = () => cart.reduce((n, i) => n + i.qty, 0);
const cartTotal = () => cart.reduce((sum, i) => { const p = products.find(pr => pr.id === i.id); return sum + (p ? variantOf(p, i.v).price * i.qty : 0); }, 0);

/* ===== dom helpers ===== */
function h(tag, attrs, ...children) {
    const e = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
        if (v == null) continue;
        if (k === 'class') e.className = v;
        else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
        else e.setAttribute(k, v);
    }
    for (const c of children.flat(9)) {
        if (c == null || c === false) continue;
        e.append(c.nodeType ? c : document.createTextNode(String(c)));
    }
    return e;
}
function priceNode(value, old, big) {
    return h('span', { class: big ? 'oud-price oud-price-big' : 'oud-price' },
        h('bdi', null, value.toLocaleString('en-US') + ' ر.س'),
        old ? h('s', { class: 'oud-price-old' }, h('bdi', null, old.toLocaleString('en-US') + ' ر.س')) : null);
}
function link(path, cls, onclick, ...kids) {
    return h('a', { href: '#' + path, class: cls || null, onclick: ev => { if (onclick) onclick(); } }, ...kids);
}
function go(path) {
    if (location.hash === '#' + path) { render(); window.scrollTo(0, 0); }
    else location.hash = path;
}
function textField(label, value, onInput, opts) {
    opts = opts || {};
    const inp = h(opts.multiline ? 'textarea' : 'input', {
        class: 'kf-input' + (opts.error ? ' kf-input-error' : ''), type: opts.multiline ? null : (opts.type || 'text'),
        inputmode: opts.inputmode || null, autocomplete: opts.autocomplete || null, placeholder: opts.placeholder || null,
        dir: opts.dir || null, 'aria-invalid': opts.error ? 'true' : null, rows: opts.multiline ? '2' : null,
    });
    inp.value = value;
    inp.addEventListener('input', () => onInput(inp.value));
    return h('label', { class: 'kf-field' }, h('span', { class: 'kf-field-label' }, label), inp,
        opts.error ? h('span', { class: 'kf-field-error', role: 'alert' }, opts.error) : null);
}
function choiceRow(label, options, value, onChange) {
    return h('div', { class: 'kf-choice' }, h('p', { class: 'kf-choice-label' }, label),
        h('div', { class: 'kf-choice-row' }, options.map(o =>
            h('button', { type: 'button', class: 'kf-chip' + (o.value === value ? ' kf-chip-on' : ''), onclick: () => onChange(o.value) }, o.label))));
}
function callout(title, tone, ...kids) {
    return h('div', { class: 'kf-callout kf-callout-' + tone, role: 'note' }, h('p', { class: 'kf-callout-title' }, title), ...kids);
}
function todayAr() {
    try { return new Date().toLocaleDateString('ar-SA-u-ca-gregory-nu-latn', { day: 'numeric', month: 'long' }); }
    catch (e) { return 'اليوم'; }
}

/* ===== promo ticker ===== */
const TICKS = [
    'شحن مجاني للطلبات فوق 300 ر.س داخل السعودية',
    'طقم اكتشاف البخور: ست عينات تُخصم قيمتها من طلبك الأول',
    'تغليف هدايا وبطاقة إهداء بخط اليد مع كل طقم',
    'إرجاع مجاني خلال 14 يوماً للمنتجات غير المفتوحة',
];

/* ===== chrome: banner, nav, footer, cards ===== */
const LOGO_MARK = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M27 6c-3 4 3 6 0 10s3 6 0 10"/><path d="M37 9c-3 4 3 6 0 10s3 5 0 8"/><path d="M20 32h24"/><path d="M22 32c0 7 4 11 10 11s10-4 10-11"/><path d="M28 43l-2 7h12l-2-7"/><path d="M22 50h20v5H22z"/></svg>';
function logo() {
    const mark = h('span', { class: 'oud-logo-mark' });
    mark.innerHTML = LOGO_MARK;
    return link('/', 'oud-brand', () => { ui.menuOpen = false; }, mark,
        h('span', { class: 'oud-logo-text' },
            h('span', { class: 'oud-logo-name' }, settings.storeName),
            h('span', { class: 'oud-logo-tag' }, 'دار العود والبخور')));
}
function demoBanner() {
    if (!CONFIG.demo) return null;
    return h('div', { class: 'oud-demo-banner', role: 'note' },
        'نسخة تجريبية: الطلب والدفع محاكاة ولن يُخصم أي مبلغ');
}
function navLink(path, label, end) {
    const route = currentRoute();
    const active = end ? route === path : route.startsWith(path);
    return h('a', { href: '#' + path, 'aria-current': active ? 'page' : null, onclick: () => { ui.menuOpen = false; } }, label);
}
function countBadge(n) {
    return n > 0 ? h('span', { class: 'oud-cart-badge' }, h('bdi', null, String(n))) : null;
}
function storeNav() {
    const ticks = [settings.announcement].concat(TICKS.filter(t => t !== settings.announcement)).filter(Boolean);
    return h('div', null,
        h('div', { class: 'oud-ticker', 'aria-label': 'عروض المتجر' },
            h('div', { class: 'oud-ticker-track' },
                ticks.concat(ticks).map(t => h('span', { class: 'oud-ticker-item' }, t)))),
        h('header', { class: 'oud-topbar' + (ui.menuOpen ? ' oud-menu-open' : '') },
            h('button', { type: 'button', class: 'oud-menu-btn', 'aria-label': ui.menuOpen ? 'إغلاق القائمة' : 'فتح القائمة',
                'aria-expanded': ui.menuOpen ? 'true' : 'false', onclick: () => { ui.menuOpen = !ui.menuOpen; render(); } },
                h('span', { 'aria-hidden': 'true' }, ui.menuOpen ? '✕' : '☰')),
            logo(),
            h('nav', { class: 'oud-nav', 'aria-label': 'أقسام المتجر' },
                navLink('/', 'الرئيسية', true),
                navLink('/shop', 'المتجر'),
                navLink('/guide', 'دليل التبخير'),
                navLink('/about', 'قصتنا')),
            h('div', { class: 'oud-tools' },
                h('a', { href: '#/wishlist', class: 'oud-toollink', 'aria-label': 'المفضلة', 'aria-current': currentRoute() === '/wishlist' ? 'page' : null },
                    h('span', { 'aria-hidden': 'true' }, '♡'), countBadge(wishlist.length)),
                h('a', { href: '#/cart', class: 'oud-toollink oud-cartlink', 'aria-current': currentRoute() === '/cart' ? 'page' : null },
                    'السلة', countBadge(cartCount())))));
}
function socialLinks() {
    const nets = [
        ['instagram', 'إنستغرام', u => 'https://instagram.com/' + u],
        ['snapchat', 'سناب شات', u => 'https://snapchat.com/add/' + u],
        ['tiktok', 'تيك توك', u => 'https://tiktok.com/@' + u],
        ['x', 'إكس', u => 'https://x.com/' + u],
    ].filter(n => CONFIG[n[0]]);
    if (!nets.length) return null;
    return h('p', { class: 'oud-footer-line oud-social' }, nets.map(n => h('a', { href: n[2](CONFIG[n[0]]), target: '_blank', rel: 'noopener' }, n[1])));
}
function footer() {
    return h('footer', { class: 'oud-footer' },
        h('div', { class: 'oud-footer-cols' },
            h('div', null,
                logo(),
                h('p', { class: 'oud-footer-line oud-footer-about' }, 'دار سعودية للبخور المعطر والمعمول وأخشاب العود ودهنه، نختار كل دفعة بأنفسنا ونغلّفها كما تستحق الهدية.'),
                socialLinks()),
            h('div', null,
                h('p', { class: 'oud-footer-title' }, 'تسوّق'),
                h('p', { class: 'oud-footer-line' }, link('/shop', null, null, 'كل المنتجات')),
                h('p', { class: 'oud-footer-line' }, link('/guide', null, null, 'دليل التبخير وأنواع العود')),
                h('p', { class: 'oud-footer-line' }, link('/wishlist', null, null, 'المفضلة')),
                h('p', { class: 'oud-footer-line' }, link('/about', null, null, 'قصة أبو مالك'))),
            h('div', null,
                h('p', { class: 'oud-footer-title' }, 'المساعدة'),
                h('p', { class: 'oud-footer-line' }, link('/shipping', null, null, 'الشحن والتوصيل')),
                h('p', { class: 'oud-footer-line' }, link('/returns', null, null, 'الاستبدال والاسترجاع')),
                h('p', { class: 'oud-footer-line' }, link('/pay', null, null, 'طرق الدفع')),
                h('p', { class: 'oud-footer-line' }, link('/privacy', null, null, 'سياسة الخصوصية')),
                h('p', { class: 'oud-footer-line' }, link('/terms', null, null, 'الشروط والأحكام'))),
            h('div', null,
                h('p', { class: 'oud-footer-title' }, 'تواصل معنا'),
                h('p', { class: 'oud-footer-line' }, h('a', { href: waLink('السلام عليكم، عندي استفسار'), target: '_blank', rel: 'noopener' }, 'واتساب: ', h('bdi', { dir: 'ltr' }, CONFIG.phone))),
                h('p', { class: 'oud-footer-line' }, h('a', { href: 'mailto:' + CONFIG.email }, h('bdi', null, CONFIG.email))),
                h('p', { class: 'oud-footer-line' }, 'السبت إلى الخميس، 9 صباحاً إلى 11 مساءً'))),
        h('div', { class: 'oud-footer-legal' },
            h('p', null, '© 2026 ' + settings.storeName + '. جميع الحقوق محفوظة.'),
            h('p', null,
                CONFIG.cr ? h('span', null, 'السجل التجاري ', h('bdi', null, CONFIG.cr)) : null,
                CONFIG.vat ? h('span', null, 'الرقم الضريبي ', h('bdi', null, CONFIG.vat)) : null,
                h('span', { class: 'oud-paymarks' }, 'مدى · Apple Pay · Visa · Mastercard · تمارا'))));
}
function whatsappFab() {
    const a = h('a', { class: 'oud-wa', href: waLink('السلام عليكم، أبغى أستفسر عن منتجاتكم'), target: '_blank', rel: 'noopener', 'aria-label': 'تواصل معنا على واتساب' });
    a.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.6L3 29l7-2.2c1.8 1 3.9 1.6 6 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.1c-2 0-3.9-.6-5.5-1.6l-.4-.2-4.1 1.3 1.3-4-.3-.4a10.4 10.4 0 0 1-1.7-5.6C5.3 9.9 10.1 5.2 16 5.2s10.6 4.7 10.6 10.5S21.9 26.1 16 26.1zm5.8-7.8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.6 8.6 0 0 1-4.3-3.7c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.5l-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.5 1.1 2.9 1.2 3.1 2.1 3.2 5.1 4.5c1.9.8 2.6.9 3.6.7.6-.1 1.9-.8 2.1-1.5s.3-1.3.2-1.5-.2-.2-.5-.3z"/></svg>';
    return a;
}
const productPath = p => '/product/' + encodeURIComponent(p.id);
function wishButton(p) {
    const on = wishlist.includes(p.id);
    return h('button', {
        type: 'button', class: 'oud-wish' + (on ? ' oud-wish-on' : ''),
        'aria-label': (on ? 'إزالة من المفضلة: ' : 'أضف إلى المفضلة: ') + p.name,
        'aria-pressed': on ? 'true' : 'false',
        onclick: () => { toggleWish(p.id); render(); },
    }, on ? '♥' : '♡');
}
function productCard(p) {
    const soldOut = p.stock <= 0;
    const added = !!ui.added[p.id];
    const open = () => { selectedId = p.id; ui.pdpVariant = 0; ui.pdpPhoto = 0; ui.pdpQty = 1; };
    const manySizes = p.variants && p.variants.length > 1;
    return h('div', { class: 'oud-card' },
        wishButton(p),
        link(productPath(p), 'oud-card-imglink', open,
            h('span', { class: 'oud-card-imgwrap' },
                photo(p.photo, { alt: p.name, class: 'oud-card-img', loading: 'lazy' }),
                p.badge ? h('span', { class: 'oud-badge' }, p.badge) : null,
                p.oldPrice && p.oldPrice > p.price ? h('span', { class: 'oud-badge oud-badge-sale' }, 'خصم ' + Math.round((1 - p.price / p.oldPrice) * 100) + '%') : null,
                soldOut ? h('span', { class: 'oud-badge oud-badge-out' }, 'نفدت الكمية') : null)),
        h('div', { class: 'oud-card-body' },
            link(productPath(p), 'oud-card-name', open, p.name),
            h('p', { class: 'oud-card-unit' }, manySizes ? p.variants.map(v => v.unit).join(' · ') : p.unit),
            starsNode(p),
            priceNode(p.price, p.oldPrice),
            h('button', {
                type: 'button', class: 'oud-btn oud-btn-primary oud-btn-block', disabled: soldOut ? '' : null,
                onclick: () => {
                    addToCart(p.id, 1, 0);
                    ui.added[p.id] = true;
                    render();
                    setTimeout(() => { ui.added[p.id] = false; render(); }, 1500);
                },
                'aria-label': 'أضف إلى السلة: ' + p.name + ' ' + p.unit,
            }, soldOut ? 'غير متوفر' : added ? 'أُضيف إلى السلة ✓' : 'أضف إلى السلة')));
}
const TRUST_ICONS = {
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18"/><path d="M6.5 14.5h4"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10" width="15" height="9.5" rx="1.5"/><path d="M3.5 7h17v3h-17z"/><path d="M12 7v12.5"/><path d="M12 7c-2.5-3.5-6.5-3-5.5-.5C7.2 8.2 10 7.8 12 7zm0 0c2.5-3.5 6.5-3 5.5-.5C16.8 8.2 14 7.8 12 7z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 2.8v5.2c0 4.8-3 8.2-7 10-4-1.8-7-5.2-7-10V5.8z"/><path d="M9 11.8l2.2 2.2 4-4.2"/></svg>',
};
function svgIcon(key) {
    const s = h('span', { class: 'oud-trust-icon', 'aria-hidden': 'true' });
    s.innerHTML = TRUST_ICONS[key];
    return s;
}
function starsNode(p) {
    if (!p.rating) return null;
    const pct = Math.max(0, Math.min(100, (p.rating / 5) * 100));
    return h('p', { class: 'oud-stars', 'aria-label': 'تقييم ' + p.rating + ' من 5' },
        h('span', { class: 'oud-stars-ico', 'aria-hidden': 'true', style: '--fill:' + pct.toFixed(1) + '%' }, '★★★★★'),
        h('bdi', null, String(p.rating)),
        p.reviews ? h('span', { class: 'oud-stars-n' }, '(', h('bdi', null, String(p.reviews)), ' تقييم)') : null);
}
function trustStrip() {
    const items = [
        { icon: 'truck', title: 'شحن سريع', line: 'خلال 2 إلى 4 أيام لكل المدن' },
        { icon: 'card', title: 'دفع آمن', line: 'مدى و Apple Pay والبطاقات' },
        { icon: 'gift', title: 'إرجاع مجاني', line: 'خلال 14 يوماً بلا أسئلة' },
        { icon: 'shield', title: 'جودة موثقة', line: 'شهادة منشأ مع كل دفعة' },
    ];
    return h('div', { class: 'oud-trust' }, items.map((i) =>
        h('div', { class: 'oud-trust-item' },
            svgIcon(i.icon),
            h('span', { class: 'oud-trust-text' },
                h('span', { class: 'oud-trust-title' }, i.title),
                h('span', { class: 'oud-trust-line' }, i.line)))));
}

function railSection(title, items, moreLabel) {
    const track = h('div', { class: 'oud-rail' }, items.map(it => h('div', { class: 'oud-rail-item' }, it)));
    const step = dir => { const w = Math.max(track.clientWidth * 0.8, 260); track.scrollBy({ left: dir * w, behavior: 'smooth' }); };
    return h('section', { class: 'oud-section' },
        h('div', { class: 'oud-section-head' },
            h('h2', { class: 'oud-section-title' }, title),
            h('div', { class: 'oud-section-tools' },
                link('/shop', 'oud-link-more', null, moreLabel || 'عرض الكل'),
                h('div', { class: 'oud-rail-nav' },
                    h('button', { type: 'button', class: 'oud-rail-btn', 'aria-label': title + ': السابق', onclick: () => step(1) }, '›'),
                    h('button', { type: 'button', class: 'oud-rail-btn', 'aria-label': title + ': التالي', onclick: () => step(-1) }, '‹')))),
        h('div', { class: 'oud-rail-wrap' }, track));
}

/* ===== storefront pages ===== */
/* آراء العملاء: في النسخة التجريبية هذه نماذج للعرض، وتُستبدل بآراء حقيقية موثقة عند الإطلاق */
const REVIEWS = [
    { product: 'royal-bakhoor', name: 'أم فيصل', city: 'الرياض', rating: 5, text: 'بخّرت فيه قبل وصول الضيوف وسألوني عنه قبل القهوة. الدخان كثيف والريحة ثابتة في المجلس للمساء.' },
    { product: 'maamoul', name: 'عبدالرحمن', city: 'جدة', rating: 5, text: 'قطعة وحدة تكفي البيت كله، والعلبة تكفي شهر تقريباً. صار المعمول اليومي عندنا.' },
    { product: 'giftset', name: 'نوف', city: 'الدمام', rating: 5, text: 'أهديته لوالدتي في العيد، التغليف فخم والبطاقة مكتوبة بخط اليد زي ما طلبت.' },
    { product: 'moroki', name: 'سلطان', city: 'القصيم', rating: 4, text: 'درجة ممتازة والحلاوة واضحة. أتمنى يتوفر حجم أكبر بسعر أوفر للمناسبات.' },
    { product: 'discovery', name: 'ريم', city: 'الخبر', rating: 5, text: 'جربت الست عينات وعرفت ذوقي، وانخصمت قيمة الطقم من طلبي الكبير بعدها.' },
    { product: 'amber-blend', name: 'ماجد', city: 'المدينة المنورة', rating: 5, text: 'العنبر والزعفران مزيج دافئ ومريح، صار بخور بعد العصر عندي.' },
];
function reviewCard(r, withProduct) {
    const p = products.find(x => x.id === r.product);
    return h('figure', { class: 'oud-review' },
        h('p', { class: 'oud-review-stars', 'aria-label': 'تقييم ' + r.rating + ' من 5' }, '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating)),
        h('blockquote', { class: 'oud-review-text' }, r.text),
        h('figcaption', { class: 'oud-review-by' }, r.name + '، ' + r.city,
            withProduct && p ? h('span', { class: 'oud-review-prod' }, ' · ', link(productPath(p), null, null, p.name)) : null));
}
function reviewsSection(list, withProduct) {
    if (!list.length) return null;
    return h('section', { class: 'oud-section' },
        h('div', { class: 'oud-section-head' }, h('h2', { class: 'oud-section-title' }, 'قالوا عن أبو مالك')),
        h('div', { class: 'oud-reviews' }, list.map(r => reviewCard(r, withProduct))),
        CONFIG.demo ? h('p', { class: 'oud-hint' }, 'آراء نموذجية في النسخة التجريبية، تُستبدل بآراء العملاء الموثقة عند الإطلاق.') : null);
}

function homePage() {
    const visible = products.filter(p => !p.hidden);
    const featured = visible.slice().sort((a, b) => b.sold - a.sold).slice(0, 8);
    const fresh = visible.filter(p => p.badge && p.badge !== 'الأكثر مبيعاً');
    const gift = products.find(p => p.id === 'giftset');
    const why = [
        ['مصادر موثقة', 'كل دفعة عود تأتي بشهادة منشأ ودرجة، من الغابة إلى مبخرتك.'],
        ['نقعٌ على مهل', 'خلطاتنا تنقع في زيوتها أسابيع لا ساعات، حتى يشبع الدخان.'],
        ['جرّب قبل أن تقتني', 'طقم اكتشاف بست عينات تُخصم قيمته من طلبك الأول.'],
        ['تغليف يليق بالهدية', 'علبة مخملية وبطاقة بخط اليد مع كل طقم.'],
    ];
    const hero = h('img', {
        src: HERO, srcset: 'img/hero-900.webp 900w, img/hero-1600.webp 1536w', sizes: '(max-width: 1100px) 100vw, 1060px',
        alt: 'مبخرة نحاسية يتصاعد منها دخان البخور وأخشاب عود ومعمول على حجر داكن', class: 'oud-hero-img',
        fetchpriority: 'high', width: '1536', height: '1024',
    });
    return h('div', null,
        h('section', { class: 'oud-hero' }, hero,
            h('div', { class: 'oud-hero-overlay' },
                h('p', { class: 'oud-hero-kicker' }, 'دار أبو مالك للعود والبخور'),
                h('h1', { class: 'oud-hero-title' }, 'دخانٌ يُحسنُ الترحيب'),
                h('p', { class: 'oud-hero-sub' }, 'بخور معتّق ومعمول يُعجن على مهل، وأخشاب عود ودهن اختارها الزمن، يصل عبقها إلى مجلسك أينما كنت في السعودية.'),
                h('div', { class: 'oud-hero-cta' },
                    link('/shop', 'oud-btn oud-btn-gold', () => { shopCat = 'all'; shopAud = 'all'; }, 'تسوّق الآن', h('span', { class: 'oud-arrow', 'aria-hidden': 'true' }, '←')),
                    link('/shop', 'oud-btn oud-btn-ghost', () => { shopCat = 'sets'; shopAud = 'all'; }, 'أطقم الضيافة')))),
        trustStrip(),
        h('section', { class: 'oud-section' },
            h('div', { class: 'oud-section-head' }, h('h2', { class: 'oud-section-title' }, 'تجوّل في أرجاء الدار')),
            h('div', { class: 'oud-cats' }, CATEGORIES.map(c =>
                link('/shop', 'oud-cat', () => { shopCat = c.key; shopAud = 'all'; },
                    photo(c.photo, { alt: '', class: 'oud-cat-img', loading: 'lazy', sizes: '(max-width: 600px) 50vw, 180px' }),
                    h('span', { class: 'oud-cat-name' }, c.name),
                    h('span', { class: 'oud-cat-blurb' }, c.blurb))))),
        railSection('ما يعودون إليه', featured.map(productCard)),
        fresh.length > 0 ? railSection('جدّ في خزانتنا', fresh.map(productCard)) : null,
        gift && !gift.hidden ? h('section', { class: 'oud-section' },
            h('div', { class: 'oud-giftbanner' },
                photo(gift.photo, { alt: gift.name, class: 'oud-giftbanner-img', loading: 'lazy', sizes: '(max-width: 600px) 100vw, 530px' }),
                h('div', { class: 'oud-giftbanner-body' },
                    h('p', { class: 'oud-hero-kicker' }, 'حين تكون الهدية دخاناً'),
                    h('h2', { class: 'oud-section-title' }, gift.name),
                    h('p', { class: 'oud-giftbanner-line' }, gift.desc),
                    h('p', null, priceNode(gift.price, gift.oldPrice, true)),
                    link(productPath(gift), 'oud-btn oud-btn-gold', () => { selectedId = gift.id; }, 'اكتشف الطقم', h('span', { class: 'oud-arrow', 'aria-hidden': 'true' }, '←'))))) : null,
        reviewsSection(REVIEWS.slice(0, 3), true),
        h('section', { class: 'oud-section oud-guide-teaser' },
            h('div', null,
                h('p', { class: 'oud-hero-kicker' }, 'لمن يبدأ مع العود'),
                h('h2', { class: 'oud-section-title' }, 'مروكي أم كلمنتان أم هندي؟'),
                h('p', { class: 'oud-giftbanner-line' }, 'دليل قصير يشرح الفرق بين أنواع العود، وكيف تبخّر بالفحم أو المبخرة الكهربائية بدون ما يحترق البخور.')),
            link('/guide', 'oud-btn oud-btn-primary', null, 'اقرأ الدليل', h('span', { class: 'oud-arrow', 'aria-hidden': 'true' }, '←'))),
        h('section', { class: 'oud-section oud-whyus' },
            h('h2', { class: 'oud-section-title' }, 'لماذا أبو مالك؟'),
            h('div', { class: 'oud-whygrid' }, why.map((w, i) =>
                h('div', null, h('p', { class: 'oud-why-num' }, (i + 1) + '.'), h('p', { class: 'oud-why-t' }, w[0]), h('p', { class: 'oud-why-l' }, w[1]))))));
}

const SORTS = [
    { value: 'popular', label: 'الأكثر مبيعاً' },
    { value: 'low', label: 'السعر: من الأقل' },
    { value: 'high', label: 'السعر: من الأعلى' },
    { value: 'new', label: 'وصل حديثاً' },
];
function shopList() {
    let list = products.filter(p => !p.hidden);
    if (shopCat !== 'all') list = list.filter(p => p.category === shopCat);
    if (shopAud !== 'all') list = list.filter(p => (p.audience || 'all') === shopAud || p.audience === 'all');
    const q = ui.shopQuery.trim();
    if (q) list = list.filter(p => [p.name, p.desc, p.notes, catName(p.category)].some(t => (t || '').includes(q)));
    return list.slice().sort((a, b) => {
        if (ui.shopSort === 'low') return a.price - b.price;
        if (ui.shopSort === 'high') return b.price - a.price;
        if (ui.shopSort === 'new') return (b.badge === 'جديد' ? 1 : 0) - (a.badge === 'جديد' ? 1 : 0);
        return b.sold - a.sold;
    });
}
function shopResults() {
    const list = shopList();
    return h('div', { class: 'oud-shop-results' },
        h('p', { class: 'oud-page-sub', 'aria-live': 'polite' }, h('bdi', null, String(list.length)), ' منتجاً'),
        list.length === 0
            ? callout('لا نتائج', 'note', h('p', null, 'جرّب كلمة أخرى أو غيّر القسم.'))
            : h('div', { class: 'oud-grid' }, list.map(productCard)));
}
function shopPage() {
    const catOptions = [{ value: 'all', label: 'الكل' }, ...CATEGORIES.map(c => ({ value: c.key, label: c.name }))];
    const AUDS = [{ value: 'all', label: 'لكل المجالس' }, { value: 'daily', label: 'للمجلس اليومي' }, { value: 'occasion', label: 'للمناسبات' }, { value: 'gift', label: 'للإهداء' }];
    const active = (shopCat !== 'all' ? 1 : 0) + (shopAud !== 'all' ? 1 : 0) + (ui.shopSort !== 'popular' ? 1 : 0);
    // البحث يحدّث النتائج فقط بدون إعادة رسم الصفحة، عشان ما يضيع مكان المؤشر في الخانة
    const search = textField('ابحث عن منتج', ui.shopQuery, v => {
        ui.shopQuery = v;
        const old = document.querySelector('.oud-shop-results');
        if (old) { old.replaceWith(shopResults()); setupReveals(); }
    }, { type: 'search', placeholder: 'مثال: مروكي، معمول، مبخرة' });
    return h('section', { class: 'oud-section' },
        h('h1', { class: 'oud-page-title' }, 'المتجر'),
        h('div', { class: 'oud-shop-bar' },
            search,
            h('button', { type: 'button', class: 'oud-btn oud-btn-ghost oud-filter-toggle', 'aria-expanded': ui.filtersOpen ? 'true' : 'false',
                onclick: () => { ui.filtersOpen = !ui.filtersOpen; render(); } },
                'تصفية وترتيب', active ? h('span', { class: 'oud-cart-badge' }, h('bdi', null, String(active))) : null)),
        h('div', { class: 'oud-filters' + (ui.filtersOpen ? ' oud-filters-open' : '') },
            choiceRow('القسم', catOptions, shopCat, v => { shopCat = v; render(); }),
            choiceRow('يناسب', AUDS, shopAud, v => { shopAud = v; render(); }),
            choiceRow('الترتيب', SORTS, ui.shopSort, v => { ui.shopSort = v; render(); })),
        shopResults());
}

function productPage(id) {
    const product = products.find(p => p.id === (id || selectedId) && !p.hidden);
    if (!product) return h('section', { class: 'oud-section' },
        h('h1', { class: 'oud-page-title' }, 'المنتج غير موجود'),
        callout('ربما تغيّر اسم المنتج أو نفد', 'warning', h('p', null, 'تصفّح ', link('/shop', null, null, 'المتجر'), ' أو ', h('a', { href: waLink('أبحث عن منتج'), target: '_blank', rel: 'noopener' }, 'اسألنا على واتساب'), '.')));
    if (selectedId !== product.id) { selectedId = product.id; ui.pdpVariant = 0; ui.pdpPhoto = 0; ui.pdpQty = 1; }
    const qty = ui.pdpQty || 1;
    const vIdx = product.variants && product.variants[ui.pdpVariant] ? ui.pdpVariant : 0;
    const variant = variantOf(product, vIdx);
    const gallery = product.photos && product.photos.length ? product.photos : [product.photo];
    const shown = gallery[ui.pdpPhoto] || gallery[0];
    const related = products.filter(p => !p.hidden && p.category === product.category && p.id !== product.id).slice(0, 4);
    const fill = related.length < 4 ? products.filter(p => !p.hidden && p.id !== product.id && !related.includes(p)).sort((a, b) => b.sold - a.sold).slice(0, 4 - related.length) : [];
    const soldOut = product.stock <= 0;
    const added = !!ui.added[product.id];
    const prodReviews = REVIEWS.filter(r => r.product === product.id);
    const audLabel = { daily: 'المجلس اليومي', occasion: 'المناسبات', gift: 'الإهداء', all: 'كل المجالس' }[product.audience || 'all'];
    const add = () => {
        addToCart(product.id, qty, vIdx);
        ui.added[product.id] = true;
        render();
        setTimeout(() => { ui.added[product.id] = false; render(); }, 1800);
    };
    return h('div', null,
        h('section', { class: 'oud-section' },
            h('nav', { class: 'oud-crumbs', 'aria-label': 'مسار التصفح' }, link('/', null, null, 'الرئيسية'), ' / ', link('/shop', null, () => { shopCat = product.category; }, catName(product.category)), ' / ', h('span', { 'aria-current': 'page' }, product.name)),
            h('div', { class: 'oud-pdp' },
                h('div', { class: 'oud-pdp-media' },
                    h('div', { class: 'oud-pdp-imgwrap' },
                        photo(shown, { alt: product.name, class: 'oud-pdp-img', sizes: '(max-width: 600px) 100vw, 520px' }),
                        product.badge ? h('span', { class: 'oud-badge' }, product.badge) : null,
                        wishButton(product)),
                    gallery.length > 1 ? h('div', { class: 'oud-thumbs', role: 'group', 'aria-label': 'صور المنتج' }, gallery.map((g, i) =>
                        h('button', { type: 'button', class: 'oud-thumb' + (g === shown ? ' oud-thumb-on' : ''), 'aria-label': 'الصورة ' + (i + 1), 'aria-pressed': g === shown ? 'true' : 'false',
                            onclick: () => { ui.pdpPhoto = i; render(); } }, h('img', { src: PHOTOS[g], alt: '' })))) : null),
                h('div', { class: 'oud-pdp-body' },
                    h('h1', { class: 'oud-pdp-name' }, product.name),
                    h('p', { class: 'oud-card-unit' }, catName(product.category) + ' · ' + product.sold + '+ عملية شراء'),
                    starsNode(product),
                    h('p', { class: 'oud-pdp-price' }, priceNode(variant.price, variant.oldPrice, true)),
                    product.variants && product.variants.length > 1
                        ? choiceRow('الحجم', product.variants.map((v, i) => ({ value: i, label: v.unit })), vIdx, v => { ui.pdpVariant = v; render(); })
                        : h('p', { class: 'oud-pdp-meta' }, 'الحجم: ' + variant.unit),
                    h('p', { class: 'oud-pdp-desc' }, product.desc),
                    h('div', { class: 'oud-pdp-notes' },
                        h('p', { class: 'oud-pdp-notes-title' }, product.category === 'burners' ? 'المواصفات' : 'في الدخان'),
                        h('p', null, product.notes),
                        h('p', { class: 'oud-pdp-meta' }, 'يناسب: ' + audLabel)),
                    h('div', { class: 'oud-pdp-buy' },
                        h('div', { class: 'oud-qty', dir: 'ltr' },
                            h('button', { type: 'button', class: 'oud-qty-btn', 'aria-label': 'إنقاص الكمية', onclick: () => { ui.pdpQty = Math.max(qty - 1, 1); render(); } }, '−'),
                            h('span', { class: 'oud-qty-n', 'aria-live': 'polite' }, h('bdi', null, String(qty))),
                            h('button', { type: 'button', class: 'oud-qty-btn', 'aria-label': 'زيادة الكمية', onclick: () => { ui.pdpQty = Math.min(qty + 1, 20); render(); } }, '+')),
                        h('button', { type: 'button', class: 'oud-btn oud-btn-primary oud-pdp-add', disabled: soldOut ? '' : null, onclick: add },
                            soldOut ? 'نفدت الكمية' : added ? 'في سلتك ✓' : 'أضف إلى السلة')),
                    h('a', { class: 'oud-btn oud-btn-ghost oud-btn-block oud-wa-ask', href: waLink('السلام عليكم، عندي سؤال عن ' + product.name + ' (' + variant.unit + ')'), target: '_blank', rel: 'noopener' }, 'اسألنا عن المنتج على واتساب'),
                    h('p', { class: 'oud-pdp-meta' },
                        (product.stock > 0 && product.stock <= 15 ? 'بقي ' + product.stock + ' قطعة فقط · ' : '') + 'شحن خلال 2 إلى 4 أيام · ', link('/returns', null, null, 'إرجاع مجاني 14 يوماً')),
                    h('p', { class: 'oud-pdp-gift' }, 'تغليف هدايا وبطاقة إهداء مجانية مع هذا المنتج.')))),
        prodReviews.length ? reviewsSection(prodReviews, false) : null,
        related.length + fill.length > 0 ? h('section', { class: 'oud-section' },
            h('h2', { class: 'oud-section-title' }, 'قد يعجبك أيضاً'),
            h('div', { class: 'oud-grid' }, related.concat(fill).map(productCard))) : null,
        stickyBar(product, variant, added, soldOut, add));
}
function stickyBar(product, variant, added, soldOut, add) {
    const bar = h('div', { class: 'oud-stickybar', role: 'region', 'aria-label': 'إضافة سريعة للسلة' },
        h('div', { class: 'oud-stickybar-info' },
            h('img', { src: PHOTOS[product.photo], alt: '', class: 'oud-stickybar-img' }),
            h('div', null, h('p', { class: 'oud-stickybar-name' }, product.name + ' · ' + variant.unit), h('p', null, priceNode(variant.price, variant.oldPrice)))),
        h('button', { type: 'button', class: 'oud-btn oud-btn-gold', disabled: soldOut ? '' : null, onclick: add },
            soldOut ? 'نفدت الكمية' : added ? 'في سلتك ✓' : 'أضف إلى السلة'));
    setTimeout(() => {
        const buy = document.querySelector('.oud-pdp-buy');
        if (!buy || !('IntersectionObserver' in window)) return;
        new IntersectionObserver(es => es.forEach(e => bar.classList.toggle('oud-stickybar-in', !e.isIntersecting && e.boundingClientRect.top < 0)), { threshold: 0 }).observe(buy);
    }, 0);
    return bar;
}

const PHONE_RE = /^(?:\+?966|0)?5\d{8}$/;
const normPhone = v => v.replace(/[\s-]/g, '').replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
function validateCheckout() {
    const e = {};
    if (ui.cartName.trim().length < 2) e.name = 'اكتب اسمك الكامل';
    if (!PHONE_RE.test(normPhone(ui.cartPhone))) e.phone = 'رقم جوال سعودي يبدأ بـ 05 ومكوّن من 10 أرقام';
    if (ui.cartCity.trim().length < 2) e.city = 'اكتب المدينة';
    if (ui.cartAddress.trim().length < 6) e.address = 'اكتب الحي واسم الشارع، أو العنوان الوطني المختصر';
    return e;
}
function setLineQty(item, qty) {
    setCart(qty <= 0 ? cart.filter(i => !sameLine(i, item.id, item.v)) : cart.map(i => sameLine(i, item.id, item.v) ? { ...i, qty: Math.min(qty, 20) } : i));
    render();
}
function cartPage() {
    const lines = cart.map(i => ({ item: i, product: products.find(p => p.id === i.id) })).filter(l => l.product);
    const subtotal = cartTotal();
    const shipping = lines.length === 0 || subtotal >= settings.freeAbove ? 0 : settings.shippingFee;
    const total = subtotal + shipping;
    const errs = ui.cartErrors || {};

    if (ui.placed) {
        const order = orders.find(o => o.id === ui.placed);
        return h('section', { class: 'oud-section oud-success' },
            h('p', { class: 'oud-success-icon', 'aria-hidden': 'true' }, '✓'),
            h('h1', { class: 'oud-page-title' }, CONFIG.demo ? 'تم استلام طلبك التجريبي' : 'تم استلام طلبك'),
            h('p', { class: 'oud-page-sub' }, 'رقم الطلب ', h('bdi', null, ui.placed), '. سنرسل لك تأكيد الطلب ورقم التتبع على واتساب.',
                CONFIG.demo ? ' (طلب محاكاة: لم يُخصم أي مبلغ ولن يُشحن أي منتج.)' : ''),
            order ? h('div', { class: 'oud-success-box' },
                h('p', null, 'المحتوى: ' + order.items),
                h('p', null, 'الإجمالي: ', priceNode(order.total)),
                h('p', null, 'طريقة الدفع: ' + order.method),
                h('p', null, 'التوصيل إلى: ' + order.city)) : null,
            h('div', { class: 'oud-hero-cta oud-center' },
                link('/shop', 'oud-btn oud-btn-primary', () => { ui.placed = null; }, 'مواصلة التسوق'),
                h('a', { class: 'oud-btn oud-btn-ghost', href: waLink('السلام عليكم، بخصوص طلبي رقم ' + ui.placed), target: '_blank', rel: 'noopener' }, 'تواصل معنا بخصوص الطلب')));
    }

    if (lines.length === 0) {
        return h('section', { class: 'oud-section' },
            h('h1', { class: 'oud-page-title' }, 'سلة التسوق'),
            callout('سلتك فارغة', 'note', h('p', null, 'أضف شيئاً من ', link('/shop', null, null, 'المتجر'), '، أو ابدأ بـ', link('/product/discovery', null, null, 'طقم اكتشاف البخور'), ' لو محتار.')));
    }

    const placeOrder = () => {
        ui.cartErrors = validateCheckout();
        if (Object.keys(ui.cartErrors).length) {
            render();
            const first = document.querySelector('.kf-input-error');
            if (first) first.focus();
            return;
        }
        const id = 'DO-' + (1042 + orders.length);
        const items = lines.map(l => l.product.name + ' (' + variantOf(l.product, l.item.v).unit + ') × ' + l.item.qty).join('، ');
        setOrders([{ id, customer: ui.cartName.trim(), phone: normPhone(ui.cartPhone), city: ui.cartCity.trim(), address: ui.cartAddress.trim(), items, total, method: methodLabel(ui.cartMethod), status: 'جديد', date: todayAr() }, ...orders]);
        setCart([]);
        ui.placed = id;
        render();
        window.scrollTo(0, 0);
    };
    const field = (label, key, errKey, opts) => textField(label, ui[key], v => { ui[key] = v; if (errs[errKey]) { delete errs[errKey]; } }, Object.assign({ error: errs[errKey] }, opts));

    return h('section', { class: 'oud-section' },
        h('h1', { class: 'oud-page-title' }, 'سلة التسوق'),
        h('div', { class: 'oud-cart' },
            h('div', { class: 'oud-cart-lines' }, lines.map(({ item, product }) => {
                const v = variantOf(product, item.v);
                return h('div', { class: 'oud-cart-line' },
                    h('img', { src: PHOTOS[product.photo], alt: '', class: 'oud-cart-img' }),
                    h('div', { class: 'oud-cart-info' },
                        link(productPath(product), 'oud-cart-name', null, product.name),
                        h('p', { class: 'oud-card-unit' }, v.unit),
                        priceNode(v.price * item.qty)),
                    h('div', { class: 'oud-cart-actions' },
                        h('div', { class: 'oud-qty', dir: 'ltr' },
                            h('button', { type: 'button', class: 'oud-qty-btn', 'aria-label': 'إنقاص الكمية: ' + product.name, onclick: () => setLineQty(item, item.qty - 1) }, '−'),
                            h('span', { class: 'oud-qty-n' }, h('bdi', null, String(item.qty))),
                            h('button', { type: 'button', class: 'oud-qty-btn', 'aria-label': 'زيادة الكمية: ' + product.name, onclick: () => setLineQty(item, item.qty + 1) }, '+')),
                        h('button', { type: 'button', class: 'oud-remove', onclick: () => setLineQty(item, 0) }, 'حذف')));
            }),
                subtotal < settings.freeAbove ? h('p', { class: 'oud-hint oud-freeship' }, 'أضف ', h('bdi', null, String(settings.freeAbove - subtotal)), ' ر.س وتحصل على شحن مجاني.') : h('p', { class: 'oud-hint oud-freeship oud-free' }, 'طلبك مؤهل للشحن المجاني.')),
            h('div', { class: 'oud-checkout' },
                h('h2', { class: 'oud-section-title' }, 'إتمام الطلب'),
                h('div', { class: 'oud-summary' },
                    h('p', null, h('span', null, 'المجموع الفرعي'), priceNode(subtotal)),
                    h('p', null, h('span', null, 'الشحن'), shipping === 0 ? h('span', { class: 'oud-free' }, 'مجاني') : priceNode(shipping)),
                    h('p', { class: 'oud-summary-total' }, h('span', null, 'الإجمالي شامل الضريبة'), priceNode(total, null, true))),
                field('الاسم الكامل', 'cartName', 'name', { autocomplete: 'name' }),
                field('رقم الجوال', 'cartPhone', 'phone', { type: 'tel', inputmode: 'tel', autocomplete: 'tel', placeholder: '05xxxxxxxx', dir: 'ltr' }),
                field('المدينة', 'cartCity', 'city', { autocomplete: 'address-level2' }),
                field('الحي والشارع أو العنوان الوطني', 'cartAddress', 'address', { autocomplete: 'street-address', multiline: true }),
                choiceRow('طريقة الدفع', PAYMENT_METHODS, ui.cartMethod, v => { ui.cartMethod = v; render(); }),
                ui.cartMethod === 'tamara' ? h('p', { class: 'oud-hint' }, '4 دفعات، كل دفعة ', h('bdi', null, (total / 4).toFixed(2)), ' ر.س بدون فوائد.') : null,
                ui.cartMethod === 'cod' ? h('p', { class: 'oud-hint' }, 'تدفع نقداً أو بالشبكة لمندوب التوصيل عند الاستلام.') : null,
                h('button', { type: 'button', class: 'oud-btn oud-btn-gold oud-btn-block', onclick: placeOrder }, CONFIG.demo ? 'تأكيد الطلب (تجريبي)' : 'تأكيد الطلب', h('span', { class: 'oud-arrow', 'aria-hidden': 'true' }, '←')),
                h('p', { class: 'oud-hint' }, CONFIG.demo ? 'دفع محاكاة: لا تُطلب بطاقة ولا يُخصم أي مبلغ. ' : '', 'بتأكيد الطلب أنت توافق على ', link('/terms', null, null, 'الشروط والأحكام'), ' و', link('/returns', null, null, 'سياسة الاسترجاع'), '.'))));
}

/* ===== admin ===== */
const ADMIN_TABS = [
    { value: 'dash', label: 'نظرة عامة' },
    { value: 'products', label: 'المنتجات' },
    { value: 'orders', label: 'الطلبات' },
    { value: 'settings', label: 'الإعدادات' },
    { value: 'payments', label: 'دليل بوابات الدفع' },
];
function adminPage() {
    if (!adminOk) {
        const tryLogin = () => { if (ui.pin === CONFIG.adminPin) { adminOk = true; ui.pinError = false; } else ui.pinError = true; render(); };
        const pinField = textField('رمز الدخول', ui.pin, v => { ui.pin = v; }, { type: 'password', autocomplete: 'current-password', error: ui.pinError ? 'الرمز غير صحيح' : null, dir: 'ltr' });
        pinField.querySelector('input').addEventListener('keydown', e => { if (e.key === 'Enter') tryLogin(); });
        return h('section', { class: 'oud-section oud-login' },
            h('h1', { class: 'oud-page-title' }, 'لوحة التحكم'),
            h('p', { class: 'oud-page-sub' }, 'منطقة صاحب المتجر: نشر المنتجات ومتابعة الطلبات والإعدادات.'),
            h('div', { class: 'oud-login-box' }, pinField,
                h('button', { type: 'button', class: 'oud-btn oud-btn-primary oud-btn-block', onclick: tryLogin }, 'دخول')));
    }
    const tabs = { dash: adminDash, products: adminProducts, orders: adminOrders, settings: adminSettings, payments: paymentsPage };
    return h('section', { class: 'oud-section' },
        h('div', { class: 'oud-admin-head' },
            h('div', null,
                h('h1', { class: 'oud-page-title' }, 'لوحة التحكم'),
                h('p', { class: 'oud-page-sub' }, 'كل ما تضيفه أو تعدّله هنا يظهر فوراً في واجهة المتجر على هذا الجهاز. بيانات تجريبية محفوظة على جهازك فقط.')),
            h('button', { type: 'button', class: 'oud-btn oud-btn-ghost', onclick: () => { adminOk = false; ui.pin = ''; render(); } }, 'خروج')),
        choiceRow('القسم', ADMIN_TABS, ui.adminTab, v => { ui.adminTab = v; render(); }),
        (tabs[ui.adminTab] || adminDash)());
}
function statusChip(status) {
    return h('span', { class: 'oud-status oud-status-' + status.replace(/ /g, '-') }, status);
}
function ordersTable(limit) {
    const list = limit ? orders.slice(0, limit) : orders;
    if (list.length === 0) return callout('لا طلبات بعد', 'note', h('p', null, 'اطلب من واجهة المتجر وسيظهر الطلب هنا فوراً.'));
    return h('div', { class: 'oud-table-wrap' },
        h('table', { class: 'oud-table' },
            h('thead', null, h('tr', null, ['الطلب', 'العميل', 'المحتوى', 'الإجمالي', 'الدفع', 'الحالة'].map(t => h('th', null, t)))),
            h('tbody', null, list.map(o => h('tr', null,
                h('td', null, h('bdi', null, o.id), h('br'), h('span', { class: 'oud-muted' }, o.date)),
                h('td', null, o.customer, h('br'), h('span', { class: 'oud-muted' }, o.city + (o.address ? '، ' + o.address : '')), o.phone ? h('br') : null, o.phone ? h('a', { class: 'oud-muted', href: 'https://wa.me/' + o.phone.replace(/^0/, '966').replace(/^\+/, ''), target: '_blank', rel: 'noopener' }, h('bdi', null, o.phone)) : null),
                h('td', { class: 'oud-table-items' }, o.items),
                h('td', null, priceNode(o.total)),
                h('td', null, o.method),
                h('td', null,
                    statusChip(o.status),
                    h('span', { class: 'oud-status-next' }, ORDER_STATUSES.filter(s => s !== o.status && s !== 'ملغي').map(s =>
                        h('button', { type: 'button', class: 'oud-mini-btn', onclick: () => { setOrders(orders.map(x => x.id === o.id ? { ...x, status: s } : x)); render(); } }, s)))))))));
}
function adminDash() {
    const active = orders.filter(o => o.status !== 'ملغي');
    const revenue = active.reduce((s, o) => s + o.total, 0);
    const newOrders = orders.filter(o => o.status === 'جديد').length;
    const lowStock = products.filter(p => !p.hidden && p.stock > 0 && p.stock <= 15);
    const outStock = products.filter(p => !p.hidden && p.stock <= 0);
    const stats = [
        { label: 'مبيعات آخر 7 أيام', value: priceNode(revenue, null, true) },
        { label: 'الطلبات', value: h('bdi', null, String(active.length)) },
        { label: 'طلبات جديدة بانتظارك', value: h('bdi', null, String(newOrders)) },
        { label: 'منتجات منشورة', value: h('bdi', null, String(products.filter(p => !p.hidden).length)) },
    ];
    return h('div', null,
        h('div', { class: 'oud-stats' }, stats.map(s =>
            h('div', { class: 'oud-stat' }, h('p', { class: 'oud-stat-v' }, s.value), h('p', { class: 'oud-stat-l' }, s.label)))),
        lowStock.length + outStock.length > 0 ? callout('تنبيه المخزون', 'warning',
            outStock.map(p => h('p', null, 'نفد: ' + p.name)),
            lowStock.map(p => h('p', null, 'مخزون منخفض: ' + p.name + '، بقي ', h('bdi', null, String(p.stock))))) : null,
        h('h2', { class: 'oud-section-title' }, 'أحدث الطلبات'),
        ordersTable(4));
}
function adminOrders() {
    return h('div', null,
        h('h2', { class: 'oud-section-title' }, 'كل الطلبات'),
        h('p', { class: 'oud-hint' }, 'غيّر حالة أي طلب من الأزرار داخل صفه. الطلبات هنا تجريبية، وأي طلب تؤكده من واجهة المتجر ينضاف إلى رأس القائمة.'),
        ordersTable());
}
const EMPTY_FORM = { name: '', category: 'bakhoor', price: '', unit: '', desc: '', notes: '', badge: '', stock: '10', photo: 'p-bakhoor' };
function adminProducts() {
    const f = ui.addForm;
    const update = (id, patch) => setProducts(products.map(p => p.id === id ? { ...p, ...patch } : p));
    const saveNew = () => {
        if (!f.name.trim() || !f.price.trim()) return;
        const id = 'custom-' + Date.now().toString(36);
        const p = {
            id, name: f.name.trim(), category: f.category,
            price: Math.max(0, Number(f.price) || 0), unit: f.unit.trim() || 'قطعة',
            desc: f.desc.trim() || 'وصف المنتج.', notes: f.notes.trim() || '-',
            photo: f.photo, badge: f.badge.trim() || undefined,
            stock: Math.max(0, Number(f.stock) || 0), sold: 0,
        };
        setProducts([p, ...products]);
        ui.addForm = { ...EMPTY_FORM };
        ui.addShow = false;
        render();
    };
    return h('div', null,
        h('div', { class: 'oud-admin-row' },
            h('h2', { class: 'oud-section-title' }, 'المنتجات (', h('bdi', null, String(products.length)), ')'),
            h('button', { type: 'button', class: 'oud-btn oud-btn-gold', onclick: () => { ui.addShow = !ui.addShow; render(); } }, ui.addShow ? 'إغلاق النموذج' : 'أضف منتجاً جديداً')),
        ui.addShow ? h('div', { class: 'oud-form' },
            h('p', { class: 'oud-form-title' }, 'منتج جديد، يُنشر فور الحفظ'),
            textField('اسم المنتج', f.name, v => { f.name = v; }),
            h('div', { class: 'oud-form-2col' },
                textField('السعر (ر.س)', f.price, v => { f.price = v; }),
                textField('الوحدة (مثل: 100 مل)', f.unit, v => { f.unit = v; })),
            h('div', { class: 'oud-form-2col' },
                textField('المخزون', f.stock, v => { f.stock = v; }),
                textField('شارة (اختياري: جديد، الأكثر مبيعاً)', f.badge, v => { f.badge = v; })),
            choiceRow('القسم', CATEGORIES.map(c => ({ value: c.key, label: c.name })), f.category, v => { f.category = v; render(); }),
            textField('الوصف', f.desc, v => { f.desc = v; }),
            textField('الوصف العطري', f.notes, v => { f.notes = v; }),
            h('div', { class: 'oud-photo-pick' },
                h('p', { class: 'oud-form-title' }, 'الصورة'),
                h('p', { class: 'oud-hint' }, 'في النسخة التجريبية تختار من صور المتجر الجاهزة؛ في النسخة الحقيقية يرفع البائع صوره الخاصة.'),
                h('div', { class: 'oud-photo-grid' }, PHOTO_OPTIONS.map(o =>
                    h('button', { type: 'button', class: 'oud-photo-opt' + (f.photo === o.value ? ' oud-photo-opt-on' : ''), onclick: () => { f.photo = o.value; render(); } },
                        h('img', { src: PHOTOS[o.value], alt: o.label }),
                        h('span', null, o.label))))),
            h('button', { type: 'button', class: 'oud-btn oud-btn-primary oud-btn-block', disabled: (!f.name.trim() || !f.price.trim()) ? '' : null, onclick: saveNew }, 'انشر المنتج في المتجر')) : null,
        h('div', { class: 'oud-table-wrap' },
            h('table', { class: 'oud-table' },
                h('thead', null, h('tr', null, ['المنتج', 'القسم', 'السعر', 'المخزون', 'الحالة', 'إجراءات'].map(t => h('th', null, t)))),
                h('tbody', null, products.map(p => {
                    const kids = [h('tr', { class: p.hidden ? 'oud-row-hidden' : null },
                        h('td', null,
                            h('span', { class: 'oud-table-prod' },
                                h('img', { src: PHOTOS[p.photo], alt: '', class: 'oud-table-thumb' }),
                                link(productPath(p), null, null, p.name)),
                            h('span', { class: 'oud-muted' }, p.unit)),
                        h('td', null, catName(p.category)),
                        h('td', null, priceNode(p.price)),
                        h('td', null, h('bdi', null, String(p.stock))),
                        h('td', null, p.hidden ? h('span', { class: 'oud-status oud-status-hidden' }, 'مخفي') : p.stock <= 0 ? h('span', { class: 'oud-status oud-status-out' }, 'نفد') : h('span', { class: 'oud-status oud-status-live' }, 'منشور')),
                        h('td', { class: 'oud-actions' },
                            h('button', { type: 'button', class: 'oud-mini-btn', onclick: () => {
                                if (ui.editId === p.id) { ui.editId = null; ui.editForm = null; }
                                else { ui.editId = p.id; ui.editForm = { name: p.name, price: String(p.price), stock: String(p.stock), badge: p.badge || '', desc: p.desc }; }
                                render();
                            } }, 'تعديل'),
                            h('button', { type: 'button', class: 'oud-mini-btn', onclick: () => { update(p.id, { hidden: !p.hidden }); render(); } }, p.hidden ? 'إظهار' : 'إخفاء'),
                            h('button', { type: 'button', class: 'oud-mini-btn oud-mini-danger', onclick: () => { setProducts(products.filter(x => x.id !== p.id)); render(); } }, 'حذف')))];
                    if (ui.editId === p.id && ui.editForm) {
                        const ef = ui.editForm;
                        kids.push(h('tr', { class: 'oud-editrow' }, h('td', { colspan: '6' },
                            h('div', { class: 'oud-form oud-form-inline' },
                                textField('الاسم', ef.name, v => { ef.name = v; }),
                                h('div', { class: 'oud-form-2col' },
                                    textField('السعر (ر.س)', ef.price, v => { ef.price = v; }),
                                    textField('المخزون', ef.stock, v => { ef.stock = v; })),
                                textField('الشارة', ef.badge, v => { ef.badge = v; }),
                                textField('الوصف', ef.desc, v => { ef.desc = v; }),
                                h('div', { class: 'oud-admin-row' },
                                    h('button', { type: 'button', class: 'oud-btn oud-btn-primary', onclick: () => {
                                        update(p.id, {
                                            name: ef.name.trim() || p.name,
                                            price: Math.max(0, Number(ef.price) || p.price),
                                            stock: Math.max(0, Number(ef.stock) || 0),
                                            badge: ef.badge.trim() || undefined,
                                            desc: ef.desc.trim() || p.desc,
                                        });
                                        ui.editId = null; ui.editForm = null; render();
                                    } }, 'حفظ التعديلات'),
                                    h('button', { type: 'button', class: 'oud-btn oud-btn-ghost', onclick: () => { ui.editId = null; ui.editForm = null; render(); } }, 'إلغاء'))))));
                    }
                    return kids;
                })))));
}
function adminSettings() {
    if (!ui.settingsForm) ui.settingsForm = { storeName: settings.storeName, announcement: settings.announcement, shippingFee: String(settings.shippingFee), freeAbove: String(settings.freeAbove) };
    const sf = ui.settingsForm;
    return h('div', null,
        h('h2', { class: 'oud-section-title' }, 'إعدادات المتجر'),
        h('div', { class: 'oud-form' },
            textField('اسم المتجر', sf.storeName, v => { sf.storeName = v; }),
            textField('شريط الإعلان أعلى المتجر', sf.announcement, v => { sf.announcement = v; }),
            h('div', { class: 'oud-form-2col' },
                textField('رسوم الشحن (ر.س)', sf.shippingFee, v => { sf.shippingFee = v; }),
                textField('شحن مجاني فوق (ر.س)', sf.freeAbove, v => { sf.freeAbove = v; })),
            h('button', { type: 'button', class: 'oud-btn oud-btn-primary oud-btn-block', onclick: () => {
                setSettings({ storeName: sf.storeName.trim() || settings.storeName, announcement: sf.announcement.trim(), shippingFee: Number(sf.shippingFee) || 0, freeAbove: Number(sf.freeAbove) || 0 });
                ui.settingsSaved = true; render();
                setTimeout(() => { ui.settingsSaved = false; ui.settingsForm = null; render(); }, 1800);
            } }, ui.settingsSaved ? 'حُفظت الإعدادات ✓' : 'حفظ الإعدادات'),
            h('p', { class: 'oud-hint' }, 'اسم المتجر وشريط الإعلان يتغيران فوراً في واجهة المتجر على هذا الجهاز.')),
        callout('حدود النسخة التجريبية', 'note',
            h('p', null, 'البيانات محفوظة على هذا الجهاز فقط لتسهيل العرض الشخصي. في النسخة الحقيقية تُحفظ على خادم آمن، ويدخل كل بائع بحسابه الخاص، وتُربط بوابة الدفع والشحن الفعلي.')));
}

/* ===== payments explainer ===== */
function pTable(caption, heads, rows) {
    return h('div', null,
        h('div', { class: 'kf-ptable-wrap' },
            h('table', { class: 'kf-ptable' },
                h('thead', null, h('tr', null, heads.map(t => h('th', null, t)))),
                h('tbody', null, rows.map(r => h('tr', null, r.map(c => h('td', null, c))))))),
        h('p', { class: 'kf-caption' }, caption));
}
function group(label, heading, ...kids) {
    return h('section', { class: 'kf-group' },
        h('p', { class: 'kf-group-label' }, label),
        h('h2', { class: 'kf-group-heading' }, heading), ...kids);
}
function numList(items) { return h('ol', { class: 'kf-numlist' }, items.map(i => h('li', null, i))); }
function para(...kids) { return h('p', { class: 'kf-para' }, ...kids); }
function extLink(href, label) { return h('a', { href, class: 'kf-link', target: '_blank', rel: 'noopener' }, label); }

function paymentsPage() {
    return h('div', null,
        h('div', { class: 'kf-header' },
            h('h1', { class: 'kf-header-title' }, 'آلية الدفع والتحصيل في السعودية'),
            h('p', null, h('span', { class: 'kf-fact' }, 'بسجل تجاري ساري')),
            h('p', { class: 'kf-header-intro' }, 'كيف يتحرك المال من بطاقة العميل إلى حسابك البنكي، وماذا يكلف كل خيار، وماذا تحتاج لتفعيله. الأرقام هي الأسعار المنشورة لدى البوابات كما في نوفمبر 2026، وقد تتغير، فخذ عرض سعر مكتوباً قبل التوقيع.')),

        group('الفكرة ببساطة', 'كيف يصلك المال',
            numList([
                'العميل يدفع في متجرك بمدى أو Apple Pay أو بطاقة ائتمانية عبر صفحة دفع آمنة من بوابة الدفع.',
                'البوابة ترسل الطلب عبر شبكة مدى أو فيزا أو ماستركارد إلى بنك العميل، الذي يوافق أو يرفض خلال ثوانٍ.',
                'المبلغ المقبول يتجمع لدى البوابة، ثم يُحوَّل إلى حسابك البنكي السعودي بعد خصم رسومها: عادة خلال يوم إلى 3 أيام عمل، وميسّر مثلاً تسوّي مرتين أسبوعياً (الاثنين والخميس).',
                'الدفع عند الاستلام لا يمر بالبوابة: المندوب يحصّل المبلغ وشركة الشحن تحوّله لك في أيام محددة بعد خصم رسوم التحصيل.',
            ]),
            para('أنت لا تحتاج ترخيصاً من البنك المركزي: الترخيص على البوابة. أنت تحتاج فقط سجلاً تجارياً ساري المفعول، وهو موجود، وحساباً بنكياً تجارياً سعودياً بنفس اسم السجل.')),

        group('ماذا تدفع', 'وسائل الدفع ورسومها المنشورة',
            pTable('الرسوم المنشورة لدى البوابات السعودية، نوفمبر 2026. تُضاف ضريبة القيمة المضافة 15% على رسوم البوابة نفسها.',
                ['الدور', 'لماذا تهمك', 'الرسوم المنشورة'],
                [
                    ['مدى', 'الأوسع انتشاراً والأرخص؛ أغلب الحسابات البنكية السعودية عليها بطاقة مدى. 85% من المدفوعات في التجزئة إلكترونية (2025) ومبيعات التجارة الإلكترونية عبر مدى نحو 325 مليار ر.س', '1% لدى الجهات التي تنشر أسعارها، وبعضها يضيف 1 ر.س لكل عملية'],
                    ['فيزا / ماستركارد', 'البطاقات الائتمانية المحلية والدولية. ضرورية للعملاء الدوليين وبطاقات الأعمال', '2.25% إلى 3% + 1 ر.س للمحلية، وأعلى للدولية'],
                    ['Apple Pay', 'محفظة تدفع من بطاقة مدى أو الائتمانية المضافة فيها. الوسيلة المفضلة لـ36% من المتسوقين السعوديين في مسح 2025', 'تتبع رسوم البطاقة خلفها؛ لا سعر منفصل منشور'],
                    ['STC Pay', 'محفظة جوال من stc، حصة ملموسة من المدفوعات الرقمية', '0.90% في جدول Telr المنشور، وغير منشور لدى غيرها'],
                    ['تمارا / تابي (قسّط)', 'العميل يقسّط، وأنت تستلم كامل المبلغ من الشركة. ترفع متوسط سلة الشراء للمنتجات الغالية مثل أطقم العود', 'عمولة بالاتفاق، قدّرتها تقارير صحفية بين 2% و9% تقريباً؛ سقف التمويل 10,000 ر.س'],
                    ['الدفع عند الاستلام', 'العميل يدفع للمندوب. تراجع استخدامه 64% منذ 2020، لكنه ما زال مطلوباً لبعض العملاء', 'رسوم تحصيل لشركة الشحن: 4 إلى 8 ر.س + نحو 1% من قيمة الطلب'],
                ]),
            callout('مثال حسابي على طلب 200 ر.س', 'note',
                h('p', null, 'ببطاقة مدى برسم 1% + 1 ر.س تصلك 197 ر.س. وبطاقة ائتمانية محلية برسم 2.25% + 1 ر.س تصلك 194.50 ر.س. وعلى الرسم نفسه تُضاف ضريبة قيمة مضافة 15%.'))),

        group('من تختار', 'أبرز البوابات المرخصة',
            pTable('Stripe غير متاح للسجلات السعودية حتى سبتمبر 2026؛ الخيارات العملية محلية. أغلب البوابات لا تنشر أسعارها وتسعّر عند الطلب.',
                ['نبذة', 'الوسائل', 'الأسعار والتسوية'],
                [
                    ['ميسّر Moyasar', 'مدى، Visa، Mastercard، Amex، Apple Pay، Samsung Pay، STC Pay. سعودية بالكامل وشائعة للمتاجر الصغيرة', 'تسعير عند الطلب. التفعيل 2 إلى 5 أيام عمل. التسوية الاثنين والخميس'],
                    ['تاب Tap', 'مدى، البطاقات، Apple Pay، STC Pay، تابي، تمارا. خليجية مرخصة من البنك المركزي السعودي', 'مدى 1% بحد أقصى 200 ر.س (إعلان 2023)؛ الباقي عند الطلب'],
                    ['هايبر باي HyperPay', 'مدى، البطاقات، Apple Pay، STC Pay. قوية للمتاجر الكبيرة والتكاملات المخصصة', 'عند الطلب. التفعيل 5 إلى 10 أيام عمل عادة'],
                    ['بي تابز PayTabs', 'مدى، البطاقات، Apple Pay، STC Pay، Samsung Pay. تطبيق Paymes مناسب للبدايات الصغيرة', 'Paymes: 49 ر.س شهرياً، مدى 1%، البطاقات 2.25% + 1 ر.س (سعر تجريبي)'],
                    ['Telr', 'البطاقات، مدى، STC Pay، Apple Pay، تابي. خطط شهرية بحجم المبيعات', '99 إلى 259 ر.س شهرياً + مدى 1% وبطاقات 2.60% إلى 3% + 1 ر.س'],
                ]),
            callout('قبل التوقيع', 'warning',
                h('p', null, 'اطلب عرض سعر مكتوباً يغطي: رسوم التأسيس، الرسوم الشهرية، سعر مدى، سعر البطاقات المحلية والدولية، رسوم الاسترجاع والمنازعات، وعدد أيام التحويل لحسابك، وهل الأسعار شاملة ضريبة 15%.'))),

        group('التفعيل', 'ماذا تحتاج لتفعيل الدفع',
            numList([
                'سجل تجاري ساري المفعول، وهو متوفر لديك. وتجارة العود والبخور تقع ضمن الأنشطة التجارية العامة؛ تأكد أن نشاط البيع الإلكتروني مضاف في بيانات السجل عند وزارة التجارة.',
                'حساب بنكي تجاري سعودي بنفس اسم السجل تماماً، مع شهادة آيبان. اختلاف الاسم بين الآيبان والسجل هو أكثر سبب يؤخر التفعيل.',
                'هوية المالك أو المفوض بالتوقيع.',
                'موقع متجر يعرض المنتجات والأسعار وسياسات الاسترجاع والخصوصية والشحن بشكل ظاهر، وهذا ما تمهّد له هذه النسخة.',
                'تقدّم للبوابة بالمستندات، وتفعّل الوسائل: مدى وApple Pay أولاً، ثم البطاقات، ثم التقسيط عند الحاجة.',
                'جرّب عملية شراء حقيقية كاملة بمدى وأخرى بـApple Pay قبل إعلان المتجر.',
            ])),

        group('التزامات بعد البيع', 'الضريبة والفوترة',
            para('إن كنت مسجلاً في ضريبة القيمة المضافة فالضريبة 15% تُحسب على كامل المبلغ الذي يدفعه العميل، لا على صافي ما تحوّله البوابة. ورسوم البوابة نفسها عليها ضريبة 15% تصدر لك بها البوابة فاتورة ضريبية.'),
            para('الفوترة الإلكترونية (فاتورة) إلزامية: إيصال الدفع من البوابة ليس فاتورة ضريبية. الفواتير المبسطة للمستهلكين تُرفع لهيئة الزاتكا خلال 24 ساعة ضمن المرحلة الثانية، التي تتوسع تدريجياً وتشمل المنشآت فوق 187,500 ر.س إيراداً بحلول فبراير 2027.'),
            para('الاسترجاع: يظهر للعميل خلال 24 ساعة إلى 3 أيام عمل لمدى، و7 إلى 14 يوم عمل للبطاقات الائتمانية (وفق ميسّر). أصدر إشعاراً دائنًا من نظام الفوترة مع كل استرجاع.')),

        group('المصادر', '',
            para(extLink('https://uqail.com/en/blog/payment-gateways-saudi-arabia', 'مقارنة بوابات الدفع السعودية والرسوم المنشورة (نوفمبر 2026)')),
            para(extLink('https://www.staksai.com/blog/payment-gateways-saudi-arabia-small-business', 'دليل البوابات للأعمال الصغيرة: الرسوم والتسوية والمحاسبة (سبتمبر 2026)')),
            para(extLink('https://www.hyperpay.com/blog/best-payment-gateway-in-saudi-arabia/', 'هايبر باي: كيف تختار بوابة الدفع والترخيص من البنك المركزي')),
            h('p', { class: 'kf-caption' }, 'هذه معلومات عامة من مصادر منشورة وليست استشارة ضريبية أو قانونية. الأسعار تتغير، والعقد المكتوب هو المرجع.')),

        group('جاهز للتجربة؟', '',
            para('جرّب الطلب بمدى أو تمارا أو الدفع عند الاستلام من ', link('/cart', 'kf-link', null, 'السلة'), '، وشاهد الطلب يظهر فوراً في ', link('/admin', 'kf-link', null, 'لوحة التحكم'), '.')));
}

/* ===== صفحات المحتوى والسياسات ===== */
function infoPage(kicker, title, intro, blocks) {
    return h('article', { class: 'oud-section oud-info' },
        h('p', { class: 'oud-hero-kicker' }, kicker),
        h('h1', { class: 'oud-page-title' }, title),
        intro ? h('p', { class: 'oud-info-intro' }, intro) : null,
        blocks.map(b => h('section', { class: 'oud-info-block' },
            b[0] ? h('h2', { class: 'oud-info-h' }, b[0]) : null,
            [].concat(b[1]).map(x => typeof x === 'string' ? h('p', null, x) : x))),
        h('div', { class: 'oud-info-help' },
            h('p', null, 'عندك سؤال؟ نرد عليك خلال ساعات العمل.'),
            h('a', { class: 'oud-btn oud-btn-primary', href: waLink('السلام عليكم'), target: '_blank', rel: 'noopener' }, 'راسلنا على واتساب')));
}
const ul = items => h('ul', { class: 'oud-info-list' }, items.map(t => h('li', null, t)));
function draftNote() {
    return CONFIG.demo ? callout('نص مبدئي', 'note', h('p', null, 'هذه صياغة أولية تُراجع وتُعدّل حسب سياسة المتجر الفعلية قبل الإطلاق.')) : null;
}
function aboutPage() {
    return infoPage('قصتنا', 'من مجلس أبو مالك إلى مجلسك', 'بدأت الحكاية في مجلس صغير كان الدخان فيه أول من يستقبل الضيف. كبرت الدار، لكن القاعدة لم تتغير: لا نبيع عوداً لا نبخّر به في بيوتنا.', [
        ['كيف نختار العود', 'نختار الأخشاب بأنفسنا من مصادر نعرفها في كمبوديا وإندونيسيا والهند، ونجرّب كل دفعة على الجمر قبل أن تدخل المتجر. ما لا يرضينا لا يصل إليك.'],
        ['خلطات الدار', 'البخور والمعمول يُخلطان عندنا على مهل: رقائق العود تنقع في زيوتها أسابيع، والمعمول يُعجن ويُكبس بالطريقة القديمة.'],
        ['وعدنا لك', ul(['تصلك الدرجة المكتوبة على العلبة، أو نستبدلها لك.', 'تغليف يليق بالهدية مع كل طقم، وبطاقة إهداء بخط اليد عند الطلب.', 'رد سريع على واتساب قبل الشراء وبعده.'])],
    ]);
}
function guidePage() {
    return infoPage('دليل التبخير', 'كيف تختار عودك وتبخّر به صح', 'دليل قصير لمن يبدأ، ولمن يريد أن يعرف الفرق بين الأنواع قبل أن يختار.', [
        ['الفرق بين أشهر أنواع العود', h('div', { class: 'kf-ptable-wrap' }, h('table', { class: 'kf-ptable' },
            h('thead', null, h('tr', null, ['النوع', 'الرائحة', 'يناسب'].map(t => h('th', null, t)))),
            h('tbody', null, [
                ['مروكي', 'حلاوة واضحة ودخان ناعم', 'الضيوف والمناسبات، ولمن يبدأ مع العود'],
                ['كلمنتان', 'ترابي خشبي هادئ', 'التبخير اليومي، ولمن لا يحب الروائح الحادة'],
                ['هندي معتّق', 'دخاني عميق وثقيل', 'الخبراء والمجالس الكبيرة'],
                ['كمبودي (دهن)', 'فاكهي حلو ثم خشبي', 'العطر الشخصي، ثبات طويل'],
            ].map(r => h('tr', null, r.map(c => h('td', null, c)))))))],
        ['البخور والمعمول والخشب: ما الفرق؟', ul([
            'أخشاب العود: قطع خام تُوضع على الجمر، رائحتها رائحة العود نفسه بلا إضافات.',
            'البخور المعطر: رقائق عود منقوعة في زيوت وعطور، دخانه أكثف ورائحته أوضح.',
            'المعمول: عجينة من العود والعطور، تذوب ببطء وتعطّر المكان طويلاً بقطعة صغيرة.',
        ])],
        ['خطوات التبخير بالفحم', h('ol', { class: 'oud-info-list' }, [
            'أشعل قطعة فحم واتركها حتى يكسوها رماد أبيض (5 إلى 7 دقائق).',
            'ضعها في المبخرة، ويُفضّل وضع ورقة قصدير أو رقاقة معدنية فوقها لتخفيف الحرارة.',
            'ضع قطعة عود صغيرة أو رقيقة بخور واحدة، فالكمية القليلة تكفي.',
            'إذا صار الدخان أسود أو الرائحة محروقة، فالجمر حار جداً: ارفع القطعة وانتظر قليلاً.',
        ].map(t => h('li', null, t)))],
        ['المبخرة الكهربائية', 'ابدأ على درجة متوسطة، فالحرارة الهادئة تُخرج الرائحة كاملة وتُطيل عمر القطعة. نظّف الصحن بعد كل استخدام.'],
        ['محتار من وين تبدأ؟', h('p', null, 'جرّب ', link('/product/discovery', null, null, 'طقم اكتشاف البخور'), ': ست عينات تُخصم قيمتها من طلبك الأول فوق 300 ر.س.')],
    ]);
}
function shippingPage() {
    return infoPage('الشحن والتوصيل', 'الشحن والتوصيل', null, [
        ['مدة التوصيل', ul(['الرياض وجدة والدمام والمدن الرئيسية: 2 إلى 4 أيام عمل.', 'باقي مدن ومحافظات المملكة: 3 إلى 7 أيام عمل.', 'نجهّز الطلب خلال يوم عمل واحد، ويصلك رقم التتبع على واتساب.'])],
        ['رسوم الشحن', h('p', null, 'رسوم الشحن ', h('bdi', null, settings.shippingFee + ' ر.س'), '، والشحن مجاني للطلبات فوق ', h('bdi', null, settings.freeAbove + ' ر.س'), ' داخل السعودية.')],
        ['شحن الهدايا', 'تقدر ترسل الطلب لعنوان شخص آخر، ونضيف بطاقة إهداء بدون إظهار السعر داخل الطرد.'],
        ['خارج السعودية', 'نشحن لدول الخليج حسب الطلب. راسلنا على واتساب لمعرفة الرسوم والمدة.'],
        ['', draftNote()],
    ]);
}
function returnsPage() {
    return infoPage('الاستبدال والاسترجاع', 'الاستبدال والاسترجاع', 'نريدك راضياً عن كل قطعة تصلك.', [
        ['المدة', 'تقدر تطلب الاسترجاع أو الاستبدال خلال 14 يوماً من استلام الطلب، بشرط أن يكون المنتج غير مفتوح وبتغليفه الأصلي.'],
        ['حالات خاصة', ul(['المنتج التالف أو المختلف عن الطلب: نستبدله أو نرد المبلغ كاملاً مع رسوم الشحن، حتى لو فُتح.', 'دهن العود والعطور بعد فتح الختم لا تُسترجع لأسباب صحية، إلا إذا كان فيها عيب.', 'الأطقم المغلفة كهدايا تُسترجع كاملة فقط.'])],
        ['كيف تسترجع', h('ol', { class: 'oud-info-list' }, ['راسلنا على واتساب برقم الطلب وصورة المنتج.', 'نرسل لك بوليصة الإرجاع أو موعد المندوب.', 'بعد وصول المنتج وفحصه نرد المبلغ لنفس وسيلة الدفع.'].map(t => h('li', null, t)))],
        ['مدة رد المبلغ', 'مدى وApple Pay: من يوم إلى 3 أيام عمل. البطاقات الائتمانية: من 7 إلى 14 يوم عمل حسب البنك. تمارا: يُلغى القسط المتبقي تلقائياً.'],
        ['', draftNote()],
    ]);
}
function payPage() {
    return infoPage('طرق الدفع', 'طرق الدفع المتاحة', 'كل المدفوعات تتم عبر بوابة دفع مرخصة من البنك المركزي السعودي، ولا نحتفظ ببيانات بطاقتك.', [
        ['', h('div', { class: 'oud-paygrid' }, [
            ['مدى', 'الأسرع والأوسع انتشاراً.'],
            ['Apple Pay', 'دفع بلمسة من جوالك.'],
            ['فيزا وماستركارد', 'البطاقات المحلية والدولية.'],
            ['STC Pay', 'من محفظتك مباشرة.'],
            ['تمارا', 'قسّمها على 4 دفعات بدون فوائد.'],
            ['الدفع عند الاستلام', 'نقداً أو بالشبكة للمندوب.'],
        ].map(m => h('div', { class: 'oud-paycard' }, h('p', { class: 'oud-why-t' }, m[0]), h('p', { class: 'oud-why-l' }, m[1]))))],
        ['الفاتورة', 'تصلك فاتورة ضريبية إلكترونية على جوالك أو بريدك بعد تأكيد الطلب. الأسعار المعروضة شاملة ضريبة القيمة المضافة.'],
    ]);
}
function privacyPage() {
    return infoPage('سياسة الخصوصية', 'سياسة الخصوصية', 'نحترم خصوصيتك ونلتزم بنظام حماية البيانات الشخصية في المملكة العربية السعودية.', [
        ['ما الذي نجمعه', ul(['الاسم ورقم الجوال والعنوان لتوصيل الطلب والتواصل بخصوصه.', 'سجل الطلبات لخدمتك في الاسترجاع والاستبدال.', 'بيانات تصفح عامة لتحسين الموقع، دون ربطها بهويتك.'])],
        ['ما الذي لا نجمعه', 'لا نرى ولا نخزن بيانات بطاقتك؛ الدفع يتم بالكامل لدى بوابة الدفع المرخصة.'],
        ['مع من نشاركها', 'شركة الشحن فقط بالقدر اللازم للتوصيل، وبوابة الدفع لإتمام العملية. لا نبيع بياناتك لأي طرف.'],
        ['حقوقك', 'لك أن تطلب نسخة من بياناتك أو تصحيحها أو حذفها في أي وقت عبر واتساب أو البريد ' + CONFIG.email + '.'],
        ['', draftNote()],
    ]);
}
function termsPage() {
    return infoPage('الشروط والأحكام', 'الشروط والأحكام', null, [
        ['الأسعار والطلبات', 'الأسعار بالريال السعودي وشاملة ضريبة القيمة المضافة. يُعد الطلب مؤكداً بعد إتمام الدفع أو تأكيده معك للدفع عند الاستلام.'],
        ['توفر المنتجات', 'العود منتج طبيعي وقد يختلف لون القطع وشكلها قليلاً من دفعة لأخرى مع الحفاظ على الدرجة. إذا نفد منتج بعد طلبك نتواصل معك للاستبدال أو رد المبلغ.'],
        ['الاستخدام الآمن', 'استخدم المبخرة في مكان جيد التهوية وبعيداً عن متناول الأطفال، ولا تترك الجمر دون مراقبة.'],
        ['التواصل', 'لأي ملاحظة أو شكوى راسلنا على واتساب، ونرد خلال يوم عمل.'],
        ['', draftNote()],
    ]);
}
function wishlistPage() {
    const list = products.filter(p => !p.hidden && wishlist.includes(p.id));
    return h('section', { class: 'oud-section' },
        h('h1', { class: 'oud-page-title' }, 'المفضلة'),
        list.length === 0
            ? callout('ما في منتجات محفوظة', 'note', h('p', null, 'اضغط على القلب ♡ في أي منتج ليظهر هنا، ثم ارجع له وقت ما تبغى. ', link('/shop', null, null, 'تصفّح المتجر'), '.'))
            : h('div', null,
                h('p', { class: 'oud-page-sub' }, h('bdi', null, String(list.length)), ' منتجات محفوظة على هذا الجهاز.'),
                h('div', { class: 'oud-grid' }, list.map(productCard))));
}

/* ===== shell + router ===== */
function currentRoute() {
    const hash = location.hash.replace(/^#/, '');
    return hash || '/';
}
const PAGES = {
    '/': [homePage, null], '/shop': [shopPage, 'المتجر'], '/product': [productPage, null],
    '/cart': [cartPage, 'سلة التسوق'], '/wishlist': [wishlistPage, 'المفضلة'],
    '/guide': [guidePage, 'دليل التبخير وأنواع العود'], '/about': [aboutPage, 'قصتنا'],
    '/shipping': [shippingPage, 'الشحن والتوصيل'], '/returns': [returnsPage, 'الاستبدال والاسترجاع'],
    '/pay': [payPage, 'طرق الدفع'], '/privacy': [privacyPage, 'سياسة الخصوصية'], '/terms': [termsPage, 'الشروط والأحكام'],
    '/admin': [adminPage, 'لوحة التحكم'], '/payments': [() => { ui.adminTab = 'payments'; return adminPage(); }, 'لوحة التحكم'],
};
function render() {
    const parts = currentRoute().split('/').filter(Boolean);
    const key = '/' + (parts[0] || '');
    const entry = PAGES[key] || PAGES['/'];
    const arg = parts[1] ? decodeURIComponent(parts[1]) : null;
    const page = entry[0](arg);
    let title = entry[1];
    if (key === '/product') { const p = products.find(x => x.id === (arg || selectedId)); title = p ? p.name : 'منتج'; }
    document.title = (title ? title + ' | ' : '') + settings.storeName + (title ? '' : ' للعود والبخور');
    document.getElementById('root').replaceChildren(
        h('div', { class: 'page' }, demoBanner(), storeNav(), h('main', { id: 'main' }, page), footer()));
    setupReveals();
}
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
render();

/* back to top */
const totopBtn = h('button', { type: 'button', class: 'oud-totop', 'aria-label': 'العودة إلى الأعلى', title: 'العودة إلى الأعلى',
    onclick: () => window.scrollTo({ top: 0, behavior: 'smooth' }) }, '↑');
document.body.append(totopBtn, whatsappFab());
window.addEventListener('scroll', () => { totopBtn.classList.toggle('oud-totop-in', window.scrollY > 480); }, { passive: true });
