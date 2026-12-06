# Modulo – školní aplikace

Sada aplikací pro výuku na ZŠ Šestajovice. Běží jako statický web na GitHub Pages, bez serveru a bez přihlašování. Vzhled a kostra jsou převzaté z CabiNetu 1.3 (žlutobílý styl).

## Struktura

```
index.html            rozcestník (sekce Grafika, Kancelář, Předměty)
shared/
  sesta.css           jediný zdroj vzhledu rozcestníku
  sesta-shell.js      společné chování (hlavička, nabídka aplikací, novinky, motiv…)
  apps.js             seznam aplikací a sekcí – název, popis, ikona, verze, „Co je nového“
  fonts/              písmo Inter
  logo-skoly.png      logo školy
rastr/index.html      Rastr – malování (id souborů „paint“ kvůli starším souborům)
vector/index.html     Vector – vektorová grafika
text/index.html       Text – textový editor
```

Připravované aplikace (v `apps.js` s `soon: true`): Cells – tabulky, Mind – myšlenkové mapy. Na rozcestníku mají dlaždici se štítkem „Připravujeme“, v nabídce u loga nejsou.

## Nahrání na GitHub Pages

1. Založte repozitář `hejhaledu/modulo` a nahrajte do kořene obsah této složky.
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Adresa: `https://hejhaledu.github.io/modulo/`.
4. Při každé změně ve `shared/` zvyšte číslo `?v=1.0.0` v `index.html`.

Zkoušejte přes webový server (GitHub Pages nebo `python3 -m http.server`), ne dvojklikem na soubor.

## Aplikace

Rastr, Vector a Text jsou samostatné jednosouborové aplikace se stejným vzhledem. Klik na logo vrací na rozcestník bez dotazu, rozpracovaná práce se drží v paměti panelu prohlížeče (`sessionStorage`) a po návratu se obnoví. Noční režim sdílí rozcestník i aplikace (klíč `modulo-theme`).

Soubory `.json` mají stejnou obálku jako v CabiNetu (`sestaapp`, `verze`, `vytvoreno`, `nazev`, `data`), takže dřívější uložené práce jdou otevřít.

## Jak přidat aplikaci

1. Vytvořte složku, např. `cells/index.html`.
2. Přidejte nebo upravte záznam v `shared/apps.js` (`section`: `grafika`, `kancelar` nebo `predmety`; odeberte `soon`).
3. Logo v hlavičce aplikace odkazuje na `../`.
