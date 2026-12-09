'use strict';
/* ===== دار العود، نسخة تجريبية ثابتة. كل البيانات وهمية للعرض فقط ===== */

const PHOTO_KEYS = ['p-cambodi','p-hindi','p-mukhallat','p-bakhoor','p-moroki','p-kalimantan','p-mabkhara','p-amber','p-rose','p-giftset','p-discovery','p-musk'];
const PHOTOS = {};
PHOTO_KEYS.forEach(k => { PHOTOS[k] = '' + k + '.jpg'; });
const HERO = 'hero.jpg';

const PHOTO_OPTIONS = [
    { value: 'p-cambodi', label: 'دهن عود كمبودي' },
    { value: 'p-hindi', label: 'دهن عود هندي' },
    { value: 'p-mukhallat', label: 'خلطة زيتية' },
    { value: 'p-bakhoor', label: 'بخور في مرطبان' },
    { value: 'p-moroki', label: 'عود مروكي' },
    { value: 'p-kalimantan', label: 'عود كلمنتان' },
    { value: 'p-mabkhara', label: 'مبخرة' },
    { value: 'p-amber', label: 'عطر عود وعنبر' },
    { value: 'p-rose', label: 'عطر ورد وعود' },
    { value: 'p-giftset', label: 'طقم هدايا' },
    { value: 'p-discovery', label: 'طقم اكتشاف' },
    { value: 'p-musk', label: 'مسك أبيض' },
];

const CATEGORIES = [
    { key: 'oils', name: 'دهن العود', photo: 'p-cambodi', blurb: 'دهن عود نقي معتّق: كمبودي، هندي، وخلطات الدار.' },
    { key: 'bakhoor', name: 'البخور وأخشاب العود', photo: 'p-bakhoor', blurb: 'بخور معتّق وقطع عود مروكي وكلمنتان للتبخير اليومي والمناسبات.' },
    { key: 'sprays', name: 'العطور', photo: 'p-amber', blurb: 'عطور رذاذ تجمع العود بالعنبر والورد الطائفي.' },
    { key: 'burners', name: 'المباخر', photo: 'p-mabkhara', blurb: 'مباخر نحاسية ومطلية بالذهب بتصاميم تراثية.' },
    { key: 'gifts', name: 'الهدايا والأطقم', photo: 'p-giftset', blurb: 'أطقم هدايا فاخرة وأطقم اكتشاف للتجربة قبل الشراء.' },
];

