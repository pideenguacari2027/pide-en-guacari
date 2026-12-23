// Recibe eventos anónimos de la página: pedidos enviados y productos o negocios consultados.
// No guarda nombres, teléfonos ni direcciones de los clientes.
const { listo, pipeline, hoyCol, semanaCol, limpio, idOk } = require("./_db");

module.exports = async (req, res) => {
  if (req.method !== "POST") { res.status(405).json({ ok: false }); return; }
  if (!listo()) { res.status(503).json({ ok: false, error: "sin base de datos" }); return; }
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = null; } }
  if (!b || typeof b !== "object" || !idOk(b.neg)) { res.status(400).json({ ok: false }); return; }

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "x";
  const min = Math.floor(Date.now() / 60000);
  const sem = semanaCol(), dia = hoyCol(), neg = b.neg;
  const VIDA = 60 * 60 * 24 * 400; // las estadísticas semanales y diarias se guardan unos 13 meses

  try {
    const [n] = await pipeline([["INCR", `rl:${ip}:${min}`], ["EXPIRE", `rl:${ip}:${min}`, 120]]);
    if (n > 40) { res.status(429).json({ ok: false }); return; }

    const cmds = [];
    if (b.tipo === "pedido") {
      const items = (Array.isArray(b.items) ? b.items : []).slice(0, 40)
        .filter(it => it && idOk(it.k))
        .map(it => ({ k: it.k, n: limpio(it.n), q: Math.max(1, Math.min(50, parseInt(it.q) || 1)), p: Math.max(0, Math.min(2000000, parseInt(it.p) || 0)) }));
      if (!items.length) { res.status(400).json({ ok: false }); return; }
      const total = items.reduce((s, it) => s + it.q * it.p, 0);
      const entrega = limpio(b.entrega, 30);
      const reg = { t: Date.now(), neg, items, total, entrega };
      cmds.push(
        ["LPUSH", "ped:lista", JSON.stringify(reg)], ["LTRIM", "ped:lista", 0, 999],
        ["INCR", "ped:total"],
        ["HINCRBY", "ped:n", neg, 1], ["HINCRBY", "ped:plata", neg, total],
        ["HINCRBY", `ped:dia:${dia}`, neg, 1], ["EXPIRE", `ped:dia:${dia}`, VIDA],
        ["HINCRBY", `ped:sem:${sem}`, neg, 1], ["EXPIRE", `ped:sem:${sem}`, VIDA],
        ["HINCRBY", `plata:sem:${sem}`, neg, total], ["EXPIRE", `plata:sem:${sem}`, VIDA]
      );
      for (const it of items) {
        const iid = it.k.split("~")[0];
        cmds.push(["ZINCRBY", `top:${sem}`, it.q * 5, `${neg}|${iid}`], ["HSET", "nombres", `${neg}|${iid}`, it.n.replace(/ \([^)]*\)$/, "")]);
      }
      cmds.push(["EXPIRE", `top:${sem}`, VIDA]);
    } else if (b.tipo === "vista" && idOk(b.item)) {
      cmds.push(["ZINCRBY", `top:${sem}`, 1, `${neg}|${b.item}`], ["EXPIRE", `top:${sem}`, VIDA],
        ["HINCRBY", `vis:prod:${sem}`, neg, 1], ["EXPIRE", `vis:prod:${sem}`, VIDA]);
    } else if (b.tipo === "negocio") {
      cmds.push(["HINCRBY", `vis:neg:${sem}`, neg, 1], ["EXPIRE", `vis:neg:${sem}`, VIDA]);
    } else { res.status(400).json({ ok: false }); return; }

    await pipeline(cmds);
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false });
  }
};
