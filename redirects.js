#!/usr/bin/env node
'use strict';
const fs = require('node:fs');

const path = (u) => new URL(u, 'https://x.invalid').pathname.toLowerCase().replace(/\.(html?|php|aspx?)$/, '').replace(/\/+$/, '');
const words = (p) => new Set(p.split(/[^\p{L}\p{N}]+/u).filter(Boolean));

function score(a, b) {
  const x = words(a), y = words(b);
  const shared = [...x].filter((w) => y.has(w)).length;
  return shared / (x.size + y.size - shared || 1);
}

function match(oldUrls, newUrls, min = 0.4) {
  return oldUrls.map((from) => {
    const p = path(from);
    let to = newUrls.find((n) => path(n) === p);
    if (to !== undefined) return { from, to, confidence: 'exact path' };
    const ranked = newUrls.map((n) => ({ n, s: score(p, path(n)) })).sort((a, b) => b.s - a.s);
    if (ranked[0]?.s >= min && ranked[0].s > (ranked[1]?.s ?? 0)) return { from, to: ranked[0].n, confidence: 'check' };
    return { from, to: '', confidence: 'no match' };
  });
}

module.exports = { match };
if (require.main === module) {
  const [a, b] = process.argv.slice(2);
  if (!b) { console.error('Usage: node redirects.js old.txt new.txt > map.csv'); process.exit(1); }
  const read = (f) => fs.readFileSync(f, 'utf8').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const q = (v) => `"${v.replace(/"/g, '""')}"`;
  try {
    const rows = match(read(a), read(b));
    console.log('old_url,new_url,confidence');
    rows.forEach((r) => console.log([r.from, r.to, r.confidence].map(q).join(',')));
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