const DEFAULT_PRODUCTS = [
    { id: 'cambodi', name: 'دهن عود كمبودي معتّق', category: 'oils', price: 1450, oldPrice: 1650, unit: 'تولة 12 مل', photo: 'p-cambodi', badge: 'الأكثر مبيعاً', stock: 14, sold: 186,
      desc: 'دهن عود كمبودي نقي معتّق لأكثر من عشر سنوات، مقطر من أخشاب مختارة من غابات كمبوديا. قطرة واحدة تكفي ليوم كامل.',
      notes: 'افتتاحية دخانية عميقة، قلب خشبي رطب، قاعدة عنبرية دافئة تدوم أكثر من 12 ساعة.' },
    { id: 'hindi', name: 'دهن عود هندي براشين', category: 'oils', price: 980, unit: 'تولة 12 مل', photo: 'p-hindi', stock: 9, sold: 122,
      desc: 'دهن عود هندي كلاسيكي من آسام، بتقطير تقليدي بطيء يحافظ على قوة النفاذ والثبات العالي.',
      notes: 'نفاذ قوي بطابع حيواني فاخر، يتحول مع الوقت إلى حلاوة خشبية عميقة.' },
    { id: 'mukhallat', name: 'خلطة دار العود الملكية', category: 'oils', price: 320, unit: '12 مل', photo: 'p-mukhallat', stock: 40, sold: 310,
      desc: 'خلطة الدار الخاصة: دهن عود مخلوط بالعنبر والمسك ولمسة زعفران. الخيار اليومي الأنسب لعشاق العود.',
      notes: 'توازن بين الدخان والحلاوة، ثبات 8 ساعات، مناسب للاستخدام اليومي.' },
    { id: 'bakhoor', name: 'بخور ملكي معتّق', category: 'bakhoor', price: 240, unit: '50 جم', photo: 'p-bakhoor', badge: 'جديد', stock: 60, sold: 95,
      desc: 'رقائق بخور منقوعة في زيوت عطرية مركزة لأربعة أسابيع. دخان كثيف ورائحة تملأ المجلس وتلتصق بالثياب.',
      notes: 'عود، عنبر، ورد، ولمسة مسك. مثالي للمجالس والمناسبات.' },
    { id: 'moroki', name: 'عود مروكي سوبر', category: 'bakhoor', price: 540, oldPrice: 620, unit: '100 جم', photo: 'p-moroki', badge: 'درجة أولى', stock: 22, sold: 74,
      desc: 'قطع عود مروكي من مرتفعات آسيا، درجة سوبر، دهنية الملمس وسريعة الاشتعال برائحة حلوة ثابتة.',
      notes: 'حلاوة خشبية واضحة مع نفحات دخانية ناعمة، مناسب للتبخير اليومي.' },
    { id: 'kalimantan', name: 'عود كلمنتان فاخر', category: 'bakhoor', price: 410, unit: '100 جم', photo: 'p-kalimantan', stock: 18, sold: 58,
      desc: 'أخشاب عود كلمنتان مختارة يدوياً، متوسطة الحجم، تعطي دخاناً أبيض كثيفاً ورائحة ترابية راقية.',
      notes: 'طابع ترابي خشبي هادئ، خيار محبي الرائحة الكلاسيكية غير الحادة.' },
    { id: 'mabkhara', name: 'مبخرة نحاسية مطلية بالذهب', category: 'burners', price: 185, unit: 'قطعة', photo: 'p-mabkhara', stock: 35, sold: 143,
      desc: 'مبخرة نحاسية بنقوش هندسية مطلية بالذهب، قاعدة عازلة للحرارة ومقبض مريح. تصلح للاستخدام اليومي وللضيافة.',
      notes: 'ارتفاع 22 سم، تتحمل الفحم الطبيعي والكهربائي.' },
    { id: 'amber', name: 'عطر عود وعنبر', category: 'sprays', price: 390, unit: '100 مل رذاذ', photo: 'p-amber', stock: 48, sold: 264,
      desc: 'عطر رذاذ يجمع العود الكمبودي بالعنبر الرمادي. فخامة هادئة تناسب العمل والمساء.',
      notes: 'افتتاحية عنبرية، قلب عودي واضح، قاعدة مسكية دافئة. ثبات 10 ساعات.' },
    { id: 'rose', name: 'عطر ورد الطائف والعود', category: 'sprays', price: 460, unit: '75 مل رذاذ', photo: 'p-rose', badge: 'إصدار محدود', stock: 12, sold: 88,
      desc: 'ورد طائفي قطف يدوياً يذوب في دهن عود هندي. تركيبة سعودية بامتياز، بإصدار محدود مرقّم.',
      notes: 'ورد غني في الافتتاحية، عود مخملي في القلب، وخشب الصندل في القاعدة.' },
    { id: 'giftset', name: 'طقم الهدايا الملكي', category: 'gifts', price: 890, oldPrice: 1040, unit: 'طقم 3 قطع', photo: 'p-giftset', badge: 'هدية مثالية', stock: 16, sold: 52,
      desc: 'علبة مخملية تضم دهن عود 6 مل، بخوراً ملكياً 25 جم، ومبخرة نحاسية صغيرة. تغليف هدايا وبطاقة إهداء مجاناً.',
      notes: 'الطقم الأكثر اختياراً لمناسبات العيد والترقيات والزيارات الرسمية.' },
    { id: 'discovery', name: 'طقم اكتشاف الروائح', category: 'gifts', price: 120, unit: '6 × 2 مل', photo: 'p-discovery', stock: 80, sold: 402,
      desc: 'ست عينات من أفضل خلطات الدار والعطور الزيتية في علبة أنيقة. جرّب قبل أن تقتني الحجم الكامل.',
      notes: 'تُخصم قيمته من أول طلب كامل فوق 300 ر.س.' },
    { id: 'musk', name: 'مسك أبيض فاخر', category: 'oils', price: 95, unit: '12 مل', photo: 'p-musk', stock: 100, sold: 511,
      desc: 'مسك أبيض نقي برائحة نظيفة ناعمة، يستخدم وحده أو كقاعدة تثبيت تحت أي عطر زيتي.',
      notes: 'رائحة قطنية نظيفة تدوم طوال اليوم، مناسب بعد الاستحمام.' },
];

