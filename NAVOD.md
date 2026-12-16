# Návod pro nového správce webu Altamira

Ahoj! Tady je všechno, co potřebuješ, abys mohl web spravovat.

## 1. Jak web funguje (v kostce)

| Co | Kde | Cena |
|---|---|---|
| Web (soubory) | GitHub, repozitář `Bobik1190/altamira-kosmonosy` | zdarma |
| Zobrazování webu | GitHub Pages | zdarma |
| Doména `altamirakosmonosy.cz` | registrátor **WEDOS** (client.wedos.com) | 193,60 Kč / rok, platí se v prosinci |
| DNS záznamy | WEDOS → DNS | v ceně domény |
| E-mail | `altamira.kosmonosy@gmail.com` (doména žádný e-mail nemá) | zdarma |

Starý hosting u Active24 končí 4. 1. 2027 a už se neplatí.

**Změna webu = změna souboru v GitHubu.** Po uložení (commit + push do `main`) se web sám aktualizuje do 1–5 minut.

## 2. První kroky

1. Založ si účet na https://github.com (pokud ho nemáš) a pošli své uživatelské jméno správci repa.
2. Přijmi pozvánku do repozitáře (přijde e-mailem, nebo na https://github.com/notifications).
3. Nainstaluj si:
   - **Git** – https://git-scm.com
   - **Codex** (aplikace, CLI nebo rozšíření do VS Code) – https://developers.openai.com/codex
   - volitelně **VS Code** – https://code.visualstudio.com
4. Stáhni si repo:
   ```bash
   git clone https://github.com/Bobik1190/altamira-kosmonosy.git
   cd altamira-kosmonosy
   ```
5. Otevři složku v Codexu a vlož mu celý text ze souboru **`PROMPT_PRO_CODEX.md`**. Codex si projde projekt, zkontroluje role (skills) a nastaví se.

## 3. Jak udělat změnu

**S Codexem (doporučeno):** napiš mu česky, co chceš, např.:
- `$web-dev Přidej na stránku Akce novou akci: Čarodějnice 30. 4. 2027 od 16:00.`
- `$web-design Úvodní stránka na mobilu má moc velký obrázek, oprav to.`
- `$security-gdpr Zkontroluj web podle GDPR a navrhni, co opravit.`

Pak zkontroluj, co změnil, a nech ho udělat commit a push.

**Ručně (malé opravy textu):** na github.com otevři soubor → ikona tužky → uprav → „Commit changes“.

**Lokální náhled před nahráním:**
```bash
python3 -m http.server 8000
```
a otevři http://localhost:8000

## 4. Co nikdy nemazat
- `CNAME` – říká GitHubu, že web běží na `www.altamirakosmonosy.cz`
- `.nojekyll` – vypíná zpracování stránek GitHubem (jinak by se rozbily)

## 5. Doména a DNS (WEDOS)
- Přihlášení: https://client.wedos.com (přístup ti předá původní správce).
- Každý rok v prosinci přijde výzva k platbě za prodloužení (cca 194 Kč). **Když se nezaplatí, web zmizí.**
- DNS záznamy (neměnit, pokud nevíš proč):

| Název | Typ | Hodnota |
|---|---|---|
| (prázdné) | A | 185.199.108.153 |
| (prázdné) | A | 185.199.109.153 |
| (prázdné) | A | 185.199.110.153 |
| (prázdné) | A | 185.199.111.153 |
| www | CNAME | bobik1190.github.io |

Pokud se repo někdy převede na jiný GitHub účet, změní se záznam `www CNAME` na `<novy-ucet>.github.io` a v GitHubu (Settings → Pages) je potřeba znovu zadat doménu.

## 6. Známé věci k opravě
1. **Přihláška do oddílu** nefunguje (byla to WordPress registrace). Udělat Google Formulář a přepojit na něj odkaz v menu.
2. **Cookies / GDPR:** web načítá Google Analytics (Google tag) bez souhlasu návštěvníka. Buď ho odstranit, nebo přidat cookie lištu.
3. **Instagram / Facebook feedy** se nenačítají. Nahradit obyčejným odkazem nebo vloženým příspěvkem.
4. Stránky `members/`, přihlášení, registrace – smazat z menu.

## 7. Zálohy
- Celý web je v gitu (každá změna jde vrátit).
- Záloha původní WordPress databáze (2026-12-16) je u původního správce, ne v repu (obsahuje osobní údaje).

## 8. Codex skills (role)
Najdeš je ve složce `.agents/skills/`. Pokud je Codex nevidí, viz sekci „Když Codex skills nenajde“ v `PROMPT_PRO_CODEX.md`.

Graphify (mapa projektu) je samostatný program v Pythonu a skill pro Codex si nainstaluje sám:
```bash
pip install graphifyy            # nebo: uv tool install graphifyy
graphify install --platform codex
```
Pak v Codexu stačí napsat `$graphify`.
