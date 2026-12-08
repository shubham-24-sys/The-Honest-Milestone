const fv = (p, r, m) => { const i = r / 12; return p * ((Math.pow(1 + i, m) - 1) / i) * (1 + i); };
const yrs = (p, r, g) => { let m = 0; while (fv(p, r, m) < g && m < 1200) m++; return m >= 1200 ? null : +(m / 12).toFixed(1); };
const RATES = { slower: 0.06, middle: 0.10, faster: 0.13 };

module.exports = (req, res) => {
  const monthly = Number(req.query.monthly || 3000), goal = Number(req.query.goal || 1000000);
  if (!(monthly >= 100 && monthly <= 1e6) || !(goal >= 1000 && goal <= 1e9))
    return res.status(400).json({ error: 'monthly must be 100–1000000 and goal 1000–1000000000' });
  const scenarios = {};
  for (const [k, r] of Object.entries(RATES))
    scenarios[k] = { annualReturn: r, yearsToGoal: yrs(monthly, r, goal),
      series: Array.from({ length: 21 }, (_, y) => Math.round(fv(monthly, r, y * 12))) };
  res.status(200).json({ monthly, goal, disclaimer: 'Educational simulation only. Not investment advice.', scenarios });
};
