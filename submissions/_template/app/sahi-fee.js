const T = {
  en: {board:'Overcharging reported by citizens',note:'Includes demo entries. Reports are anonymous and not verified.',line:'{c} reports, average Rs {a} extra',share:'Share this fee on WhatsApp',ready:'{n} of {m} documents ready',other:'اردو',title:'Sahi Fee',intro:'Know the fee before you pay. Integrity starts with clear information.',search:'Search a service',none:'No service found.',type:'Type',fee:'Listed fee (demo)',source:'Demo source',asked:'Amount you were asked to pay (Rs)',checkBtn:'Check amount',steps:'Office steps',docs:'Documents checklist',report:'Report an overcharge (anonymous)',city:'City',paid:'Amount asked (Rs)',send:'Send report',sent:'Report saved. Thank you.',bad:'Enter a valid city (letters only) and a whole amount.',offline:'Cannot reach the server. Check your connection and try again.',amt:'Enter a whole amount above 0.',more:'Rs {d} more than the listed fee. There may be a valid reason, so ask for a receipt and verify.',same:'This matches the listed fee.',less:'Rs {d} less than the listed fee. Check the type you selected.'},
  ur: {board:'شہریوں کی بتائی گئی زائد وصولی',note:'اس میں نمونے کے اندراجات شامل ہیں۔ اطلاعات گمنام اور غیر تصدیق شدہ ہیں۔',line:'{c} اطلاعات، اوسطاً {a} روپے زائد',share:'یہ فیس واٹس ایپ پر بھیجیں',ready:'{m} میں سے {n} کاغذات تیار',other:'English',title:'صحیح فیس',intro:'ادائیگی سے پہلے فیس جانیں۔ دیانت داری واضح معلومات سے شروع ہوتی ہے۔',search:'سروس تلاش کریں',none:'کوئی سروس نہیں ملی۔',type:'قسم',fee:'درج فیس (نمونہ)',source:'نمونے کا ماخذ',asked:'آپ سے کتنی رقم مانگی گئی؟ (روپے)',checkBtn:'رقم چیک کریں',steps:'دفتر کے مراحل',docs:'کاغذات کی فہرست',report:'زائد وصولی کی گمنام اطلاع',city:'شہر',paid:'مانگی گئی رقم (روپے)',send:'اطلاع بھیجیں',sent:'اطلاع محفوظ ہو گئی۔ شکریہ۔',bad:'درست شہر (صرف حروف) اور پوری رقم لکھیں۔',offline:'سرور سے رابطہ نہیں ہو سکا۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔',amt:'صفر سے بڑی پوری رقم لکھیں۔',more:'درج فیس سے {d} روپے زیادہ۔ اس کی جائز وجہ ہو سکتی ہے، رسید مانگیں اور تصدیق کریں۔',same:'یہ رقم درج فیس کے برابر ہے۔',less:'درج فیس سے {d} روپے کم۔ منتخب قسم چیک کریں۔'}
};
Object.assign(T.en,{n_home:'Home',n_services:'Services',n_check:'Fee check',n_docs:'My documents',n_report:'Report',n_board:'Public board',h_home:'Know the fee before you pay',service:'Service',clear:'Clear checklist',total:'Extra charge reports',money:'Total extra reported (Rs)'});
Object.assign(T.ur,{n_home:'ہوم',n_services:'سروسز',n_check:'فیس چیک',n_docs:'میرے کاغذات',n_report:'اطلاع دیں',n_board:'عوامی بورڈ',h_home:'ادائیگی سے پہلے فیس جانیں',service:'سروس',clear:'فہرست صاف کریں',total:'زائد وصولی کی اطلاعات',money:'کل بتائی گئی زائد رقم (روپے)'});
const $ = id => document.getElementById(id);
const load = k => { try { return localStorage.getItem(k); } catch { return null; } };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
function el(tag, text = '', cls = '') { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; }
const page = document.body.dataset.page, params = new URLSearchParams(location.search);
let lang = load('lang') === 'ur' ? 'ur' : 'en', services = [], summary = [];
const i = () => lang === 'en' ? 0 : 1;
const t = k => T[lang][k];
const svc = () => services.find(s => s.id === $('service').value);
const variant = () => svc().variants[$('variant').selectedIndex];
const say = (text, cls = 'fine') => { $('msg').textContent = text; $('msg').className = cls; };

