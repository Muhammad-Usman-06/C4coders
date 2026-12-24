const express = require('express');
const fs = require('fs');
const path = require('path');
const services = require('./data/services.json');
const FILE = path.join(__dirname, 'data', 'reports.json');
const haqfeeServices = require('./data/haqfee-services.json');
const haqfeeGuide = require('./data/haqfee-guide.json');
const haqfeeReportsFile = path.join(__dirname, 'data', 'haqfee-reports.json');
const { randomInt } = require('crypto');
const app = express();
app.use(express.json({ limit: '2kb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.get('/api/services', (req, res) => res.json(services));
// Anonymous report: only service, city and amount are stored
app.post('/api/reports', (req, res) => {
  const { service, variant, city, amount } = req.body || {};
  const ok = services.find(s => s.id === service)?.variants[variant] && Number.isInteger(variant) &&
    typeof city === 'string' && /^[\p{L}\p{M} ]{2,40}$/u.test(city.trim()) &&
    Number.isInteger(amount) && amount > 0 && amount <= 1000000;
  if (!ok) return res.status(400).json({ error: 'invalid' });
  const list = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  list.push({ service, variant, city: city.trim(), amount });
  fs.writeFileSync(FILE, JSON.stringify(list, null, 2));
  res.status(201).json({ ok: true });
});
// Public board: totals only, never individual reports
app.get('/api/summary', (req, res) => {
  const list = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  res.json(services.map(s => {
    const extra = list.filter(r => r.service === s.id)
      .map(r => r.amount - s.variants[r.variant][1]).filter(x => x > 0);
    return { name: s.name, count: extra.length,
      average: extra.length ? Math.round(extra.reduce((a, b) => a + b) / extra.length) : 0 };
  }));
});

app.get('/api/haqfee/services', (req, res) => res.json(haqfeeServices));
app.get('/api/haqfee/guide', (req, res) => res.json(haqfeeGuide));
app.get('/api/haqfee/reports', (req, res) => {
  res.json(JSON.parse(fs.readFileSync(haqfeeReportsFile, 'utf8')));
});

app.post('/api/haqfee/reports', (req, res) => {
  const { serviceId, tierIndex, city, office, askedFee, who, note, language } = req.body || {};
  const service = haqfeeServices.find(item => item.id === serviceId);
  const tier = service && Number.isInteger(tierIndex) && tierIndex >= 0
    ? service.tiers[tierIndex]
    : null;
  const valid = tier &&
    haqfeeGuide.cities.includes(city) &&
    typeof office === 'string' && office.length <= 120 &&
    Number.isInteger(askedFee) && askedFee > 0 && askedFee <= 1000000 &&
    haqfeeGuide.whoAsked.some(item => item.id === who) &&
    typeof note === 'string' && note.length <= 500 &&
    (language === 'en' || language === 'ur');

  if (!valid) return res.status(400).json({ error: 'invalid' });

  const reports = JSON.parse(fs.readFileSync(haqfeeReportsFile, 'utf8'));
  let id;
  do {
    id = `HQF-${new Date().getFullYear()}-${randomInt(1000, 10000)}`;
  } while (reports.some(report => report.id === id));

  const report = {
    id,
    serviceId: service.id,
    tierName: tier.name.en,
    category: service.category,
    city,
    office: office.trim() || 'Public Office',
    officialFee: tier.fee,
    askedFee,
    extra: Math.max(0, askedFee - tier.fee),
    who,
    note: note.trim(),
    date: language === 'en' ? 'Just now' : 'ابھی',
    isSample: false
  };
  reports.unshift(report);
  fs.writeFileSync(haqfeeReportsFile, JSON.stringify(reports, null, 2));
  res.status(201).json({ report });
});

app.listen(process.env.PORT || 3000, () => console.log('Open http://localhost:' + (process.env.PORT || 3000)));