const ORDER_STATUSES = ['جديد', 'قيد التجهيز', 'تم الشحن', 'مكتمل', 'ملغي'];

const SEED_ORDERS = [
    { id: 'DO-1041', customer: 'عبدالله المطيري', city: 'الرياض', items: 'دهن عود كمبودي معتّق × 1', total: 1450, method: 'مدى', status: 'جديد', date: '9 ديسمبر' },
    { id: 'DO-1040', customer: 'نورة القحطاني', city: 'جدة', items: 'طقم الهدايا الملكي × 1، بخور ملكي معتّق × 2', total: 1345, method: 'Apple Pay', status: 'قيد التجهيز', date: '8 ديسمبر' },
    { id: 'DO-1039', customer: 'محمد العتيبي', city: 'الدمام', items: 'عطر عود وعنبر × 1، مسك أبيض فاخر × 1', total: 485, method: 'تمارا', status: 'تم الشحن', date: '7 ديسمبر' },
    { id: 'DO-1038', customer: 'سارة الشمري', city: 'الخبر', items: 'طقم اكتشاف الروائح × 1', total: 145, method: 'الدفع عند الاستلام', status: 'مكتمل', date: '6 ديسمبر' },
    { id: 'DO-1037', customer: 'خالد الدوسري', city: 'مكة المكرمة', items: 'عود مروكي سوبر × 2', total: 1105, method: 'فيزا', status: 'مكتمل', date: '5 ديسمبر' },
];

const DEFAULT_SETTINGS = { storeName: 'دار العود', announcement: 'شحن مجاني للطلبات فوق 300 ر.س داخل السعودية', shippingFee: 25, freeAbove: 300 };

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

let products = load('oud-products.v1', DEFAULT_PRODUCTS);
let cart = load('oud-cart.v1', []);
let orders = load('oud-orders.v1', SEED_ORDERS);
let settings = load('oud-settings.v1', DEFAULT_SETTINGS);

const setProducts = v => { products = v; persist('oud-products.v1', v); };
const setCart = v => { cart = v; persist('oud-cart.v1', v); };
const setOrders = v => { orders = v; persist('oud-orders.v1', v); };
const setSettings = v => { settings = v; persist('oud-settings.v1', v); };

/* session-only UI state */
let selectedId = null;
let shopCat = 'all';
let adminOk = false;
const ui = {
    shopSort: 'popular', shopQuery: '',
    cartMethod: 'mada', cartName: '', cartPhone: '', cartCity: '', placed: null,
    pin: '', adminTab: 'dash',
    addShow: false, editId: null,
    addForm: { name: '', category: 'oils', price: '', unit: '', desc: '', notes: '', badge: '', stock: '10', photo: 'p-bakhoor' },
    editForm: null,
    settingsForm: null,
    added: {},
};

