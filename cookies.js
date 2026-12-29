/* Cookie lišta (GDPR): Google Analytics se načte až po souhlasu.
   Volba se pamatuje v localStorage; změnit jde odkazem „Nastavení cookies“ v patičce. */
(function () {
  var GA_ID = "GT-K8FZXC5T";
  var KEY = "altamira-cookies"; // "ano" | "ne"

  function loadGA() {
    if (window.gtag) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", GA_ID);
  }

  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    var bar = document.getElementById("cookie-lista");
    if (bar) bar.remove();
    if (v === "ano") return loadGA();
    // odvolání souhlasu: smazat cookies _ga* a načíst stránku bez GA
    var host = location.hostname.replace(/^www\./, "");
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name.indexOf("_ga") !== 0) return;
      ["", "; domain=" + host, "; domain=." + host].forEach(function (d) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
      });
    });
    if (window.gtag) location.reload();
  }

  function showBar() {
    if (document.getElementById("cookie-lista")) return;
    var privacy = document.querySelector('a[href$="ochrana-osobnich-udaju/index.html"]');
    var bar = document.createElement("div");
    bar.id = "cookie-lista";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", "Souhlas s cookies");
    bar.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:640px;margin:0 auto;" +
      "background:#fff;color:#313131;border-radius:12px;box-shadow:0 4px 24px #0003;padding:16px 18px;" +
      "font:15px/1.45 system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:12px;align-items:center";
    bar.innerHTML =
      '<p style="margin:0;flex:1 1 280px">Rádi bychom používali analytické cookies (Google Analytics), ' +
      "abychom věděli, kolik lidí web navštěvuje. Bez vašeho souhlasu je nezapneme." +
      (privacy ? ' <a href="' + privacy.getAttribute("href") + '" style="color:inherit">Více informací</a>' : "") + "</p>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<button type="button" data-v="ne" style="padding:9px 16px;border-radius:8px;border:1px solid #313131;background:#fff;color:#313131;cursor:pointer;font:inherit">Odmítnout</button>' +
      '<button type="button" data-v="ano" style="padding:9px 16px;border-radius:8px;border:1px solid #313131;background:#313131;color:#fff;cursor:pointer;font:inherit">Přijmout</button>' +
      "</div>";
    bar.addEventListener("click", function (e) {
      var v = e.target.getAttribute && e.target.getAttribute("data-v");
      if (v) save(v);
    });
    document.body.appendChild(bar);
  }

  function addFooterLink() {
    var links = document.querySelectorAll("[data-cookie-nastaveni]");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function (e) { e.preventDefault(); showBar(); });
    }
    if (links.length) return;
    var footer = document.querySelector("footer");
    if (!footer) return;
    var p = document.createElement("p");
    p.style.cssText = "text-align:center;margin:8px 0;font-size:14px";
    var a = document.createElement("a");
    a.href = "#";
    a.textContent = "Nastavení cookies";
    a.addEventListener("click", function (e) { e.preventDefault(); showBar(); });
    p.appendChild(a);
    footer.appendChild(p);
  }

  var v = null;
  try { v = localStorage.getItem(KEY); } catch (e) {}
  if (v === "ano") loadGA();

  function init() {
    addFooterLink();
    if (v !== "ano" && v !== "ne") showBar();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
