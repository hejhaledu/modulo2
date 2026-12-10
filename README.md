# Modulo – školní aplikace

Sada aplikací pro výuku a školní akce na ZŠ Šestajovice. Běží jako statický web na GitHub Pages, bez serveru a bez přihlašování. Vzhled a kostra jsou převzaté z CabiNetu 1.3 (žlutobílý styl).

Adresa: `https://hejhaledu.github.io/modulo2/` · verze 3.0 (10. 12. 2026)

## Struktura

```
index.html            rozcestník (sekce Grafika, Kancelář, Předměty, Soutěže)
shared/
  sesta.css           jediný zdroj vzhledu rozcestníku
  sesta-shell.js      společné chování (hlavička, nabídka aplikací, novinky, motiv…)
  apps.js             seznam aplikací a sekcí – název, popis, ikona, verze, „Co je nového“
  fonts/              písmo Inter
  logo-skoly.png      logo školy
rastr/index.html      Rastr – malování (id souborů „paint“ kvůli starším souborům)
vector/index.html     Vector – vektorová grafika
text/index.html       Text – textový editor
cells/index.html      Cells – tabulky
mind/index.html       Mind – myšlenkové mapy
chess/index.html      SestaChess – školní šachový turnaj (projekce: chess/#promitani)
```

## Nahrání na GitHub Pages

1. Obsah této složky patří do kořene repozitáře `hejhaledu/modulo2`.
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Při každé změně ve `shared/` zvyšte číslo `?v=3.0.0` v `index.html`.

Zkoušejte přes webový server (GitHub Pages nebo `python3 -m http.server`), ne dvojklikem na soubor.

## Aplikace

Všechny aplikace jsou samostatné jednosouborové HTML se stejným vzhledem. Klik na logo vrací na rozcestník bez dotazu, rozpracovaná práce se drží v prohlížeči a po návratu se obnoví. Noční režim sdílí rozcestník i aplikace (klíč `modulo-theme`).

Soubory `.json` mají stejnou obálku jako v CabiNetu (`sestaapp`, `verze`, `vytvoreno`, `nazev`, `data`), takže dřívější uložené práce jdou otevřít.

### SestaChess

Turnaj se ukládá v prohlížeči po každé změně (`localStorage`, klíč `sestachess:turnaj`). Zálohy JSON a interní TXT (čitelná část + datový blok s kontrolním součtem) obnoví turnaj včetně rozehraného kola. Okno projekce dostává jen veřejný výřez dat (klíč `sestachess:projekce`, BroadcastChannel `sestachess`) – nikdy nasazení. Jádro (párování, pořadí, zálohy) je první `<script>` v `chess/index.html`.

## Jak přidat aplikaci

1. Vytvořte složku, např. `nazev/index.html`.
2. Přidejte záznam do `shared/apps.js` (`section`: `grafika`, `kancelar`, `predmety` nebo `souteze`).
3. Logo v hlavičce aplikace odkazuje na `../`.
