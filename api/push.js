// Activar y probar las notificaciones del administrador (requiere la clave del panel).
const { listo, pipeline } = require("./_db");
const { exigirClave } = require("./_auth");
const { clavesVapid, guardarSuscripcion, enviarATodos } = require("./_push");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex");
  if (!listo()) { res.status(503).json({ error: "Falta la base de datos." }); return; }
  if (!(await exigirClave(req, res))) return;
  try {
    if (req.method === "GET") {
      const k = await clavesVapid();
      const [subs] = await pipeline([["HLEN", "cfg:subs"]]);
      res.status(200).json({ publicKey: k.publicKey, dispositivos: Number(subs || 0) });
      return;
    }
    let b = req.body;
    if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = null; } }
    if (!b) { res.status(400).json({ error: "Falta información." }); return; }
    if (b.accion === "suscribir") {
      await clavesVapid();
      await guardarSuscripcion(b.suscripcion);
      res.status(200).json({ ok: true });
    } else if (b.accion === "probar") {
      const n = await enviarATodos("Prueba de Pide en Guacarí", "¡Las notificaciones de pedidos están funcionando! 🎉");
      res.status(200).json({ ok: true, enviados: n });
    } else if (b.accion === "quitarTodos") {
      await pipeline([["DEL", "cfg:subs"]]);
      res.status(200).json({ ok: true });
    } else {
      res.status(400).json({ error: "Acción desconocida." });
    }
  } catch (e) {
    res.status(500).json({ error: "No se pudo completar." });
  }
};
