// Notificaciones del navegador (web push) solo para el administrador.
// Las claves VAPID se crean solas en el servidor la primera vez y se guardan en la base de datos privada.
const crypto = require("crypto");
const webpush = require("web-push");
const { pipeline } = require("./_db");

const SUJETO = "https://pide-en-guacari.vercel.app";

async function clavesVapid() {
  const [v] = await pipeline([["GET", "cfg:vapid"]]);
  if (v) { try { return JSON.parse(v); } catch {} }
  const k = webpush.generateVAPIDKeys();
  const [ok] = await pipeline([["SET", "cfg:vapid", JSON.stringify(k), "NX"]]);
  if (ok === "OK") return k;
  const [v2] = await pipeline([["GET", "cfg:vapid"]]);
  return JSON.parse(v2);
}

const idSub = endpoint => crypto.createHash("sha1").update(String(endpoint)).digest("hex");

async function guardarSuscripcion(sub) {
  if (!sub || typeof sub.endpoint !== "string" || !/^https:\/\//.test(sub.endpoint) || !sub.keys || !sub.keys.p256dh || !sub.keys.auth) throw new Error("suscripción inválida");
  const limpia = { endpoint: sub.endpoint.slice(0, 1000), keys: { p256dh: String(sub.keys.p256dh).slice(0, 200), auth: String(sub.keys.auth).slice(0, 100) } };
  await pipeline([["HSET", "cfg:subs", idSub(limpia.endpoint), JSON.stringify(limpia)]]);
}

// Envía a todos los dispositivos del administrador. vapidJson y subsArr pueden venir ya leídos de la base.
async function enviarATodos(titulo, texto, vapidJson, subsArr) {
  let vapid = null;
  try { vapid = vapidJson ? JSON.parse(vapidJson) : null; } catch {}
  let subs = subsArr;
  if (!vapid || !subs) {
    const [v, s] = await pipeline([["GET", "cfg:vapid"], ["HGETALL", "cfg:subs"]]);
    if (!v) return 0;
    vapid = JSON.parse(v); subs = s;
  }
  if (!subs || !subs.length) return 0;
  webpush.setVapidDetails(SUJETO, vapid.publicKey, vapid.privateKey);
  const carga = JSON.stringify({ titulo, texto, url: "/admin.html" });
  let enviados = 0;
  const borrar = [];
  const tareas = [];
  for (let i = 0; i < subs.length; i += 2) {
    const id = subs[i]; let sub; try { sub = JSON.parse(subs[i + 1]); } catch { continue; }
    tareas.push(webpush.sendNotification(sub, carga, { TTL: 60 * 60 * 24, urgency: "high", timeout: 4000 })
      .then(() => { enviados++; })
      .catch(e => { if (e && (e.statusCode === 404 || e.statusCode === 410)) borrar.push(id); }));
  }
  await Promise.all(tareas);
  if (borrar.length) await pipeline([["HDEL", "cfg:subs", ...borrar]]).catch(() => {});
  return enviados;
}

module.exports = { clavesVapid, guardarSuscripcion, enviarATodos };
