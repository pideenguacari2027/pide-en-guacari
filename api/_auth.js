// Clave del panel: su huella (scrypt) vive en la base de datos privada, nunca en GitHub.
const crypto = require("crypto");
const { pipeline } = require("./_db");

const PARAMS = { N: 2 ** 15, r: 8, p: 1, maxmem: 2 ** 26 };
const huella = (clave, sal) => crypto.scryptSync(String(clave).normalize("NFC").slice(0, 200), Buffer.from(sal, "hex"), 32, PARAMS);

async function claveOk(dada) {
  if (!dada) return false;
  const real = process.env.ADMIN_CLAVE || "";
  if (real) {
    const a = crypto.createHash("sha256").update(String(dada)).digest();
    const b = crypto.createHash("sha256").update(real).digest();
    if (crypto.timingSafeEqual(a, b)) return true;
  }
  const [cfg] = await pipeline([["GET", "cfg:admin"]]);
  if (!cfg) return false;
  let c; try { c = JSON.parse(cfg); } catch { return false; }
  if (!c.sal || !c.huella) return false;
  return crypto.timingSafeEqual(huella(dada, c.sal), Buffer.from(c.huella, "hex"));
}

async function guardarClave(nueva) {
  const sal = crypto.randomBytes(16).toString("hex");
  await pipeline([["SET", "cfg:admin", JSON.stringify({ sal, huella: huella(nueva, sal).toString("hex") })]]);
}

async function exigirClave(req, res) {
  if (await claveOk(req.headers["x-clave"])) return true;
  await new Promise(r => setTimeout(r, 600));
  res.status(401).json({ error: "Clave incorrecta." });
  return false;
}

module.exports = { claveOk, guardarClave, exigirClave };
