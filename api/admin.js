// Datos del panel de administración. Pide la clave guardada en Vercel como ADMIN_CLAVE.
const { listo, pipeline, hoyCol, semanaCol } = require("./_db");

const { exigirClave, guardarClave } = require("./_auth");
const obj = arr => { const o = {}; for (let i = 0; i < (arr || []).length; i += 2) o[arr[i]] = Number(arr[i + 1]); return o; };

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex");
  if (!listo()) { res.status(503).json({ error: "Falta conectar la base de datos en Vercel (Storage)." }); return; }
  if (!(await exigirClave(req, res))) return;

  if (req.method === "POST") {
    let b = req.body;
    if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = null; } }
    if (b && b.accion === "cambiarClave") {
      const nueva = String(b.nueva || "");
      if (nueva.length < 10 || nueva.length > 120) { res.status(400).json({ error: "La clave nueva debe tener entre 10 y 120 caracteres." }); return; }
      await guardarClave(nueva);
      res.status(200).json({ ok: true });
      return;
    }
    res.status(400).json({ error: "Acción desconocida." });
    return;
  }

  try {
    const sem = semanaCol();
    const dias = [];
    for (let i = 13; i >= 0; i--) dias.push(hoyCol(new Date(Date.now() - i * 86400000)));
    const cmds = [
      ["GET", "ped:total"], ["HGETALL", "ped:n"], ["HGETALL", "ped:plata"],
      ["HGETALL", `ped:sem:${sem}`], ["HGETALL", `plata:sem:${sem}`],
      ["HGETALL", `vis:neg:${sem}`], ["HGETALL", `vis:prod:${sem}`],
      ["ZREVRANGE", `top:${sem}`, 0, 9, "WITHSCORES"], ["HGETALL", "nombres"],
      ["LRANGE", "ped:lista", 0, 49],
      ["HGETALL", `dom:mes:${hoyCol().slice(0, 7)}`], ["GET", `mand:mes:${hoyCol().slice(0, 7)}`],
      ...dias.map(d => ["HGETALL", `ped:dia:${d}`])
    ];
    const r = await pipeline(cmds);
    const nombres = (() => { const o = {}; const a = r[8] || []; for (let i = 0; i < a.length; i += 2) o[a[i]] = a[i + 1]; return o; })();
    const top = [];
    for (let i = 0; i < (r[7] || []).length; i += 2) top.push({ clave: r[7][i], nombre: nombres[r[7][i]] || r[7][i], puntos: Number(r[7][i + 1]) });
    res.status(200).json({
      semana: sem,
      total: Number(r[0] || 0),
      pedidos: obj(r[1]), plata: obj(r[2]),
      pedidosSemana: obj(r[3]), plataSemana: obj(r[4]),
      visitasNegocio: obj(r[5]), consultasProducto: obj(r[6]),
      top,
      ultimos: (r[9] || []).map(s => { try { return JSON.parse(s); } catch { return null; } }).filter(Boolean),
      mes: hoyCol().slice(0, 7),
      domiciliosMes: obj(r[10]), mandadosMes: Number(r[11] || 0),
      dias: dias.map((d, i) => ({ dia: d, porNegocio: obj(r[12 + i]) }))
    });
  } catch (e) {
    res.status(500).json({ error: "No se pudo leer la base de datos." });
  }
};
