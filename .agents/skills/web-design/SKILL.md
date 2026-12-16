---
name: web-design
description: Vzhled webu Altamira - barvy, písma, rozložení, mobilní zobrazení, obrázky, přístupnost (čitelnost, kontrast, alt texty). Použij při úpravách vzhledu nebo když něco špatně vypadá na mobilu.
---

# Web design – Altamira

Styl webu: přírodní, pravěk, experimentální archeologie, děti. Zelené listy, logo s mamutem, fotky ze skanzenu.
Drž se stávajícího vzhledu, nevymýšlej nový design, pokud o to uživatel výslovně nepožádá.

## Postup
1. Nejdřív se podívej, jak stránka vypadá teď: lokálně `python3 -m http.server 8000`, šířka 375 px (mobil) a 1280 px (počítač). Pokud umíš, udělej screenshot.
2. Styly jsou v `<style>` uvnitř každého `index.html` a v `wp-content/themes/`. Vlastní úpravy dej do **jednoho nového souboru** `assets/altamira.css` a připoj ho ve všech stránkách za ostatní styly (`<link rel="stylesheet" href="…/assets/altamira.css">` se správnou relativní cestou). Nepřepisuj WordPress CSS.
3. Barvy a písma ber z existujících CSS proměnných (`--wp--preset--color--*`, `--wp--preset--font-family--*`).
4. Po změně znovu zkontroluj mobil i počítač.

## Přístupnost (vždy)
- každý obrázek má smysluplný `alt` (dekorace `alt=""`)
- kontrast textu aspoň 4,5 : 1
- text čitelný na mobilu bez zoomu (min. 16 px)
- odkazy a tlačítka velké aspoň 44 × 44 px na dotyk
- nadpisy v pořadí (`h1` → `h2` → `h3`)

## Obrázky
- fotky max. 1600 px šířky, JPEG ~80 % nebo WebP
- `loading="lazy"` u obrázků pod první obrazovkou
- velké pozadí (hero) max. ~300 kB
