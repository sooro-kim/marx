// Marx's models, shared by the Model page, the games, and the Examination.
// Each is a stated version of an argument in Hunt & Lautzenheiser, ch. 9, pp. 202–246.
// Values are measured in hours of socially necessary (abstract) labour.
//
// 1. THE WORKING DAY (Hunt pp. 216–221).
//    The value of a day's labour power = the hours needed to produce the worker's daily subsistence: n.
//    The working day lasts d hours. Necessary labour = n, surplus labour = d − n.
//    Value of one worker's daily product = c (means of production used up) + d (new value added).
//    v = n, s = d − n, rate of surplus value e = s / v. Hunt's example: n = 4, d = 10, e = 6/4 = 1.5.
//
// 2. THE RATE OF PROFIT (Hunt pp. 236–237).
//    r = s / (c + v) = e / (k + 1), where k = c / v is the organic composition of capital.
//
// 3. THE TRANSFORMATION OF VALUES INTO PRICES OF PRODUCTION (Hunt pp. 227–231, Tables 9.1 and 9.2).
//    Marx's five industries, each with a total capital of 100 (c + v), of which only cu of c is used up.
//    Cost of production = cu + v; value = cu + v + s; rate of profit at values = s / (c + v).
//    The average rate R = Σs / Σ(c + v) = 110 / 500 = 22%.
//    Price of production = cost of production + R × (c + v). Deviation = price − value.
//    Marx's three conditions: equal profit rates; Σ prices = Σ values (422); Σ profit = Σ surplus value (110).
//
// 4. THE TWO DEPARTMENTS (Hunt pp. 239–240; Marx's own numbers from Capital, vol. II, ch. 20).
//    Department I makes means of production, Department II makes consumer goods.
//    Simple reproduction (all surplus value consumed): balance needs  vI + sI = cII.
//    Marx's schema: I: 4000c + 1000v + 1000s = 6000;  II: 2000c + 500v + 500s = 3000.
//    In general, with a share a of each department's surplus value accumulated (all into constant capital):
//      demand for Dept I output  = cI + cII + a·(sI + sII)
//      demand for Dept II output = vI + vII + (1 − a)·(sI + sII)

