// 執行：node test.js
const assert = require('assert');
const u = require('./converter.js');
const get = (chain, unit, input, id) => { const r = u.convert(chain, unit, input); assert.ok(r.ok, JSON.stringify(r)); return r.results.find((x) => x.id === id).value; };
let n = 0; const eq = (a, b) => { assert.strictEqual(a, b); n++; };

eq(get('btc', 'btc', '1', 'sat'), '100000000');
eq(get('btc', 'sat', '1', 'btc'), '0.00000001');
eq(get('btc', 'sat', '123456789', 'btc'), '1.23456789');
eq(get('btc', 'btc', '0.1', 'sat'), '10000000');
eq(get('btc', 'btc', '21000000', 'sat'), '2100000000000000');
eq(get('btc', 'btc', '0.30000000', 'sat'), '30000000');
eq(get('eth', 'eth', '1', 'wei'), '1000000000000000000');
eq(get('eth', 'eth', '1', 'gwei'), '1000000000');
eq(get('eth', 'gwei', '1', 'wei'), '1000000000');
eq(get('eth', 'wei', '1', 'eth'), '0.000000000000000001');
eq(get('eth', 'wei', '123456789012345678901', 'eth'), '123.456789012345678901');
eq(get('eth', 'gwei', '25.5', 'eth'), '0.0000000255');
eq(get('eth', 'eth', '0.1', 'wei'), '100000000000000000'); // 0.1 + 0.2 類浮點誤差不會出現
eq(get('sol', 'sol', '1', 'lamports'), '1000000000');
eq(get('sol', 'lamports', '5000', 'sol'), '0.000005');
eq(get('sol', 'sol', '1.000000001', 'lamports'), '1000000001');
eq(get('btc', 'btc', '1,234.5', 'sat'), '123450000000');
eq(get('eth', 'wei', '1e18', 'eth'), '1');
eq(get('eth', 'eth', '.5', 'gwei'), '500000000');
eq(get('btc', 'btc', '0', 'sat'), '0');

const bad = (chain, unit, input) => { const r = u.convert(chain, unit, input); assert.strictEqual(r.ok, false, input + ' 應被拒絕'); n++; };
bad('btc', 'sat', '1.5');
bad('btc', 'btc', '0.000000001');
bad('eth', 'wei', '1.1');
bad('sol', 'lamports', '0.5');
bad('btc', 'btc', '-1');
bad('btc', 'btc', 'abc');
bad('btc', 'btc', '1.2.3');
bad('btc', 'btc', '');
assert.throws(() => u.convert('doge', 'doge', '1')); n++;
assert.strictEqual(u.convert('btc', 'btc', '1234567.891').results[0].display, '1,234,567.891'); n++;
console.log('全部通過：' + n + ' 項');
