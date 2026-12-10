'use strict';
/* ===== أبو مالك، نسخة تجريبية ثابتة. كل البيانات وهمية للعرض فقط ===== */

const PHOTO_KEYS = ['p-bakhoor','p-blend','p-maamoul','p-moroki','p-kalimantan','p-chips','p-mabkhara','p-burner2','p-giftset','p-discovery'];
const PHOTOS = {};
PHOTO_KEYS.forEach(k => { PHOTOS[k] = '' + k + '.jpg'; });
const HERO = 'hero.jpg';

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
];

const CATEGORIES = [
    { key: 'bakhoor', name: 'البخور المعطر', photo: 'p-bakhoor', blurb: 'خلطات الدار المنقوعة على مهل، دخانها يُعرف من باب البيت.' },
    { key: 'maamoul', name: 'المعمول', photo: 'p-maamoul', blurb: 'معمول يُعجن ويُكبس بالطريقة القديمة، قطعة واحدة تكفي الدار.' },
    { key: 'chips', name: 'أخشاب العود', photo: 'p-moroki', blurb: 'مروكي وكلمنتان وهندي بدرجات موثقة، للجمر الصافي.' },
    { key: 'sets', name: 'الأطقم والهدايا', photo: 'p-giftset', blurb: 'أطقم ضيافة واكتشاف تُغلَّف كما تستحق الهدية.' },
    { key: 'burners', name: 'المباخر', photo: 'p-mabkhara', blurb: 'نحاس مطلي بالذهب ورخام عصري، إكسسوار المجلس الأول.' },
];