window.Econ = (function () {
  // ---------- 1. the working day ----------
  function day({ n, d, c = 0 }) {
    const v = n, s = Math.max(0, d - n);
    return { v, s, e: v ? s / v : 0, value: c + d, newValue: d, necessary: Math.min(n, d), surplus: s };
  }

  // ---------- 2. the rate of profit ----------
  const rateOfProfit = (c, v, s) => s / (c + v);
  const fromRatios = (e, k) => e / (k + 1);      // e = s/v, k = c/v

  // ---------- 3. the transformation ----------
  const MARX_TABLE = [
    { name: "I",   c: 80, v: 20, cu: 50, s: 20 },
    { name: "II",  c: 70, v: 30, cu: 51, s: 30 },
    { name: "III", c: 60, v: 40, cu: 51, s: 40 },
    { name: "IV",  c: 85, v: 15, cu: 40, s: 15 },
    { name: "V",   c: 95, v: 5,  cu: 10, s: 5 },
  ];
  function transform(rows = MARX_TABLE) {
    const K = rows.reduce((a, r) => a + r.c + r.v, 0), S = rows.reduce((a, r) => a + r.s, 0);
    const R = S / K;
    const out = rows.map(r => {
      const cost = r.cu + r.v, value = cost + r.s, ownRate = r.s / (r.c + r.v);
      const profit = R * (r.c + r.v), price = cost + profit;
      return Object.assign({}, r, { cost, value, ownRate, profit, price, deviation: price - value, k: r.c / r.v });
    });
    const sum = f => out.reduce((a, r) => a + r[f], 0);
    return { rows: out, R, totals: { capital: K, s: S, cost: sum("cost"), value: sum("value"), price: sum("price"), profit: sum("profit"), deviation: sum("deviation") } };
  }

  // ---------- 4. the two departments ----------
  const SCHEMA = { I: { c: 4000, v: 1000, s: 1000 }, II: { c: 2000, v: 500, s: 500 } };
  function departments(I = SCHEMA.I, II = SCHEMA.II, a = 0) {
    const outI = I.c + I.v + I.s, outII = II.c + II.v + II.s;
    const S = I.s + II.s;
    const demandI = I.c + II.c + a * S, demandII = I.v + II.v + (1 - a) * S;
    return { outI, outII, demandI, demandII, gapI: demandI - outI, gapII: demandII - outII,
             simpleBalanced: Math.abs(I.v + I.s - II.c) < 1e-9 };
  }

  // ---------- a small line chart, shared by pages ----------
  // series: [{ points: [[x, y], …], color, label, dash }]
  const GRID = "#3b3b44", TEXT = "#bab4ae", ACC = "#e5574b";
  function lineSVG(series, o = {}) {
    const W = o.width || 640, H = o.height || 300, padL = o.padL || 52, padB = 40, padT = 18, padR = 18;
    const xs = series.flatMap(s => s.points.map(p => p[0])), ys = series.flatMap(s => s.points.map(p => p[1]));
    const x0 = o.xmin ?? Math.min(...xs), x1 = o.xmax ?? Math.max(...xs);
    const y0 = o.ymin ?? Math.min(0, ...ys), y1 = o.ymax ?? Math.max(...ys) * 1.08;
    const X = v => padL + (v - x0) / (x1 - x0 || 1) * (W - padL - padR);
    const Y = v => H - padB - (v - y0) / (y1 - y0 || 1) * (H - padB - padT);
    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.label || "chart"}">`;
    const yt = o.yticks || 4;
    for (let i = 0; i <= yt; i++) {
      const v = y0 + (y1 - y0) * i / yt;
      s += `<line x1="${padL}" x2="${W - padR}" y1="${Y(v)}" y2="${Y(v)}" stroke="${GRID}"/>
            <text x="${padL - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="12" fill="${TEXT}">${(o.yfmt || (v => +v.toFixed(2)))(v)}</text>`;
    }
    (o.xticksAt || []).forEach(v => {
      s += `<text x="${X(v)}" y="${H - padB + 18}" text-anchor="middle" font-size="12" fill="${TEXT}">${(o.xfmt || (v => v))(v)}</text>`;
    });
    if (o.xlabel) s += `<text x="${(padL + W - padR) / 2}" y="${H - 4}" text-anchor="middle" font-size="12" fill="${TEXT}">${o.xlabel}</text>`;
    if (o.ylabel) s += `<text x="12" y="${(padT + H - padB) / 2}" text-anchor="middle" font-size="12" fill="${TEXT}" transform="rotate(-90 12 ${(padT + H - padB) / 2})">${o.ylabel}</text>`;
    (o.hbands || []).forEach(b => {
      s += `<rect x="${padL}" width="${W - padL - padR}" y="${Y(b.y1)}" height="${Math.max(0, Y(b.y0) - Y(b.y1))}" fill="${b.color}" opacity="${b.opacity ?? .12}"/>`;
    });
    (o.vlines || []).forEach(v => {
      s += `<line x1="${X(v.x)}" x2="${X(v.x)}" y1="${padT}" y2="${H - padB}" stroke="${v.color || ACC}" stroke-dasharray="5 4"/>`;
      if (v.label) s += `<text x="${X(v.x) + 5}" y="${padT + 12}" font-size="12" fill="${v.color || ACC}">${v.label}</text>`;
    });
    series.forEach(sr => {
      s += `<polyline fill="none" stroke="${sr.color}" stroke-width="${sr.width || 2.5}" ${sr.dash ? `stroke-dasharray="${sr.dash}"` : ""}
              points="${sr.points.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(" ")}"/>`;
      if (sr.label) { const p = sr.points[sr.points.length - 1]; s += `<text x="${X(p[0]) - 4}" y="${Y(p[1]) - 8}" text-anchor="end" font-size="12" fill="${sr.color}">${sr.label}</text>`; }
    });
    (o.dots || []).forEach(d => { s += `<circle cx="${X(d.x)}" cy="${Y(d.y)}" r="${d.r || 5}" fill="${d.color || ACC}"/>`; });
    return s + "</svg>";
  }

  const fmt = (v, d = 0) => Number(v).toLocaleString("en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];

  return { day, rateOfProfit, fromRatios, MARX_TABLE, transform, SCHEMA, departments, lineSVG, fmt, rnd, pick };
})();
