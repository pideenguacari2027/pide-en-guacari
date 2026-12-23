// Conexión a la base de datos (Upstash Redis creada desde Vercel > Storage).
// Vercel crea solas las variables de entorno al conectar la base de datos al proyecto.
const URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const listo = () => Boolean(URL && TOKEN);

async function pipeline(cmds) {
  const r = await fetch(`${URL}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmds)
  });
  if (!r.ok) throw new Error("db " + r.status);
  const out = await r.json();
  return out.map(x => x.result);
}

// Fecha y semana según la hora de Colombia (UTC-5)
function hoyCol(d = new Date()) {
  const c = new Date(d.getTime() - 5 * 3600 * 1000);
  return c.toISOString().slice(0, 10);
}
function semanaCol(d = new Date()) {
  const c = new Date(d.getTime() - 5 * 3600 * 1000);
  const t = new Date(Date.UTC(c.getUTCFullYear(), c.getUTCMonth(), c.getUTCDate()));
  const dia = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - dia);
  const ini = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const n = Math.ceil(((t - ini) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-S${String(n).padStart(2, "0")}`;
}
const limpio = (s, n = 60) => String(s ?? "").replace(/[\u0000-\u001f<>]/g, "").slice(0, n);
const idOk = s => /^[a-z0-9_~-]{1,40}$/i.test(String(s || ""));

module.exports = { listo, pipeline, hoyCol, semanaCol, limpio, idOk };