function addToCart(id, qty) {
    const existing = cart.find(i => i.id === id);
    if (existing) setCart(cart.map(i => i.id === id ? { ...i, qty: Math.min(i.qty + qty, 20) } : i));
    else setCart([...cart, { id, qty }]);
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
                h('p', { class: 'oud-footer-line' }, 'متجر سعودي متخصص في العود والبخور الفاخر. جميع المحتويات في هذه النسخة تجريبية لغرض العرض.')),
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
        link('/product', 'oud-card-imglink', open,
            h('span', { class: 'oud-card-imgwrap' },
                h('img', { src: PHOTOS[p.photo], alt: p.name, class: 'oud-card-img', loading: 'lazy' }),
                p.badge ? h('span', { class: 'oud-badge' }, p.badge) : null,
                soldOut ? h('span', { class: 'oud-badge oud-badge-out' }, 'نفدت الكمية') : null)),
        h('div', { class: 'oud-card-body' },
            link('/product', 'oud-card-name file-hover-underline', open, p.name),
            h('p', { class: 'oud-card-unit' }, p.unit),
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
function trustStrip() {
    const items = [
        { icon: '🚚', title: 'شحن سريع', line: ['توصيل خلال 2 إلى 4 أيام لكل مدن السعودية'] },
        { icon: '🔒', title: 'دفع آمن', line: ['مدى و', h('bdi', null, 'Apple Pay'), ' والبطاقات عبر بوابة مرخصة'] },
        { icon: '↩️', title: 'إرجاع مجاني', line: ['خلال 14 يوماً للمنتجات غير المفتوحة'] },
        { icon: '🏆', title: 'جودة موثقة', line: ['شهادة منشأ ودرجة مع كل عود فاخر'] },
    ];
    return h('div', { class: 'oud-trust' }, items.map(i =>
        h('div', { class: 'oud-trust-item' },
            h('span', { class: 'oud-trust-icon', 'aria-hidden': 'true' }, i.icon),
            h('p', { class: 'oud-trust-title' }, i.title),
            h('p', { class: 'oud-trust-line' }, i.line))));
}

/* ===== storefront pages ===== */
function homePage() {
    const featured = products.filter(p => !p.hidden).slice().sort((a, b) => b.sold - a.sold).slice(0, 4);
    const gift = products.find(p => p.id === 'giftset');
    return h('div', null,
        h('section', { class: 'oud-hero' },
            h('img', { src: HERO, alt: 'دهن عود وأخشاب بخور ومبخرة نحاسية يتصاعد منها الدخان', class: 'oud-hero-img' }),
            h('div', { class: 'oud-hero-overlay' },
                h('p', { class: 'oud-hero-kicker' }, 'أندر أنواع العود وأفخمها'),
                h('h1', { class: 'oud-hero-title' }, 'عودٌ يليق بمجلسك'),
                h('p', { class: 'oud-hero-sub' }, 'دهن عود معتّق، بخور ملكي، وعطور تجمع التراث بالفخامة، وتوصيل لكل مدن السعودية.'),
                h('div', { class: 'oud-hero-cta' },
                    link('/shop', 'oud-btn oud-btn-gold', null, 'تسوّق الآن'),
                    link('/shop', 'oud-btn oud-btn-ghost', () => { shopCat = 'gifts'; }, 'أطقم الهدايا')))),
        trustStrip(),
        h('section', { class: 'oud-section' },
            h('div', { class: 'oud-section-head' }, h('h2', { class: 'oud-section-title' }, 'تسوّق حسب القسم')),
            h('div', { class: 'oud-cats' }, CATEGORIES.map(c =>
                link('/shop', 'oud-cat', () => { shopCat = c.key; },
                    h('img', { src: PHOTOS[c.photo], alt: c.name, class: 'oud-cat-img', loading: 'lazy' }),
                    h('span', { class: 'oud-cat-name' }, c.name),
                    h('span', { class: 'oud-cat-blurb' }, c.blurb))))),
        h('section', { class: 'oud-section' },
            h('div', { class: 'oud-section-head' },
                h('h2', { class: 'oud-section-title' }, 'الأكثر مبيعاً'),
                link('/shop', 'oud-link-more', null, 'عرض الكل')),
            h('div', { class: 'oud-grid' }, featured.map(productCard))),
        gift && !gift.hidden ? h('section', { class: 'oud-section' },
            h('div', { class: 'oud-giftbanner' },
                h('img', { src: PHOTOS[gift.photo], alt: gift.name, class: 'oud-giftbanner-img', loading: 'lazy' }),
                h('div', { class: 'oud-giftbanner-body' },
                    h('p', { class: 'oud-hero-kicker' }, 'موسم الهدايا'),
                    h('h2', { class: 'oud-section-title' }, gift.name),
                    h('p', { class: 'oud-giftbanner-line' }, gift.desc),
                    h('p', null, priceNode(gift.price, gift.oldPrice, true)),
                    link('/product', 'oud-btn oud-btn-gold', () => { selectedId = gift.id; }, 'اكتشف الطقم')))) : null,
        h('section', { class: 'oud-section oud-whyus' },
            h('h2', { class: 'oud-section-title' }, 'لماذا دار العود؟'),
            h('div', { class: 'oud-whygrid' },
                h('div', null, h('p', { class: 'oud-why-num' }, '١.'), h('p', { class: 'oud-why-t' }, 'مصادر موثقة'), h('p', { class: 'oud-why-l' }, 'كل دفعة عود تأتي بشهادة منشأ ودرجة، من الغابة إلى بابك.')),
                h('div', null, h('p', { class: 'oud-why-num' }, '٢.'), h('p', { class: 'oud-why-t' }, 'تقادم حقيقي'), h('p', { class: 'oud-why-l' }, 'دهون معتّقة في مستودعاتنا لسنوات، لا خلطات مستعجلة.')),
                h('div', null, h('p', { class: 'oud-why-num' }, '٣.'), h('p', { class: 'oud-why-t' }, 'تجربة قبل الشراء'), h('p', { class: 'oud-why-l' }, 'طقم اكتشاف بست عينات تُخصم قيمته من طلبك الأول.')),
                h('div', null, h('p', { class: 'oud-why-num' }, '٤.'), h('p', { class: 'oud-why-t' }, 'تغليف هدايا مجاني'), h('p', { class: 'oud-why-l' }, 'علبة مخملية وبطاقة إهداء بخط اليد مع كل طقم.')))));
}

const SORTS = [
    { value: 'popular', label: 'الأكثر مبيعاً' },
    { value: 'low', label: 'السعر: من الأقل' },
    { value: 'high', label: 'السعر: من الأعلى' },
    { value: 'new', label: 'وصل حديثاً' },
];
function shopPage() {
    const catOptions = [{ value: 'all', label: 'الكل' }, ...CATEGORIES.map(c => ({ value: c.key, label: c.name }))];
    let list = products.filter(p => !p.hidden);
    if (shopCat !== 'all') list = list.filter(p => p.category === shopCat);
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
                    h('p', { class: 'oud-pdp-price' }, priceNode(product.price, product.oldPrice, true)),
                    h('p', { class: 'oud-pdp-desc' }, product.desc),
                    h('div', { class: 'oud-pdp-notes' },
                        h('p', { class: 'oud-pdp-notes-title' }, 'الوصف العطري'),
                        h('p', null, product.notes)),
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
                        (product.stock > 0 && product.stock <= 15 ? 'بقي ' + product.stock + ' قطعة فقط · ' : '') + 'شحن خلال 2 إلى 4 أيام · إرجاع مجاني 14 يوماً')))),
        related.length > 0 ? h('section', { class: 'oud-section' },
            h('h2', { class: 'oud-section-title' }, 'قد يعجبك أيضاً'),
            h('div', { class: 'oud-grid' }, related.map(productCard))) : null);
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
                h('button', { type: 'button', class: 'oud-btn oud-btn-gold oud-btn-block', onclick: placeOrder }, 'تأكيد الطلب (تجريبي)'),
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
const EMPTY_FORM = { name: '', category: 'oils', price: '', unit: '', desc: '', notes: '', badge: '', stock: '10', photo: 'p-bakhoor' };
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
                'سجل تجاري ساري المفعول، وهو متوفر لديك. وتجارة العود والعطور تقع ضمن الأنشطة التجارية العامة؛ تأكد أن نشاط البيع الإلكتروني أو العطور مضاف في بيانات السجل عند وزارة التجارة.',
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
}
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
render();
