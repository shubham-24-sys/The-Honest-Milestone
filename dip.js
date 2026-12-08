module.exports = (req, res) => {
  const monthly = Number(req.query.monthly || 3000), drop = Number(req.query.drop || 22);
  if (!(monthly >= 100) || !(drop >= 1 && drop <= 90)) return res.status(400).json({ error: 'monthly >= 100 and drop 1–90' });
  const nav = 100 - drop;
  res.status(200).json({ monthly, dropPercent: drop, navBefore: 100, navDuring: nav,
    unitsBefore: +(monthly / 100).toFixed(2), unitsDuring: +(monthly / nav).toFixed(2) });
};
