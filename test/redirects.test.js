const test = require('node:test');
const assert = require('node:assert');
const { match } = require('../redirects.js');

test('matches exact, similar and unmatched URLs', () => {
  const out = match(['/about.html', '/seo-audit-service', '/zzz'], ['/about/', '/services/seo-audit/', '/contact/']);
  assert.deepEqual(out.map((r) => r.confidence), ['exact path', 'check', 'no match']);
  assert.equal(out[1].to, '/services/seo-audit/');
});
