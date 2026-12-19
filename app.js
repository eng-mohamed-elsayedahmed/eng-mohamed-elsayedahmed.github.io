/* Language and theme for the front door.
   Arabic copy is taken from the portfolio so both sites say the same thing. */

var AR = {
  'ctl.lang': 'English',
  'ctl.langTitle': 'تبديل اللغة',
  'name': 'محمد محمود',
  'nameAlt': 'Mohamed Mahmoud',
  'role': 'مهندس برمجيات بدأ مسيرته <b>محاسباً</b>. أطوّر <b>بنيان ERP</b> وصمّمت قلبه المحاسبي القائم على القيد المزدوج، حيث تحوّل <b>أكثر من 50 قاعدة ترحيل آلي</b> العمليات اليومية إلى قيود محاسبية. وأطلقت كذلك <b>تطبيقَي Flutter في الإنتاج</b> (iOS وأندرويد) لجهة تعليمية سعودية. أعمل بـ<b>Angular</b> و<b>React</b> و<b>PHP/Laravel</b> و<b>Flutter</b>.',
  'cta.portfolio': 'افتح البورتفوليو ←',
  'cta.cv': 'حمّل السيرة الذاتية',
  'cta.talk': 'كلّمني',
  'fact.years': 'سنوات خبرة',
  'fact.projects': 'مشروع منجز',
  'fact.bonyan': 'مساحة عمل على بنيان، تشمل التجريبية',
  'fact.cityValue': 'القاهرة',
  'fact.city': 'مقيم في مصر ومتاح للعمل الهجين أو عن بُعد',
  'grp.stack': 'أدواتي',
  'stack.front': 'الواجهات الأمامية',
  'stack.mobile': 'الموبايل',
  'stack.back': 'الباك إند',
  'stack.domain': 'ERP والمحاسبة',
  'dm.gl': 'الأستاذ العام',
  'dm.coa': 'شجرة الحسابات',
  'dm.fs': 'القوائم المالية',
  'dm.saas': 'SaaS متعدد الشركات',
  'grp.work': 'مختارات من الشغل',
  'w1.cat': 'منتج SaaS — ERP ومحاسبة',
  'w1.desc': 'نظام ERP سحابي متعدد الشركات للشركات القائمة على المشاريع، بأكثر من 160 مساحة عمل (تشمل التجريبية). بنيت أساسه وجزءًا كبيرًا من موقعه التعريفي، وصمّمت شجرة الحسابات والأستاذ العام بالقيد المزدوج والقوائم المالية.',
  'w2.cat': 'تطبيق موبايل — جودة التعليم',
  'w2.title': 'QMS عطاء — تطبيق إدارة الجودة',
  'w2.desc': 'تطبيق Flutter لجهة تعليمية سعودية: 18 وحدة تغطي الزيارات المدرسية والمعايير والتقييمات والخطط التصحيحية، بصلاحيات مرتبطة بالدور وواجهة عربية أولاً بدعم RTL.',
  'w3.cat': 'منصة تعليمية — السعودية',
  'w3.title': 'منصة عطاء ولوحة التحكم',
  'w3.desc': 'منصة ثنائية الوحدات: نظام إدارة الجودة للمعايير والزيارات المدرسية، ونظام التخطيط التشغيلي بإدارة حالة NgRx ولوحة تحكم إدارية وتقارير PDF.',
  'w4.cat': 'تجارة إلكترونية — عمل مستقل · المطوّر الوحيد',
  'w4.title': 'رفيق وسُمو وفلوريا — ثلاثة متاجر إلكترونية',
  'w4.desc': 'كتب وزي شرعي وهدايا يدوية. ثلاثة متاجر باللغتين من تصميمي وتنفيذي وإطلاقي، ولكل متجر لوحة تحكم للطلبات والعروض والعملاء والأرباح.',
  'work.more': 'كل المشاريع في البورتفوليو (20)',
  'grp.here': 'على هذا الدومين',
  'grp.away': 'أماكن أخرى',
  'r.portfolio': 'البورتفوليو الكامل — الأعمال والأدوات والخبرة ودراسات الحالة',
  'r.cv': 'السيرة الذاتية، صفحتان',
  'r.tools': 'تسع أدوات في ملف واحد داخل المتصفح — Regex، المقارنة، Cron، JWT، الصور، وغيرها',
  'r.games': 'تسع ألعاب صغيرة — الثعبان و2048 وTetris وSudoku وكاسحة الألغام وغيرها',
  'r.linkedin': 'الملف المهني والتحديثات',
  'r.github': 'الكود المصدري للمواقع المستضافة هنا',
  'r.whatsapp': '+20 101 748 3005 — أسرع طريقة للتواصل',
  'foot.note': 'مبني ومستضاف من هذا المستودع.',
  'foot.cta': 'افتح البورتفوليو ←',
  'ctl.theme': { system: 'تلقائي', light: 'فاتح', dark: 'داكن' }
};

var EN_THEME = { system: 'System', light: 'Light', dark: 'Dark' };
var ICON = { system: '◐', light: '☀', dark: '☾' };

var en = {};   // filled from the markup on first load, so English needs no dictionary

function collect() {
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    en[el.getAttribute('data-i18n')] = el.innerHTML;
  });
  en['ctl.langTitle'] = document.getElementById('lang').getAttribute('title');
}

function applyLang(lang) {
  var isAr = lang === 'ar';
  document.documentElement.lang = isAr ? 'ar' : 'en';
  document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var key = el.getAttribute('data-i18n');
    if (key === 'ctl.theme') return;             // owned by the theme control
    var val = isAr ? AR[key] : en[key];
    if (val !== undefined) el.innerHTML = val;
  });
  var langBtn = document.getElementById('lang');
  langBtn.setAttribute('title', isAr ? AR['ctl.langTitle'] : en['ctl.langTitle']);
  document.querySelectorAll('.ar').forEach(function (el) {
    var t = el.textContent.trim();
    if (t === '→' || t === '←') el.textContent = isAr ? '←' : '→';
  });
  paintTheme();
  localStorage.setItem('lang', lang);
}

function currentTheme() {
  return localStorage.getItem('theme') || 'system';
}

function paintTheme() {
  var mode = currentTheme();
  var isAr = document.documentElement.lang === 'ar';
  var labels = isAr ? AR['ctl.theme'] : EN_THEME;
  document.querySelector('[data-ico="theme"]').textContent = ICON[mode];
  document.querySelector('#theme .ctl-lbl').textContent = labels[mode];
}

function applyTheme(mode) {
  if (mode === 'system') {
    document.documentElement.removeAttribute('data-theme');
    localStorage.removeItem('theme');
  } else {
    document.documentElement.setAttribute('data-theme', mode);
    localStorage.setItem('theme', mode);
  }
  paintTheme();
}

collect();
applyLang(localStorage.getItem('lang') === 'ar' ? 'ar' : 'en');

document.getElementById('lang').addEventListener('click', function () {
  applyLang(document.documentElement.lang === 'ar' ? 'en' : 'ar');
});

document.getElementById('theme').addEventListener('click', function () {
  var order = ['system', 'light', 'dark'];
  applyTheme(order[(order.indexOf(currentTheme()) + 1) % order.length]);
});
