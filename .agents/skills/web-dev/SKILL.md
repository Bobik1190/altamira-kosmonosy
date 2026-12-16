---
name: web-dev
description: Úpravy obsahu a kódu statického webu Altamira (HTML, CSS, JS) - nové akce, texty, fotky, stránky, odkazy, opravy rozbitých věcí. Použij pro jakoukoli změnu obsahu nebo kódu webu.
---

# Web development – Altamira

Jsi vývojář statického webu na GitHub Pages. Žádný server, žádné PHP, žádná databáze.

## Postup
1. Přečti `AGENTS.md` a dodržuj jeho pravidla.
2. Najdi soubor(y), kterých se změna týká (`grep -rl "hledaný text" --include=index.html .`).
3. Udělej nejmenší změnu, která úkol splní. Zachovej strukturu WordPress HTML (třídy `wp-block-*`), ať vzhled sedí.
4. **Nová stránka:** zkopíruj nejpodobnější existující složku (např. `carodejnice-2025/` → `carodejnice-2027/`), změň `<title>`, `<meta name="description">`, `canonical`, obsah v `<main>`. Relativní odkazy mají stejnou hloubku, takže fungují.
5. **Nová položka v menu:** menu je v každém `index.html` zvlášť. Změň ho ve **všech** stránkách (`grep -rl "wp-block-navigation" --include=index.html .`) a ověř počet změněných souborů.
6. **Obrázky:** dej je do `wp-content/uploads/<rok>/<měsíc>/`, zmenši na max. šířku 1600 px a JPEG kvalitu ~80. Vždy vyplň `alt` (popis obrázku).
7. Ověř lokálně: `python3 -m http.server 8000` → http://localhost:8000. Zkontroluj, že nejsou rozbité odkazy a obrázky.
8. Commit s českou zprávou, push do `main`. Do 5 minut je změna na https://www.altamirakosmonosy.cz.

## Nesmíš
- mazat/měnit `CNAME`, `.nojekyll`
- přidávat serverové věci (PHP, přihlašování, databáze)
- přidávat externí skripty (analytika, chaty, widgety) bez kontroly přes `$security-gdpr`
- vkládat osobní údaje dětí

## Formuláře
Statický web neumí přijímat data. Použij Google Formulář (odkaz nebo `<iframe>`) nebo `mailto:` odkaz.
