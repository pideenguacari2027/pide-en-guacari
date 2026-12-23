// Lo más pedido y consultado de la semana (público, solo totales anónimos).
const { listo, pipeline, semanaCol } = require("./_db");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
  if (!listo()) { res.status(200).json({ items: [] }); return; }
  try {
    const [r] = await pipeline([["ZREVRANGE", `top:${semanaCol()}`, 0, 11, "WITHSCORES"]]);
    const items = [];
    for (let i = 0; i < (r || []).length; i += 2) {
      const [neg, item] = String(r[i]).split("|");
      items.push({ neg, item, puntos: Number(r[i + 1]) });
    }
    res.status(200).json({ semana: semanaCol(), items });
  } catch (e) {
    res.status(200).json({ items: [] });
  }
};
