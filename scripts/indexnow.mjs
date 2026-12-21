// Avisa a los buscadores compatibles con IndexNow (Bing, entre otros) de las
// URL publicadas. La clave es pública por diseño: el protocolo la verifica
// leyendo public/<clave>.txt en el propio dominio.
const HOST = "victorcazorla.com";
const KEY = "06cc3454f063bb2aa40e0f7bce67e844";

const sitemap = await fetch(`https://${HOST}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`sitemap: HTTP ${sitemap.status}`);
const urlList = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error("sitemap sin URL");

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
if (![200, 202].includes(response.status)) throw new Error(`IndexNow: HTTP ${response.status}`);
console.log(`IndexNow: ${urlList.length} URL enviadas (HTTP ${response.status})`);
