// Recibe eventos de la página: pedidos enviados, productos o negocios consultados y mandados.
// No guarda nombres, teléfonos ni direcciones de los clientes: los datos de un domicilio
// de Pide en Guacarí solo viajan en la notificación al administrador.
const { listo, pipeline, hoyCol, semanaCol, limpio, idOk } = require("./_db");
const { enviarATodos } = require("./_push");

// Aviso al celular del administrador con la app ntfy (tema secreto en la variable NTFY_TEMA de Vercel).
const NOMBRES = { glampa: "Glampa", barrilazo: "El Barrilazo", aylicores: "A&L Licores 24/7", salchisonic: "Salchi Sonic", ragnar: "Ragnar Store", pide: "Pide en Guacarí" };
const cop = n => "$" + Math.round(n || 0).toLocaleString("es-CO");
const hoyTxt = (hoy, cosa) => hoy === 1 ? `Hoy va 1 ${cosa}` : `Hoy van ${hoy} ${cosa}s`;
function mensaje(a, hoy) {
  const neg = NOMBRES[a.neg] || a.neg;
  const plata = cop(a.total);
  if (a.dom) {
    const d = a.dom;
    const total = a.total + d.costo;
    let t = `${d.nombre} · ${d.dir} · Cel ${d.cel} · ${a.unidades} ${a.unidades === 1 ? "producto" : "productos"}: ${plata}`;
    t += d.costo ? ` + domicilio ${cop(d.costo)} = ${cop(total)}` : " · domicilio incluido en el plan";
    t += ` · Pago: ${d.pago}${d.paga ? `, paga con ${cop(d.paga)}` : ""}`;
    if (d.pago === "Efectivo" && d.paga > total) {
      const v = d.paga - total;
      t += ` · Pide en ${neg} ${cop(v)} de vueltas · Cobra ${cop(d.paga)} · Le devuelves a ${neg} ${cop(a.total + v)}${d.costo ? ` · Tu domicilio: ${cop(d.costo)}` : ""}`;
    } else if (d.pago === "Efectivo") {
      t += ` · Cobra ${cop(total)} · Le das a ${neg} ${cop(a.total)}${d.costo ? ` · Tu domicilio: ${cop(d.costo)}` : ""}`;
    } else {
      t += ` · Los productos se pagan al negocio${d.costo ? ` · Tú cobras solo el domicilio: ${cop(d.costo)}` : ""}`;
    }
    t += `. ${hoyTxt(hoy, "pedido")}.`;
    return { titulo: `🛵 Tienes un domicilio de ${neg}`, texto: t };
  }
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
  const sem = semanaCol(), dia = hoyCol(), mes = dia.slice(0, 7), neg = b.neg;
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
      let dom = null;
      if (b.dom && typeof b.dom === "object") {
        dom = { nombre: limpio(b.dom.nombre, 60), dir: limpio(b.dom.dir, 140), cel: limpio(b.dom.cel, 20), costo: Math.max(0, Math.min(50000, parseInt(b.dom.costo) || 0)), pago: limpio(b.dom.pago, 20), paga: Math.max(0, Math.min(5000000, parseInt(b.dom.paga) || 0)) };
        if (!dom.dir || !dom.cel) dom = null;
      }
      const reg = { t: Date.now(), neg, items, total, entrega, dom: Boolean(dom) };
      aviso = { neg, total, dom, unidades: items.reduce((s, it) => s + it.q, 0), idx: cmds.length };
      cmds.push(["INCR", `ped:hoy:${dia}`], ["EXPIRE", `ped:hoy:${dia}`, VIDA], ["GET", "cfg:ntfy"], ["GET", "cfg:vapid"], ["HGETALL", "cfg:subs"]);
      cmds.push(
        ["LPUSH", "ped:lista", JSON.stringify(reg)], ["LTRIM", "ped:lista", 0, 999],
        ["INCR", "ped:total"],
        ["HINCRBY", "ped:n", neg, 1], ["HINCRBY", "ped:plata", neg, total],
        ["HINCRBY", `ped:dia:${dia}`, neg, 1], ["EXPIRE", `ped:dia:${dia}`, VIDA],
        ["HINCRBY", `ped:sem:${sem}`, neg, 1], ["EXPIRE", `ped:sem:${sem}`, VIDA],
        ["HINCRBY", `plata:sem:${sem}`, neg, total], ["EXPIRE", `plata:sem:${sem}`, VIDA]
      );
      if (dom) cmds.push(["HINCRBY", `dom:mes:${mes}`, neg, 1], ["EXPIRE", `dom:mes:${mes}`, VIDA]);
      for (const it of items) {
        const iid = it.k.split("~")[0];
        cmds.push(["ZINCRBY", `top:${sem}`, it.q * 5, `${neg}|${iid}`], ["HSET", "nombres", `${neg}|${iid}`, it.n.replace(/ \([^)]*\)$/, "")]);
      }
      cmds.push(["EXPIRE", `top:${sem}`, VIDA]);
    } else if (b.tipo === "mandado") {
      const m = { servicio: limpio(b.servicio, 40), desde: limpio(b.desde, 140), hasta: limpio(b.hasta, 140), detalle: limpio(b.detalle, 200), nombre: limpio(b.nombre, 60), cel: limpio(b.cel, 20), pago: limpio(b.pago, 20), paga: Math.max(0, Math.min(5000000, parseInt(b.paga) || 0)) };
      if (!m.desde || !m.hasta || !m.cel) { res.status(400).json({ ok: false }); return; }
      aviso = { mandado: m, idx: cmds.length };
      cmds.push(["INCR", `mand:hoy:${dia}`], ["EXPIRE", `mand:hoy:${dia}`, VIDA], ["GET", "cfg:ntfy"], ["GET", "cfg:vapid"], ["HGETALL", "cfg:subs"],
        ["INCR", `mand:mes:${mes}`], ["EXPIRE", `mand:mes:${mes}`, VIDA], ["INCR", "mand:total"]);
    } else if (b.tipo === "vista" && idOk(b.item)) {
      cmds.push(["ZINCRBY", `top:${sem}`, 1, `${neg}|${b.item}`], ["EXPIRE", `top:${sem}`, VIDA],
        ["HINCRBY", `vis:prod:${sem}`, neg, 1], ["EXPIRE", `vis:prod:${sem}`, VIDA]);
    } else if (b.tipo === "negocio") {
      cmds.push(["HINCRBY", `vis:neg:${sem}`, neg, 1], ["EXPIRE", `vis:neg:${sem}`, VIDA]);
    } else { res.status(400).json({ ok: false }); return; }

    const r = await pipeline(cmds);
    if (aviso) {
      const hoy = r[aviso.idx];
      const m = aviso.mandado ? {
        titulo: `🛵 Te pidieron un domiciliario: ${aviso.mandado.servicio}`,
        texto: `${aviso.mandado.nombre} · Cel ${aviso.mandado.cel} · Recoger en: ${aviso.mandado.desde} → Llevar a: ${aviso.mandado.hasta}${aviso.mandado.detalle ? ` · ${aviso.mandado.detalle}` : ""} · Pago: ${aviso.mandado.pago}${aviso.mandado.paga ? `, paga con ${cop(aviso.mandado.paga)}` : ""}. ${hoyTxt(hoy, "mandado")}.`
      } : mensaje(aviso, hoy);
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