const DEFAULT_PRODUCTS = [
    { id: 'royal-bakhoor', audience: 'occasion', name: 'بخور أبو مالك الملكي', category: 'bakhoor', price: 240, oldPrice: 290, unit: '50 جم', photo: 'p-bakhoor', badge: 'الأكثر مبيعاً', stock: 60, sold: 186, rating: 4.9, reviews: 231,
      desc: 'رقائق العود تنقع في زيوتها أربعة أسابيع على مهل، فإذا مسّها الجمر فاض الدخان عبقاً يملأ المجلس ويعلق بالثياب طوال المساء.',
      notes: 'عود وعنبر وورد طائفي ولمسة مسك. دخان أبيض كثيف، وفوحانه يُعرف من باب الدار.' },
    { id: 'amber-blend', audience: 'daily', name: 'بخور العنبر والزعفران', category: 'bakhoor', price: 195, unit: '50 جم', photo: 'p-blend', badge: 'جديد', stock: 45, sold: 74, rating: 4.8, reviews: 96,
      desc: 'خلطة الدار الأقرب إلى القلب: عنبر يدفئ الدخان وزعفران يكسوه روح الضيافة، لمجلس يومي لا يشبه غيره.',
      notes: 'حلاوة دافئة ودخان متوسط الكثافة، خيار التبخير اليومي بعد العصر.' },
    { id: 'maamoul', audience: 'daily', name: 'معمول المجلس', category: 'maamoul', price: 160, unit: '250 جم', photo: 'p-maamoul', stock: 70, sold: 402, rating: 4.8, reviews: 521,
      desc: 'معمول يُعجن ويُكبس على الطريقة القديمة. قطعة واحدة على الجمر تكفي لتعطير الدار من بابها إلى سطحها.',
      notes: 'بطيء الذوبان طويل الفوحان، رفيق المجالس اليومية والضيوف المفاجئين.' },
    { id: 'moroki', audience: 'occasion', name: 'عود مروكي سوبر', category: 'chips', price: 540, oldPrice: 620, unit: '100 جم', photo: 'p-moroki', badge: 'درجة أولى', stock: 22, sold: 143, rating: 4.8, reviews: 175,
      desc: 'قطع مروكي دهنية الملمس من مرتفعات آسيا، تشتعل سريعاً وتفيض بحلاوة خشبية يعرفها أهل الذوق.',
      notes: 'حلاوة واضحة مع نفحات دخانية ناعمة، درجة تُقدَّم للضيوف الكرام.' },
    { id: 'kalimantan', audience: 'occasion', name: 'عود كلمنتان فاخر', category: 'chips', price: 410, unit: '100 جم', photo: 'p-kalimantan', stock: 18, sold: 58, rating: 4.7, reviews: 143,
      desc: 'من غابات كلمنتان العتيقة، أخشاب تُقطَّع بيد الخبراء فتمنح دخاناً أبيض كثيفاً ورائحة ترابية راقية.',
      notes: 'طابع ترابي خشبي هادئ، لمن يحب الرائحة الكلاسيكية غير الحادة.' },
    { id: 'hindi-chips', audience: 'occasion', name: 'عود هندي معتّق', category: 'chips', price: 720, unit: '100 جم', photo: 'p-chips', badge: 'للخبراء', stock: 9, sold: 41, rating: 4.9, reviews: 88,
      desc: 'أخشاب هندية قضت سنوات في التعتيق حتى اسودّت بالدهن، لمن يطلب الدخان الثقيل الذي يبقى في المكان بعد رحيل الضيوف.',
      notes: 'نفاذ قوي بطابع فاخر عميق، يُستخدم بحبات قليلة على جمر هادئ.' },
    { id: 'mabkhara', audience: 'gift', name: 'مبخرة نحاسية مطلية بالذهب', category: 'burners', price: 185, unit: 'قطعة', photo: 'p-mabkhara', stock: 35, sold: 98, rating: 4.9, reviews: 112,
      desc: 'نحاس منقوش بزخارف هندسية ومطلي بالذهب، تحمل الجمر بثبات وتجلس في المجلس كأنها قطعة من تراثه.',
      notes: 'ارتفاع 22 سم، قاعدة عازلة للحرارة، تتحمل الفحم الطبيعي والكهربائي.' },
    { id: 'burner-modern', audience: 'gift', name: 'مبخرة رخام ونحاس', category: 'burners', price: 230, unit: 'قطعة', photo: 'p-burner2', badge: 'جديد', stock: 20, sold: 26, rating: 4.7, reviews: 31,
      desc: 'رخام أبيض ونحاس مصقول في تصميم عصري هادئ، لمن يحب دخانه تقليدياً ومبخرته على ذوق اليوم.',
      notes: 'قاعدة رخامية ثابتة ووعاء نحاسي قابل للفك والتنظيف.' },
    { id: 'giftset', audience: 'gift', name: 'طقم الضيافة الملكي', category: 'sets', price: 690, oldPrice: 820, unit: 'طقم 3 قطع', photo: 'p-giftset', badge: 'هدية مثالية', stock: 16, sold: 52, rating: 5.0, reviews: 87,
      desc: 'علبة مخملية تضم بخور أبو مالك الملكي 50 جم، ومعمول المجلس 125 جم، ومبخرة نحاسية صغيرة. تُغلَّف وتُبعث ببطاقة إهداء بخط اليد.',
      notes: 'الطقم الأكثر اختياراً للأعياد والترقيات والزيارات الرسمية.' },
    { id: 'discovery', audience: 'all', name: 'طقم اكتشاف البخور', category: 'sets', price: 120, unit: '6 عينات', photo: 'p-discovery', stock: 80, sold: 310, rating: 4.8, reviews: 412,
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

let products = load('oud-products.v2', DEFAULT_PRODUCTS);
let cart = load('oud-cart.v2', []);
let orders = load('oud-orders.v2', SEED_ORDERS);
let settings = load('oud-settings.v2', DEFAULT_SETTINGS);

const setProducts = v => { products = v; persist('oud-products.v2', v); };
const setCart = v => { cart = v; persist('oud-cart.v2', v); };
const setOrders = v => { orders = v; persist('oud-orders.v2', v); };
const setSettings = v => { settings = v; persist('oud-settings.v2', v); };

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
    cartMethod: 'mada', cartName: '', cartPhone: '', cartCity: '', placed: null,
    pin: '', adminTab: 'dash',
    addShow: false, editId: null,
    addForm: { name: '', category: 'bakhoor', price: '', unit: '', desc: '', notes: '', badge: '', stock: '10', photo: 'p-bakhoor' },
    editForm: null,
    settingsForm: null,
    added: {},
};

function addToCart(id, qty) {
    const existing = cart.find(i => i.id === id);
    if (existing) setCart(cart.map(i => i.id === id ? { ...i, qty: Math.min(i.qty + qty, 20) } : i));
    else setCart([...cart, { id, qty }]);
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
const cartTotal = () => cart.reduce((sum, i) => { const p = products.find(pr => pr.id === i.id); return sum + (p ? p.price * i.qty : 0); }, 0);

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
function textField(label, value, onInput) {
    const inp = h('input', { class: 'kf-input', type: 'text' });
    inp.value = value;
    inp.addEventListener('input', () => onInput(inp.value));
    return h('label', { class: 'kf-field' }, h('span', { class: 'kf-field-label' }, label), inp);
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
function demoBanner() {
    return h('div', { class: 'oud-demo-banner', role: 'note' },
        'نسخة تجريبية للعرض فقط: المنتجات والأسعار والطلبات غير حقيقية، والدفع محاكاة لن يُخصم فيها أي مبلغ');
}
function navLink(path, label, end) {
    const route = currentRoute();
    const active = end ? route === path : route.startsWith(path);
    return h('a', { href: '#' + path, 'aria-current': active ? 'page' : null }, label);
}
function storeNav() {
    return h('div', null,
        h('div', { class: 'oud-announce' }, settings.announcement),
        h('div', { class: 'oud-ticker', 'aria-label': 'عروض المتجر' },
            h('div', { class: 'oud-ticker-track' },
                TICKS.concat(TICKS).map(t => h('span', { class: 'oud-ticker-item' }, t)))),
        h('header', { class: 'oud-topbar' },
            link('/', 'oud-brand', null,
                h('span', { class: 'oud-brand-mark', 'aria-hidden': 'true' }, '✦'),
                h('span', { class: 'oud-brand-name' }, settings.storeName)),
            h('nav', { class: 'oud-nav', 'aria-label': 'أقسام المتجر' },
                navLink('/', 'الرئيسية', true),
                navLink('/shop', 'المتجر'),
                navLink('/payments', 'الدفع في السعودية'),
                h('a', { href: '#/cart', class: 'oud-cartlink', 'aria-current': currentRoute() === '/cart' ? 'page' : null },
                    'السلة', cartCount() > 0 ? h('span', { class: 'oud-cart-badge' }, h('bdi', null, String(cartCount()))) : null))));
}
function footer() {
    return h('footer', { class: 'oud-footer' },
        h('div', { class: 'oud-footer-cols' },
            h('div', null,
                h('p', { class: 'oud-footer-title' }, settings.storeName),
                h('p', { class: 'oud-footer-line' }, 'دار سعودية متخصصة في البخور المعطر والمعمول وأخشاب العود. جميع المحتويات في هذه النسخة تجريبية لغرض العرض.')),
            h('div', null,
                h('p', { class: 'oud-footer-title' }, 'روابط'),
                h('p', { class: 'oud-footer-line' }, link('/shop', null, null, 'المتجر')),
                h('p', { class: 'oud-footer-line' }, link('/payments', null, null, 'آلية الدفع والتحصيل في السعودية')),
                h('p', { class: 'oud-footer-line' }, link('/admin', null, null, 'لوحة التحكم (تجريبية)'))),
            h('div', null,
                h('p', { class: 'oud-footer-title' }, 'خدمة العملاء'),
                h('p', { class: 'oud-footer-line' }, 'السبت إلى الخميس، 9 صباحاً إلى 11 مساءً'),
                h('p', { class: 'oud-footer-line' }, 'إرجاع مجاني خلال 14 يوماً للمنتجات غير المفتوحة'))),
        h('p', { class: 'oud-footer-copy' }, '© 2026 ' + settings.storeName + '. نسخة عرض تجريبية، ليست متجراً عاملاً.'));
}
function productCard(p) {
    const soldOut = p.stock <= 0;
    const added = !!ui.added[p.id];
    const open = () => { selectedId = p.id; go('/product'); };
    return h('div', { class: 'oud-card' },
        h('button', {
            type: 'button', class: 'oud-wish' + (wishlist.includes(p.id) ? ' oud-wish-on' : ''),
            'aria-label': wishlist.includes(p.id) ? 'إزالة من المفضلة' : 'أضف إلى المفضلة',
            'aria-pressed': wishlist.includes(p.id) ? 'true' : 'false',
            onclick: () => { toggleWish(p.id); render(); },
        }, wishlist.includes(p.id) ? '♥' : '♡'),
        link('/product', 'oud-card-imglink', open,
            h('span', { class: 'oud-card-imgwrap' },
                h('img', { src: PHOTOS[p.photo], alt: p.name, class: 'oud-card-img', loading: 'lazy' }),
                p.badge ? h('span', { class: 'oud-badge' }, p.badge) : null,
                p.oldPrice && p.oldPrice > p.price ? h('span', { class: 'oud-badge oud-badge-sale' }, 'خصم ' + Math.round((1 - p.price / p.oldPrice) * 100) + '%') : null,
                soldOut ? h('span', { class: 'oud-badge oud-badge-out' }, 'نفدت الكمية') : null)),
        h('div', { class: 'oud-card-body' },
            link('/product', 'oud-card-name file-hover-underline', open, p.name),
            starsNode(p),
            priceNode(p.price, p.oldPrice),
            h('button', {
                type: 'button', class: 'oud-btn oud-btn-primary oud-btn-block', disabled: soldOut ? '' : null,
                onclick: () => {
                    addToCart(p.id, 1);
                    ui.added[p.id] = true;
                    render();
                    setTimeout(() => { ui.added[p.id] = false; render(); }, 1500);
                },
                'aria-label': p.name,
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
    return h('p', { class: 'oud-stars', 'aria-label': 'تقييم ' + p.rating + ' من 5' },
        h('span', { class: 'oud-stars-ico', 'aria-hidden': 'true' }, '★★★★★'),
        h('bdi', null, String(p.rating)),
        h('span', { class: 'oud-stars-n' }, '(', h('bdi', null, String(p.reviews)), ' تقييم)'));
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

function rail(label, items) {
    const track = h('div', { class: 'oud-rail' }, items.map(it => h('div', { class: 'oud-rail-item' }, it)));
    const step = dir => { const w = Math.max(track.clientWidth * 0.8, 260); track.scrollBy({ left: dir * w, behavior: 'smooth' }); };
    return h('div', { class: 'oud-rail-wrap' }, track,
        h('div', { class: 'oud-rail-nav' },
            h('button', { type: 'button', class: 'oud-rail-btn', 'aria-label': label + ': السابق', onclick: () => step(1) }, '›'),
            h('button', { type: 'button', class: 'oud-rail-btn', 'aria-label': label + ': التالي', onclick: () => step(-1) }, '‹')));
}

/* ===== storefront pages ===== */
function homePage() {
    const featured = products.filter(p => !p.hidden).slice().sort((a, b) => b.sold - a.sold).slice(0, 8);
    const fresh = products.filter(p => !p.hidden && p.badge && p.badge !== 'الأكثر مبيعاً');
    const AUD_TILES = [
        { key: 'daily', label: 'للمجلس اليومي', blurb: 'بخور ومعمول يرافق مساءك كل يوم', photo: 'p-bakhoor' },
        { key: 'occasion', label: 'للمناسبات الكبيرة', blurb: 'أخشاب بدرجات نادرة تليق بالأفراح والوفود', photo: 'p-moroki' },
        { key: 'gift', label: 'للإهداء', blurb: 'أطقم ومباخر تُغلَّف كما تستحق الهدية', photo: 'p-giftset' },
    ];
    const gift = products.find(p => p.id === 'giftset');
    return h('div', null,
        h('section', { class: 'oud-hero' },
            h('img', { src: HERO, alt: 'مبخرة نحاسية يتصاعد منها دخان البخور وأخشاب عود ومعمول على حجر داكن', class: 'oud-hero-img' }),
            h('div', { class: 'oud-hero-overlay' },
                h('p', { class: 'oud-hero-kicker' }, 'دار أبو مالك للبخور'),
                h('h1', { class: 'oud-hero-title' }, 'دخانٌ يُحسنُ الترحيب'),
                h('p', { class: 'oud-hero-sub' }, 'بخور معتّق ومعمول يُعجن على مهل، وأخشاب عود اختارها الزمن، يصل عبقها إلى مجلسك أينما كنت في السعودية.'),
                h('div', { class: 'oud-hero-cta' },
                    link('/shop', 'oud-btn oud-btn-gold', null, 'تسوّق الآن', h('span', { class: 'oud-arrow', 'aria-hidden': 'true' }, '←')),
                    link('/shop', 'oud-btn oud-btn-ghost', () => { shopCat = 'sets'; }, 'أطقم الضيافة')))),
        trustStrip(),
        h('section', { class: 'oud-section oud-aud-sec' },
            h('div', { class: 'oud-section-head' }, h('h2', { class: 'oud-section-title' }, 'على أي نار تُبخّر اليوم؟')),
            h('div', { class: 'oud-aud' }, AUD_TILES.map(t =>
                link('/shop', 'oud-aud-tile', () => { shopAud = t.key; shopCat = 'all'; },
                    h('img', { src: PHOTOS[t.photo], alt: t.label, class: 'oud-aud-img', loading: 'lazy' }),
                    h('span', { class: 'oud-aud-body' },
                        h('span', { class: 'oud-aud-name' }, t.label),
                        h('span', { class: 'oud-aud-line' }, t.blurb),
                        h('span', { class: 'oud-aud-cta' }, 'تسوّق الآن', h('span', { class: 'oud-arrow', 'aria-hidden': 'true' }, '←'))))))),
        h('section', { class: 'oud-section' },
            h('div', { class: 'oud-section-head' }, h('h2', { class: 'oud-section-title' }, 'تجوّل في أرجاء الدار')),
            h('div', { class: 'oud-cats' }, CATEGORIES.map(c =>
                link('/shop', 'oud-cat', () => { shopCat = c.key; },
                    h('img', { src: PHOTOS[c.photo], alt: c.name, class: 'oud-cat-img', loading: 'lazy' }),
                    h('span', { class: 'oud-cat-name' }, c.name),
                    h('span', { class: 'oud-cat-blurb' }, c.blurb))))),
        h('section', { class: 'oud-section' },
            h('div', { class: 'oud-section-head' },
                h('h2', { class: 'oud-section-title' }, 'ما يعودون إليه'),
                link('/shop', 'oud-link-more', null, 'عرض الكل')),
            rail('ما يعودون إليه', featured.map(productCard))),
        fresh.length > 0 ? h('section', { class: 'oud-section' },
            h('div', { class: 'oud-section-head' },
                h('h2', { class: 'oud-section-title' }, 'جدّ في خزانتنا'),
                link('/shop', 'oud-link-more', null, 'عرض الكل')),
            rail('جدّ في خزانتنا', fresh.map(productCard))) : null,
        gift && !gift.hidden ? h('section', { class: 'oud-section' },
            h('div', { class: 'oud-giftbanner' },
                h('img', { src: PHOTOS[gift.photo], alt: gift.name, class: 'oud-giftbanner-img', loading: 'lazy' }),
                h('div', { class: 'oud-giftbanner-body' },
                    h('p', { class: 'oud-hero-kicker' }, 'حين تكون الهدية دخاناً'),
                    h('h2', { class: 'oud-section-title' }, gift.name),
                    h('p', { class: 'oud-giftbanner-line' }, gift.desc),
                    h('p', null, priceNode(gift.price, gift.oldPrice, true)),
                    link('/product', 'oud-btn oud-btn-gold', () => { selectedId = gift.id; }, 'اكتشف الطقم', h('span', { class: 'oud-arrow', 'aria-hidden': 'true' }, '←'))))) : null,
        h('section', { class: 'oud-section oud-whyus' },
            h('h2', { class: 'oud-section-title' }, 'لماذا أبو مالك؟'),
            h('div', { class: 'oud-whygrid' },
                h('div', null, h('p', { class: 'oud-why-num' }, '١.'), h('p', { class: 'oud-why-t' }, 'مصادر موثقة'), h('p', { class: 'oud-why-l' }, 'كل دفعة بخور تأتي بشهادة منشأ ودرجة، من الغابة إلى مبخرتك.')),
                h('div', null, h('p', { class: 'oud-why-num' }, '٢.'), h('p', { class: 'oud-why-t' }, 'نقعٌ على مهل'), h('p', { class: 'oud-why-l' }, 'خلطاتنا تنقع في زيوتها أسابيع لا ساعات، حتى يشبع الدخان.')),
                h('div', null, h('p', { class: 'oud-why-num' }, '٣.'), h('p', { class: 'oud-why-t' }, 'جرّب قبل أن تقتني'), h('p', { class: 'oud-why-l' }, 'طقم اكتشاف بست عينات تُخصم قيمته من طلبك الأول.')),
                h('div', null, h('p', { class: 'oud-why-num' }, '٤.'), h('p', { class: 'oud-why-t' }, 'تغليف يليق بالهدية'), h('p', { class: 'oud-why-l' }, 'علبة مخملية وبطاقة بخط اليد مع كل طقم.')))));
}

const SORTS = [
    { value: 'popular', label: 'الأكثر مبيعاً' },
    { value: 'low', label: 'السعر: من الأقل' },
    { value: 'high', label: 'السعر: من الأعلى' },
    { value: 'new', label: 'وصل حديثاً' },
];
function shopPage() {
    const catOptions = [{ value: 'all', label: 'الكل' }, ...CATEGORIES.map(c => ({ value: c.key, label: c.name }))];
    const AUDS = [{ value: 'all', label: 'لكل المجالس' }, { value: 'daily', label: 'للمجلس اليومي' }, { value: 'occasion', label: 'للمناسبات' }, { value: 'gift', label: 'للإهداء' }];
    let list = products.filter(p => !p.hidden);
    if (shopCat !== 'all') list = list.filter(p => p.category === shopCat);
    if (shopAud !== 'all') list = list.filter(p => (p.audience || 'all') === shopAud || p.audience === 'all');
    const q = ui.shopQuery.trim();
    if (q) list = list.filter(p => p.name.includes(q) || p.desc.includes(q) || p.notes.includes(q));
    list = list.slice().sort((a, b) => {
        if (ui.shopSort === 'low') return a.price - b.price;
        if (ui.shopSort === 'high') return b.price - a.price;
        if (ui.shopSort === 'new') return (b.badge === 'جديد' ? 1 : 0) - (a.badge === 'جديد' ? 1 : 0);
        return b.sold - a.sold;
    });
    return h('section', { class: 'oud-section' },
        h('h1', { class: 'oud-page-title' }, 'المتجر'),
        h('p', { class: 'oud-page-sub' }, list.length + ' منتجاً، كلها بيانات تجريبية للعرض.'),
        h('div', { class: 'oud-filters' },
            choiceRow('القسم', catOptions, shopCat, v => { shopCat = v; render(); }),
            choiceRow('يناسب', AUDS, shopAud, v => { shopAud = v; render(); }),
            choiceRow('الترتيب', SORTS, ui.shopSort, v => { ui.shopSort = v; render(); }),
            textField('بحث', ui.shopQuery, v => { ui.shopQuery = v; })),
        list.length === 0
            ? callout('لا نتائج', 'note', h('p', null, 'جرّب كلمة أخرى أو غيّر القسم.'))
            : h('div', { class: 'oud-grid' }, list.map(productCard)));
}

function productPage() {
    let product = products.find(p => p.id === selectedId && !p.hidden);
    if (!product) product = products.find(p => !p.hidden);
    if (!product) return h('section', { class: 'oud-section' },
        callout('المنتج غير موجود', 'warning', h('p', null, 'عُد إلى ', link('/shop', null, null, 'المتجر'), '.')));
    let qty = ui.pdpQty || 1;
    const related = products.filter(p => !p.hidden && p.category === product.category && p.id !== product.id).slice(0, 4);
    const soldOut = product.stock <= 0;
    const added = !!ui.added[product.id];
    return h('div', null,
        h('section', { class: 'oud-section' },
            h('p', { class: 'oud-crumbs' }, link('/', null, null, 'الرئيسية'), ' / ', link('/shop', null, null, 'المتجر'), ' / ' + product.name),
            h('div', { class: 'oud-pdp' },
                h('div', { class: 'oud-pdp-imgwrap' },
                    h('img', { src: PHOTOS[product.photo], alt: product.name, class: 'oud-pdp-img' }),
                    product.badge ? h('span', { class: 'oud-badge' }, product.badge) : null),
                h('div', { class: 'oud-pdp-body' },
                    h('h1', { class: 'oud-pdp-name' }, product.name),
                    h('p', { class: 'oud-card-unit' }, product.unit + ' · ' + product.sold + '+ عملية شراء'),
                    starsNode(product),
                    h('p', { class: 'oud-pdp-price' }, priceNode(product.price, product.oldPrice, true)),
                    h('p', { class: 'oud-pdp-desc' }, product.desc),
                    h('div', { class: 'oud-pdp-notes' },
                        h('p', { class: 'oud-pdp-notes-title' }, 'في الدخان'),
                        h('p', null, product.notes),
                        h('p', { class: 'oud-pdp-meta' }, 'العائلة: ' + (CATEGORIES.find(c => c.key === product.category) || {}).name + ' · يناسب: ' + ({ daily: 'المجلس اليومي', occasion: 'المناسبات', gift: 'الإهداء', all: 'الجميع' })[product.audience || 'all'])),
                    h('div', { class: 'oud-pdp-buy' },
                        h('div', { class: 'oud-qty', dir: 'ltr' },
                            h('button', { type: 'button', class: 'oud-qty-btn', 'aria-label': 'زيادة الكمية', onclick: () => { ui.pdpQty = Math.min(qty + 1, 20); render(); } }, '+'),
                            h('span', { class: 'oud-qty-n' }, h('bdi', null, String(qty))),
                            h('button', { type: 'button', class: 'oud-qty-btn', 'aria-label': 'إنقاص الكمية', onclick: () => { ui.pdpQty = Math.max(qty - 1, 1); render(); } }, '−')),
                        h('button', {
                            type: 'button', class: 'oud-btn oud-btn-primary oud-pdp-add', disabled: soldOut ? '' : null,
                            onclick: () => {
                                addToCart(product.id, qty);
                                ui.added[product.id] = true;
                                render();
                                setTimeout(() => { ui.added[product.id] = false; render(); }, 1800);
                            },
                        }, soldOut ? 'نفدت الكمية' : added ? 'في سلتك ✓' : 'أضف إلى السلة')),
                    h('p', { class: 'oud-pdp-meta' },
                        (product.stock > 0 && product.stock <= 15 ? 'بقي ' + product.stock + ' قطعة فقط · ' : '') + 'شحن خلال 2 إلى 4 أيام · إرجاع مجاني 14 يوماً'),
                    h('p', { class: 'oud-pdp-giftline' }, '🎁 تغليف هدايا وبطاقة إهداء مجانية مع هذا المنتج.')))),
        related.length > 0 ? h('section', { class: 'oud-section' },
            h('h2', { class: 'oud-section-title' }, 'قد يعجبك أيضاً'),
            h('div', { class: 'oud-grid' }, related.map(productCard))) : null,
        stickyBar(product, qty, added, soldOut));
}
function stickyBar(product, qty, added, soldOut) {
    const bar = h('div', { class: 'oud-stickybar', role: 'region', 'aria-label': 'إضافة سريعة للسلة' },
        h('div', { class: 'oud-stickybar-info' },
            h('img', { src: PHOTOS[product.photo], alt: '', class: 'oud-stickybar-img' }),
            h('div', null, h('p', { class: 'oud-stickybar-name' }, product.name), h('p', null, priceNode(product.price, product.oldPrice)))),
        h('button', {
            type: 'button', class: 'oud-btn oud-btn-gold', disabled: soldOut ? '' : null,
            onclick: () => { addToCart(product.id, qty); ui.added[product.id] = true; render(); },
        }, soldOut ? 'نفدت الكمية' : added ? 'في سلتك ✓' : 'أضف إلى السلة'));
    setTimeout(() => {
        const buy = document.querySelector('.oud-pdp-buy');
        if (!buy || !('IntersectionObserver' in window)) return;
        new IntersectionObserver(es => es.forEach(e => bar.classList.toggle('oud-stickybar-in', !e.isIntersecting)), { threshold: 0 }).observe(buy);
    }, 0);
    return bar;
}

function cartPage() {
    const lines = cart.map(i => ({ item: i, product: products.find(p => p.id === i.id) })).filter(l => l.product);
    const subtotal = cartTotal();
    const shipping = lines.length === 0 || subtotal >= settings.freeAbove ? 0 : settings.shippingFee;
    const total = subtotal + shipping;

    if (ui.placed) {
        const order = orders.find(o => o.id === ui.placed);
        return h('section', { class: 'oud-section oud-success' },
            h('p', { class: 'oud-success-icon', 'aria-hidden': 'true' }, '✓'),
            h('h1', { class: 'oud-page-title' }, 'تم استلام طلبك التجريبي'),
            h('p', { class: 'oud-page-sub' }, 'رقم الطلب ', h('bdi', null, ui.placed), '. هذا طلب محاكاة، لم يُخصم أي مبلغ ولن يُشحن أي منتج.'),
            order ? h('div', { class: 'oud-success-box' },
                h('p', null, 'الإجمالي: ', priceNode(order.total)),
                h('p', null, 'طريقة الدفع: ' + order.method),
                h('p', null, 'الحالة: ' + order.status + '، ويمكنك متابعتها من ', link('/admin', null, null, 'لوحة التحكم'))) : null,
            link('/shop', 'oud-btn oud-btn-primary', () => { ui.placed = null; }, 'مواصلة التسوق'));
    }

    if (lines.length === 0) {
        return h('section', { class: 'oud-section' },
            h('h1', { class: 'oud-page-title' }, 'سلة التسوق'),
            callout('سلتك فارغة', 'note', h('p', null, 'أضف شيئاً من ', link('/shop', null, null, 'المتجر'), ' وعُد هنا لإتمام الطلب التجريبي.')));
    }

    const placeOrder = () => {
        const id = 'DO-' + (1042 + orders.length);
        const items = lines.map(l => l.product.name + ' × ' + l.item.qty).join('، ');
        setOrders([{ id, customer: ui.cartName || 'عميل تجريبي', city: ui.cartCity || '-', items, total, method: methodLabel(ui.cartMethod), status: 'جديد', date: todayAr() }, ...orders]);
        setCart([]);
        ui.placed = id;
        render();
        window.scrollTo(0, 0);
    };

    return h('section', { class: 'oud-section' },
        h('h1', { class: 'oud-page-title' }, 'سلة التسوق'),
        h('div', { class: 'oud-cart' },
            h('div', { class: 'oud-cart-lines' }, lines.map(({ item, product }) =>
                h('div', { class: 'oud-cart-line' },
                    h('img', { src: PHOTOS[product.photo], alt: product.name, class: 'oud-cart-img' }),
                    h('div', { class: 'oud-cart-info' },
                        h('p', { class: 'oud-cart-name' }, product.name),
                        h('p', { class: 'oud-card-unit' }, product.unit),
                        priceNode(product.price * item.qty)),
                    h('div', { class: 'oud-qty', dir: 'ltr' },
                        h('button', { type: 'button', class: 'oud-qty-btn', 'aria-label': 'زيادة', onclick: () => { setCart(cart.map(i => i.id === item.id ? { ...i, qty: Math.min(i.qty + 1, 20) } : i)); render(); } }, '+'),
                        h('span', { class: 'oud-qty-n' }, h('bdi', null, String(item.qty))),
                        h('button', { type: 'button', class: 'oud-qty-btn', 'aria-label': 'إنقاص', onclick: () => { setCart(item.qty <= 1 ? cart.filter(i => i.id !== item.id) : cart.map(i => i.id === item.id ? { ...i, qty: i.qty - 1 } : i)); render(); } }, '−'))))),
            h('div', { class: 'oud-checkout' },
                h('h2', { class: 'oud-section-title' }, 'إتمام الطلب'),
                h('div', { class: 'oud-summary' },
                    h('p', null, h('span', null, 'المجموع الفرعي'), priceNode(subtotal)),
                    h('p', null, h('span', null, 'الشحن'), shipping === 0 ? h('span', { class: 'oud-free' }, 'مجاني') : priceNode(shipping)),
                    h('p', { class: 'oud-summary-total' }, h('span', null, 'الإجمالي'), priceNode(total, null, true))),
                textField('الاسم', ui.cartName, v => { ui.cartName = v; }),
                textField('رقم الجوال', ui.cartPhone, v => { ui.cartPhone = v; }),
                textField('المدينة', ui.cartCity, v => { ui.cartCity = v; }),
                choiceRow('طريقة الدفع', PAYMENT_METHODS, ui.cartMethod, v => { ui.cartMethod = v; render(); }),
                ui.cartMethod === 'tamara' ? h('p', { class: 'oud-hint' }, '4 دفعات، كل دفعة ', h('bdi', null, (total / 4).toFixed(2)), ' ر.س بدون رسوم على العميل.') : null,
                ui.cartMethod === 'cod' ? h('p', { class: 'oud-hint' }, 'يدفع العميل لمندوب الشحن عند الاستلام، وتُضاف رسوم تحصيل للمتجر.') : null,
                h('button', { type: 'button', class: 'oud-btn oud-btn-gold oud-btn-block', onclick: placeOrder }, 'تأكيد الطلب (تجريبي)', h('span', { class: 'oud-arrow', 'aria-hidden': 'true' }, '←')),
                h('p', { class: 'oud-hint' }, 'دفع محاكاة بالكامل: لا تُطلب بطاقة ولا يُخصم أي مبلغ. في النسخة الحقيقية تظهر هنا صفحة بوابة الدفع المرخصة. التفاصيل في صفحة ', link('/payments', null, null, 'الدفع في السعودية'), '.'))));
}

/* ===== admin ===== */
const ADMIN_TABS = [
    { value: 'dash', label: 'نظرة عامة' },
    { value: 'products', label: 'المنتجات' },
    { value: 'orders', label: 'الطلبات' },
    { value: 'settings', label: 'الإعدادات' },
];
function adminPage() {
    if (!adminOk) {
        return h('section', { class: 'oud-section oud-login' },
            h('h1', { class: 'oud-page-title' }, 'لوحة التحكم'),
            h('p', { class: 'oud-page-sub' }, 'منطقة صاحب المتجر: نشر المنتجات ومتابعة الطلبات والإعدادات. في هذه النسخة التجريبية رمز الدخول هو ', h('bdi', null, '1234'), '.'),
            h('div', { class: 'oud-login-box' },
                textField('رمز الدخول', ui.pin, v => { ui.pin = v; }),
                h('button', { type: 'button', class: 'oud-btn oud-btn-primary oud-btn-block', onclick: () => { if (ui.pin === '1234') { adminOk = true; render(); } } }, 'دخول'),
                ui.pin && ui.pin !== '1234' ? h('p', { class: 'oud-hint' }, 'الرمز التجريبي هو 1234.') : null));
    }
    const tabs = { dash: adminDash, products: adminProducts, orders: adminOrders, settings: adminSettings };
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
                h('td', null, o.customer, h('br'), h('span', { class: 'oud-muted' }, o.city)),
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
                                link('/product', 'file-hover-underline', () => { selectedId = p.id; }, p.name)),
                            h('span', { class: 'oud-muted' }, p.unit)),
                        h('td', null, catName(p.category)),
                        h('td', null, priceNode(p.price)),
                        h('td', null, h('bdi', null, String(p.stock))),
                        h('td', null, p.hidden ? statusChip('ملغي') : p.stock <= 0 ? statusChip('ملغي') : statusChip('مكتمل')),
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

/* ===== shell + router ===== */
function currentRoute() {
    const hash = location.hash.replace(/^#/, '');
    return hash || '/';
}
function render() {
    const route = currentRoute();
    const pages = {
        '/': homePage, '/shop': shopPage, '/product': productPage,
        '/cart': cartPage, '/payments': paymentsPage, '/admin': adminPage,
    };
    const page = (pages[route] || homePage)();
    document.getElementById('root').replaceChildren(
        h('div', { class: 'page' }, demoBanner(), storeNav(), page, footer()));
    setupReveals();
}
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
render();

/* back to top */
const totopBtn = h('button', { type: 'button', class: 'oud-totop', 'aria-label': 'العودة إلى الأعلى', title: 'العودة إلى الأعلى',
    onclick: () => window.scrollTo({ top: 0, behavior: 'smooth' }) }, '↑');
document.body.append(totopBtn);
window.addEventListener('scroll', () => { totopBtn.classList.toggle('oud-totop-in', window.scrollY > 480); }, { passive: true });
