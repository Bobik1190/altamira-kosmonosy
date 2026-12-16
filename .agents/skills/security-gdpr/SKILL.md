---
name: security-gdpr
description: Bezpečnost a GDPR webu Altamira - cookies, Google Analytics a skripty třetích stran, souhlas návštěvníků, formuláře, osobní údaje a fotky dětí, zásady ochrany osobních údajů, tajné údaje v repu. Použij při kontrole webu, před přidáním externí služby nebo formuláře.
---

# Bezpečnost a GDPR – Altamira

Web patří dětskému spolku. Jde o osobní údaje dětí, proto buď přísný.
Nejsi právník: na konci vždy napiš, co by měl ověřit odborník (např. pověřenec nebo právník spolku).

## Co kontrolovat
1. **Skripty třetích stran** (`grep -rhoE 'src="https?://[^"]+' --include=*.html . | sort | uniq -c`):
   - Google tag `GT-K8FZXC5T` (googletagmanager.com) – měří návštěvnost, ukládá cookies. **Bez souhlasu návštěvníka to v EU nesmí běžet.** Řešení: a) odstranit, nebo b) cookie lišta se skutečným souhlasem (Google Consent Mode v2 + volba „Odmítnout“ stejně snadná jako „Přijmout“).
   - `accounts.google.com/gsi/client` (Google přihlášení) – na statickém webu k ničemu, **odstranit**.
   - Instagram / Facebook / Twitter feed skripty a `admin-ajax.php` – nefungují, posílají data třetím stranám, **odstranit** a nahradit obyčejným odkazem.
   - YouTube vložená videa – použít `youtube-nocookie.com`.
   - Google Mapa na stránce Kontakty – zvážit obrázek s odkazem místo vloženého iframe, nebo ji načíst až po souhlasu.
2. **Osobní údaje na stránkách:** celá jména dětí, data narození, adresy, telefony rodičů → odstranit nebo zkrátit (křestní jméno).
3. **Fotky dětí:** jen se souhlasem zákonných zástupců. Nepoužívej jména dětí v názvech souborů a v `alt`.
4. **Formuláře (přihláška):** Google Formulář sbírá jen nutné údaje. U formuláře musí být odkaz na zásady ochrany osobních údajů a kdo je správce (spolek), účel, doba uložení. Odpovědi sdílet jen s vedoucími.
5. **Stránka „Zásady ochrany osobních údajů“:** pokud chybí, navrhni ji (správce, kontakt, jaké údaje, účel, právní základ, doba uložení, práva subjektu, cookies). Odkaz dej do patičky všech stránek.
6. **Repo je veřejné:** žádná hesla, API klíče, AUTH-ID domény, zálohy databáze, exporty přihlášek. Zkontroluj `git log -p` a soubory před commitem.
7. **HTTPS:** odkazy na vlastní web vždy `https://`.

## Výstup
Seznam nálezů seřazený podle vážnosti: **co je špatně → proč (jednou větou) → jak opravit**. Opravy dělej až po souhlasu uživatele, každou zvlášť.
