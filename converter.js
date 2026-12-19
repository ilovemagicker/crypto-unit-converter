// Crypto Unit Converter — 核心邏輯（瀏覽器與 Node 共用），使用 BigInt 精確換算
(function (root) {
  'use strict';
  const CHAINS = {
    btc: { name: 'Bitcoin', units: [ { id: 'btc', label: 'BTC', decimals: 8 }, { id: 'sat', label: 'satoshi（聰）', decimals: 0 } ] },
    eth: { name: 'Ethereum', units: [ { id: 'eth', label: 'ETH', decimals: 18 }, { id: 'gwei', label: 'gwei', decimals: 9 }, { id: 'wei', label: 'wei', decimals: 0 } ] },
    sol: { name: 'Solana', units: [ { id: 'sol', label: 'SOL', decimals: 9 }, { id: 'lamports', label: 'lamports', decimals: 0 } ] },
  };

  function findUnit(chainId, unitId) {
    const chain = CHAINS[chainId];
    if (!chain) throw new Error('未知的區塊鏈');
    const u = chain.units.find((x) => x.id === unitId);
    if (!u) throw new Error('未知的單位');
    return u;
  }

  // 把十進位字串轉成以「最小單位」計的 BigInt
  function parseAmount(str, decimals) {
    let s = String(str == null ? '' : str).trim().replace(/[,_\s]/g, '');
    if (!s) return { ok: false, error: '請輸入數量' };
    if (/^-/.test(s)) return { ok: false, error: '不支援負數' };
    if (/[eE]/.test(s)) {
      // 接受科學記號，轉成一般十進位
      const m = /^(\d+(?:\.\d*)?|\.\d+)[eE]([+-]?\d+)$/.exec(s);
      if (!m) return { ok: false, error: '格式不正確' };
      s = expandExp(m[1], parseInt(m[2], 10));
    }
    if (!/^(\d+(\.\d*)?|\.\d+)$/.test(s)) return { ok: false, error: '只能輸入數字與小數點' };
    let [intPart, fracPart = ''] = s.split('.');
    intPart = intPart || '0';
    if (fracPart.length > decimals) {
      const extra = fracPart.slice(decimals);
      if (/[^0]/.test(extra)) return { ok: false, error: '小數位數超過此單位的最小精度（最多 ' + decimals + ' 位小數）' };
      fracPart = fracPart.slice(0, decimals);
    }
    fracPart = fracPart.padEnd(decimals, '0');
    return { ok: true, value: BigInt(intPart + fracPart) };
  }

  function expandExp(mant, exp) {
    let [i, f = ''] = mant.split('.');
    let digits = i + f;
    let point = i.length + exp;
    if (point <= 0) return '0.' + '0'.repeat(-point) + digits;
    if (point >= digits.length) return digits + '0'.repeat(point - digits.length);
    return digits.slice(0, point) + '.' + digits.slice(point);
  }

  function formatAmount(value, decimals) {
    const neg = value < 0n;
    let s = (neg ? -value : value).toString().padStart(decimals + 1, '0');
    if (decimals === 0) return (neg ? '-' : '') + s;
    const intPart = s.slice(0, -decimals);
    let frac = s.slice(-decimals).replace(/0+$/, '');
    return (neg ? '-' : '') + intPart + (frac ? '.' + frac : '');
  }

  function addThousands(s) {
    const [i, f] = s.split('.');
    return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }

  // 回傳同一條鏈上所有單位的換算結果
  function convert(chainId, fromUnitId, input) {
    const from = findUnit(chainId, fromUnitId);
    const p = parseAmount(input, from.decimals);
    if (!p.ok) return p;
    const results = CHAINS[chainId].units.map((u) => {
      const v = formatAmount(p.value, u.decimals);
      return { id: u.id, label: u.label, value: v, display: addThousands(v) };
    });
    return { ok: true, results };
  }

  const api = { CHAINS, convert, parseAmount, formatAmount, addThousands };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.UnitConverter = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
