# Pravidla pro AI agenta (Codex) – web Altamira Kosmonosy

## O projektu
- Web dětského zájmového sdružení experimentální archeologie Altamira, Kosmonosy.
- Adresa: https://www.altamirakosmonosy.cz
- **Statický web** (čisté HTML, CSS, JS) na **GitHub Pages**. Žádný WordPress, žádné PHP, žádná databáze.
- Vznikl jako kopie původního WordPressu (16. 12. 2026). Proto má HTML hodně WordPress kódu (`wp-content/`, `wp-includes/`).
- Nasazení: každý `git push` do větve `main` se do pár minut sám objeví na webu.

## Pravidla
1. Odpovídej **česky**.
2. Než něco změníš, řekni krátce co a proč. Velké změny (mazání stránek, nový vzhled, nové služby třetích stran) nejdřív odsouhlas s uživatelem.
3. **Nikdy nemaž ani neměň** soubory `CNAME` a `.nojekyll`. Bez nich web na doméně přestane fungovat.
4. Nepřidávej nic, co potřebuje server (PHP, databázi, přihlašování). Formuláře řeš externě (např. Google Formulář).
5. Na webu jsou děti. Nikdy nezveřejňuj jejich celá jména, rodná čísla, adresy ani telefony rodičů. Fotky dětí jen se souhlasem rodičů.
6. Do repa nikdy nedávej hesla, API klíče ani přístupové kódy (repo je veřejné).
7. Odkazy mezi stránkami jsou relativní (`../kontakty/index.html`). Novou stránku dělej jako složku s `index.html` a zachovej stejnou hlavičku a menu jako ostatní stránky.
8. Po změně zkontroluj, že stránka jde otevřít lokálně: `python3 -m http.server 8000` a pak http://localhost:8000.
9. Změnu commitni se srozumitelnou českou zprávou.

## Struktura
- `index.html` – úvodní stránka
- `<stranka>/index.html` – podstránky (`o-nas`, `kontakty`, `akce`, `fotky`, `historie`, `aktuality`, `wiki/...`, festivaly)
- `wp-content/uploads/` – obrázky a fotky
- `wp-content/themes`, `wp-content/plugins`, `wp-includes` – styly a skripty z WordPressu (needitovat, pokud to není nutné)
- `.agents/skills/` – role a pomocníci pro Codex (viz níže)

## Známé problémy (k řešení)
- Menu „Přihláška do oddílu“ (`dotaznik/`), `members/`, odkazy na přihlášení a registraci **nefungují** (patřily k WordPress pluginu Ultimate Member). Náhrada: odkaz na Google Formulář.
- Web načítá **Google tag `GT-K8FZXC5T`** a skript Google přihlášení **bez souhlasu s cookies**. Z pohledu GDPR je potřeba to vyřešit (viz skill `security-gdpr`).
- Pluginy Instagram, Facebook a Twitter feed volají `wp-admin/admin-ajax.php`, který už neexistuje. Feedy se nenačtou.

## Skills (role)
Použij je napsáním `$nazev` v zadání:
- `$web-dev` – úpravy obsahu a kódu
- `$security-gdpr` – bezpečnost, cookies, GDPR, ochrana dětí
- `$web-design` – vzhled, mobil, přístupnost
- `$caveman` – odpovídej krátce a jednoduše
- `$ponytail` – dělej nejmenší možnou změnu, žádné zbytečnosti
- `$graphify` – udělej mapu (graf) celého projektu. Není v repu, instaluje se zvlášť: `pip install graphifyy && graphify install --platform codex`. Výstup `graphify-out/` necommituj.
