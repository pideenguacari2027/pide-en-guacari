// Recibe eventos anónimos de la página: pedidos enviados y productos o negocios consultados.
// No guarda nombres, teléfonos ni direcciones de los clientes.
const { listo, pipeline, hoyCol, semanaCol, limpio, idOk } = require("./_db");
const { enviarATodos } = require("./_push");

// Aviso al celular del administrador con la app ntfy (tema secreto en la variable NTFY_TEMA de Vercel).
function mensaje(a, hoy) {
  const nombres = { glampa: "Glampa", galante: "Galante" };
  const neg = nombres[a.neg] || a.neg;
  const plata = "$" + Math.round(a.total).toLocaleString("es-CO");
  return {
    titulo: `Nuevo pedido en ${neg}`,
    texto: `${a.unidades} ${a.unidades === 1 ? "producto" : "productos"} por ${plata}. ${hoy === 1 ? "Hoy va 1 pedido" : `Hoy van ${hoy} pedidos`} por Pide en Guacarí.`
  };
}

// Aviso opcional con la app ntfy (tema guardado en la base o en NTFY_TEMA).
async function notificar(m, temaDb) {
  const tema = process.env.NTFY_TEMA || temaDb;
  if (!tema || !/^[A-Za-z0-9_-]{8,64}$/.test(tema)) return;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 3000);
  try {
    await fetch(`https://ntfy.sh/${tema}?title=${encodeURIComponent(m.titulo)}&tags=shopping_cart&click=${encodeURIComponent("https://pide-en-guacari.vercel.app/admin.html")}`, {
      method: "POST", body: m.texto, signal: ctrl.signal
    });
  } catch (e) { /* si falla el aviso, el pedido igual queda guardado */ }
  clearTimeout(t);
}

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
    let aviso = null;
    if (b.tipo === "pedido") {
      const items = (Array.isArray(b.items) ? b.items : []).slice(0, 40)
        .filter(it => it && idOk(it.k))
        .map(it => ({ k: it.k, n: limpio(it.n), q: Math.max(1, Math.min(50, parseInt(it.q) || 1)), p: Math.max(0, Math.min(2000000, parseInt(it.p) || 0)) }));
      if (!items.length) { res.status(400).json({ ok: false }); return; }
      const total = items.reduce((s, it) => s + it.q * it.p, 0);
      const entrega = limpio(b.entrega, 30);
      const reg = { t: Date.now(), neg, items, total, entrega };
      aviso = { neg, total, unidades: items.reduce((s, it) => s + it.q, 0), idx: cmds.length };
      cmds.push(["INCR", `ped:hoy:${dia}`], ["EXPIRE", `ped:hoy:${dia}`, VIDA], ["GET", "cfg:ntfy"], ["GET", "cfg:vapid"], ["HGETALL", "cfg:subs"]);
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

    const r = await pipeline(cmds);
    if (aviso) {
      const m = mensaje(aviso, r[aviso.idx]);
      await Promise.all([
        notificar(m, r[aviso.idx + 2]),
        enviarATodos(m.titulo, m.texto, r[aviso.idx + 3], r[aviso.idx + 4]).catch(() => 0)
      ]);
    }
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false });
  }
};
