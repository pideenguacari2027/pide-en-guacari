// Enlace único para dejar configurados los avisos al celular (ntfy) sin tocar Vercel.
// Solo funciona con el código secreto cuya huella está en _config.js.
const crypto = require("crypto");
const CFG = require("./_config");
const { listo, pipeline } = require("./_db");

const pagina = (titulo, texto) => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${titulo}</title></head>
<body style="font:18px/1.5 system-ui,sans-serif;background:#fff8f1;color:#2a1408;display:grid;place-items:center;min-height:100vh;margin:0;padding:20px;text-align:center">
<div style="max-width:480px;background:#fff;border-radius:24px;padding:28px;box-shadow:0 8px 24px rgba(120,40,0,.15)"><h1 style="color:#ff5a1f;margin-top:0">${titulo}</h1><p>${texto}</p>
<p><a href="/admin.html" style="display:inline-block;background:#e6007e;color:#fff;border-radius:999px;padding:12px 22px;text-decoration:none;font-weight:800">Ir a mi panel</a></p></div></body></html>`;

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  const q = req.query || {};
  const token = String(q.codigo || "");
  const tema = String(q.tema || "");
  const ok = token && crypto.timingSafeEqual(crypto.createHash("sha256").update(token).digest(), Buffer.from(CFG.SETUP_HUELLA, "hex"));
  if (!ok) { await new Promise(r => setTimeout(r, 600)); res.status(401).send(pagina("Enlace no válido", "Este enlace de configuración no es correcto.")); return; }
  if (!listo()) { res.status(503).send(pagina("Falta la base de datos", "Conecta la base de datos Upstash al proyecto en Vercel y vuelve a abrir este enlace.")); return; }
  const sal = String(q.sal || ""), hu = String(q.huella || "");
  if (/^[0-9a-f]{32}$/.test(sal) && /^[0-9a-f]{64}$/.test(hu)) {
    const [ok2] = await pipeline([["SET", "cfg:admin", JSON.stringify({ sal, huella: hu }), "NX"]]);
    res.status(200).send(ok2 === "OK" ? pagina("Clave guardada ✅", "La clave del panel quedó guardada en la base de datos privada.") : pagina("Ya hay una clave", "La clave del panel ya estaba configurada. Para cambiarla, entra al panel y usa Cambiar clave."));
    return;
  }
  if (!/^[A-Za-z0-9_-]{12,64}$/.test(tema)) { res.status(400).send(pagina("Falta el tema", "El enlace no trae un tema de avisos válido.")); return; }
  try {
    await pipeline([["SET", "cfg:ntfy", tema]]);
    await fetch(`https://ntfy.sh/${tema}?title=${encodeURIComponent("Avisos activados")}&tags=tada`, { method: "POST", body: "Desde ahora te llega un aviso con cada pedido de Pide en Guacarí." }).catch(() => {});
    res.status(200).send(pagina("¡Listo! ✅", "Los avisos de pedidos quedaron configurados. Si ya tienes la app ntfy con tu tema, te acaba de llegar una notificación de prueba."));
  } catch (e) {
    res.status(500).send(pagina("No se pudo guardar", "Hubo un problema con la base de datos. Intenta de nuevo en un momento."));
  }
};