function fillPick() {
  const id = $('service').value || params.get('id') || load('service') || services[0].id;
  const n = $('variant').options.length ? $('variant').selectedIndex : Number(params.get('v') || 0);
  $('service').replaceChildren(...services.map(s => new Option(s.name[i()], s.id)));
  $('service').value = services.some(s => s.id === id) ? id : services[0].id;
  $('variant').replaceChildren(...svc().variants.map(v => new Option(v[0][i()])));
  $('variant').selectedIndex = svc().variants[n] ? n : 0;
  save('service', svc().id);
}
const views = {
  services() {
    const q = $('q').value.trim().toLowerCase();
    const found = services.filter(s => s.name.join(' ').toLowerCase().includes(q));
    $('list').replaceChildren(...found.map(s => { const a = el('a', s.name[i()], 'tile'); a.href = 'services.html?id=' + s.id; return a; }));
    if (!found.length) $('list').append(el('p', t('none')));
    const s = services.find(x => x.id === params.get('id'));
    $('detail').hidden = !s;
    if (!s) return;
    $('name').textContent = s.name[i()];
    $('fees').replaceChildren(...s.variants.map((v, n) => {
      const a = el('a', '', 'slip'); a.href = `check.html?id=${s.id}&v=${n}`;
      a.append(el('span', v[0][i()]), el('strong', 'Rs ' + v[1]), el('span', v[2][i()]), el('u', t('checkBtn')));
      return a;
    }));
    $('steps').replaceChildren(...s.steps.map(x => el('li', x[i()])));
    $('share').href = 'https://wa.me/?text=' + encodeURIComponent(s.name[i()] + ': ' + s.variants.map(v => `${v[0][i()]} Rs ${v[1]}`).join(', ') + ` (${t('source')})`);
  },
  check() {
    fillPick();
    $('fee').textContent = 'Rs ' + variant()[1];
    $('time').textContent = variant()[2][i()];
    say('', ''); $('toReport').hidden = true;
  },
  docs() {
    fillPick();
    const boxes = svc().documents.map((d, n) => {
      const label = el('label', '', 'card'), box = document.createElement('input'), key = svc().id + ':' + n;
      box.type = 'checkbox'; box.checked = load(key) === '1';
      box.onchange = () => { save(key, box.checked ? '1' : '0'); views.docs(); };
      label.append(box, ' ' + d[i()]);
      return label;
    });
    $('docs').replaceChildren(...boxes);
    const done = boxes.filter(b => b.firstChild.checked).length;
    $('ready').textContent = t('ready').replace('{n}', done).replace('{m}', boxes.length);
    $('bar').max = boxes.length; $('bar').value = done;
  },
  report() { fillPick(); say('', ''); },
  home() { stats(); },
  board() {
    stats();
    const top = Math.max(1, ...summary.map(s => s.count));
    $('board').replaceChildren(...summary.map(s => {
      const row = el('div', '', 'card'), bar = document.createElement('meter');
      bar.max = top; bar.value = s.count;
      row.append(el('strong', s.name[i()]), bar, el('span', t('line').replace('{c}', s.count).replace('{a}', s.average)));
      return row;
    }));
  }
};
function stats() {
  const count = summary.reduce((a, s) => a + s.count, 0), money = summary.reduce((a, s) => a + s.count * s.average, 0);
  $('stats').replaceChildren(...[[count, 'total'], [money, 'money']].map(([v, k]) => {
    const d = el('div', '', 'card stat'); d.append(el('strong', v), el('span', t(k))); return d;
  }));
}
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  document.querySelector(`nav [data-t=n_${page}]`).setAttribute('aria-current', 'page');
  $('lang').textContent = t('other');
  if (services.length) views[page]();
}
if ($('service')) {
  $('service').onchange = () => { $('variant').replaceChildren(); views[page](); };
  $('variant').onchange = () => views[page]();
}
if ($('q')) $('q').oninput = views.services;
if ($('clear')) $('clear').onclick = () => { svc().documents.forEach((d, n) => save(svc().id + ':' + n, '0')); views.docs(); };
if (page === 'report') $('amount').value = params.get('amount') || '';
if ($('form')) $('form').onsubmit = async e => {
  e.preventDefault();
  if (!services.length) return;
  if (page === 'check') {
    const a = Number($('asked').value), d = a - variant()[1];
    if (!Number.isInteger(a) || a <= 0) return say(t('amt'), 'over');
    say(t(d > 0 ? 'more' : d < 0 ? 'less' : 'same').replace('{d}', Math.abs(d)), d > 0 ? 'over' : 'fine');
    $('toReport').hidden = d <= 0;
    $('toReport').href = `report.html?id=${svc().id}&v=${$('variant').selectedIndex}&amount=${a}`;
    return;
  }
  const body = { service: svc().id, variant: $('variant').selectedIndex, city: $('city').value.trim(), amount: Number($('amount').value) };
  if (!/^[\p{L}\p{M} ]{2,40}$/u.test(body.city) || !Number.isInteger(body.amount) || body.amount <= 0 || body.amount > 1000000) return say(t('bad'), 'over');
  try {
    const r = await fetch('/api/reports', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error();
    $('form').reset(); say(t('sent'));
  } catch { say(t('offline'), 'over'); }
};
$('lang').onclick = () => { lang = lang === 'en' ? 'ur' : 'en'; save('lang', lang); render(); };
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
render();
const get = u => fetch(u).then(r => r.json());
Promise.all([get('/api/services'), get('/api/summary')])
  .then(([a, b]) => { services = a; summary = b; render(); })
  .catch(() => document.querySelector('main').prepend(el('p', t('offline'), 'over')));
