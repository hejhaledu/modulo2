/* =====================================================================
   Modulo – seznam aplikací
   Jediné místo, kde se aplikace registrují. Odtud se plní rozcestník
   (podle sekcí), nabídka aplikací u loga, patička i „Co je nového“.
   Novou aplikaci stačí přidat sem (a její složku do repozitáře).
   soon: true = aplikace se připravuje (na rozcestníku jen dlaždice
   se štítkem, v nabídce u loga se nezobrazuje).
   ===================================================================== */
window.SESTA = window.SESTA || {};
SESTA.brand = {
  name: 'Modulo',
  tag: 'Školní aplikace',
  version: '3.1',
  year: 2026,
  school: 'Základní škola Šestajovice, okres Praha-východ',
  author: 'Martin Hejhal'
};
/* Rozvrh vyučovacích hodin pro časovou osu na rozcestníku */
SESTA.bells = [
  ['8:00','8:45'], ['8:55','9:40'], ['10:00','10:45'], ['10:55','11:40'], ['11:50','12:35'],
  ['12:45','13:30'], ['13:40','14:25'], ['14:35','15:20'], ['15:30','16:15']
];
/* Sekce rozcestníku v pořadí zobrazení */
SESTA.sections = [
  { id: 'grafika',  name: 'Grafika' },
  { id: 'kancelar', name: 'Kancelář' },
  { id: 'predmety', name: 'Předměty', empty: 'Aplikace k jednotlivým předmětům připravujeme.' },
  { id: 'souteze',  name: 'Soutěže' }
];
SESTA.apps = [
  {
    id: 'paint', name: 'Rastr', path: 'rastr/', icon: 'brush', section: 'grafika',
    desc: 'Malování a úpravy obrázků',
    long: 'Štětec, vrstvy, Tabule s křídou a kostýmy pro Scratch. Export do PNG, PDF, JPG a WebP.',
    version: '2.6', year: 2026,
    changes: [
      { version: '2.6', date: '2026-12-18', items: [
        'Celá obrazovka klávesou F nebo tlačítkem vpravo nahoře; kbelík je nově na klávese K.'
      ]},
      { version: '2.5', date: '2026-12-07', items: [
        'Režim Tabule s křídou přes celou obrazovku.',
        'Kostým pro Scratch 16, 32 a 64 px.'
      ]},
      { version: '2.0', date: '2026-12-07', items: [
        'Tlačítka v panelu už nepřetékají.'
      ]},
      { version: '1.5.1', date: '2026-12-03', items: [
        'Oprava vzhledu nabídky velikosti v liště.'
      ]},
      { version: '1.5', date: '2026-12-03', items: [
        'Bez úvodního okna a bez ukázek.',
        'Barvy Levé a Pravé tlačítko, otáčení výběru.',
        'Odebraný magnet, sjednocená výška lišty.'
      ]},
      { version: '1.0', date: '2026-11-30', items: [
        'Rastr je nově součástí sady Modulo – školní aplikace.',
        'Soubory .json uložené v CabiNetu jdou dál otevřít.'
      ]}
    ]
  },
  {
    id: 'vector', name: 'Vector', path: 'vector/', icon: 'pen', section: 'grafika',
    desc: 'Vektorová grafika',
    long: 'Tvary, čáry, souřadnicová plocha a schémata zapojení Arduina. Export do SVG, PNG a PDF.',
    version: '3.1', year: 2026,
    changes: [
      { version: '3.1', date: '2026-12-18', items: [
        'Celá obrazovka klávesou F nebo tlačítkem vpravo nahoře; kbelík je nově na klávese K.'
      ]},
      { version: '3.0', date: '2026-12-10', items: [
        'Kbelík počítá plochu přímo z čar – ostré rohy i v úzkých úhlech, přesné díry.'
      ]},
      { version: '2.5', date: '2026-12-07', items: [
        'Souřadnicová plocha pro matematiku a Scratch.',
        'Schéma zapojení – součástky s magnetickými piny.'
      ]},
      { version: '2.0', date: '2026-12-07', items: [
        'Tlačítka v panelu už nepřetékají.'
      ]},
      { version: '1.5', date: '2026-12-03', items: [
        'Bez úvodního okna a bez ukázek.',
        'Bílé pozadí a mřížka 5 px jako výchozí.',
        'Otáčení výběru a seskupování objektů.'
      ]},
      { version: '1.0', date: '2026-11-30', items: [
        'Vector je nově součástí sady Modulo – školní aplikace.',
        'Soubory .json uložené v CabiNetu jdou dál otevřít.'
      ]}
    ]
  },
  {
    id: 'text', name: 'Text', path: 'text/', icon: 'type', section: 'kancelar',
    desc: 'Textový editor',
    long: 'Dokumenty A3–A6, cvičení z češtiny, článek pro web, soustředění a promítání.',
    version: '2.6', year: 2026,
    changes: [
      { version: '2.6', date: '2026-12-18', items: [
        'Celá obrazovka klávesou F nebo tlačítkem vpravo nahoře.'
      ]},
      { version: '2.5', date: '2026-12-07', items: [
        'Cvičení z češtiny, Článek pro web, Soustředění a Promítání.'
      ]},
      { version: '2.0', date: '2026-12-07', items: [
        'Tlačítka v panelu už nepřetékají, Režim IT.',
        'Otevře osnovu exportovanou z Mindu.'
      ]},
      { version: '1.6', date: '2026-12-03', items: [
        'Formáty A5 a A6 a rozložení na A4 (2 nebo 4 na list).',
        'Rozbalovací nabídka velikosti písma, bez karty Písmo vlevo.',
        'Nabídka Kód se otevře najetím myší.'
      ]},
      { version: '1.5', date: '2026-12-03', items: [
        'Výchozí písmo 12 a tři nová písma.',
        'Tlačítko Kód, záhlaví a zápatí s číslováním stran.',
        'Režim IT a barva stránky.'
      ]},
      { version: '1.0', date: '2026-11-30', items: [
        'Text je nově součástí sady Modulo – školní aplikace.',
        'Soubory .json uložené v CabiNetu jdou dál otevřít.'
      ]}
    ]
  },
  {
    id: 'cells', name: 'Cells', path: 'cells/', icon: 'table', section: 'kancelar',
    desc: 'Tabulky',
    long: 'Tabulky se vzorci a jejich vysvětlením, grafy, zaškrtávátky a exportem do Excelu.',
    version: '1.6', year: 2026,
    changes: [
      { version: '1.6', date: '2026-12-18', items: [
        'Celá obrazovka tlačítkem vpravo nahoře.'
      ]},
      { version: '1.5', date: '2026-12-07', items: [
        'Graf jedním klikem, zaškrtávátko v buňce, Kalkulačka akce.'
      ]},
      { version: '1.0', date: '2026-12-07', items: [
        'Nová aplikace – jednoduché tabulky se vzorci a vysvětlením, co vzorec počítá.',
        'Ohraničení, výplň, sloučení, vyplnění řady, řazení, Excel a CSV.'
      ]}
    ]
  },
  {
    id: 'mind', name: 'Mind', path: 'mind/', icon: 'mind', section: 'kancelar',
    desc: 'Myšlenkové mapy',
    long: 'Myšlenkové mapy s magnetickými spojnicemi, šablonami, prezentací a převodem z osnovy.',
    version: '1.6', year: 2026,
    changes: [
      { version: '1.6', date: '2026-12-18', items: [
        'Celá obrazovka klávesou F nebo tlačítkem vpravo nahoře; náhled mapy je nově na klávese O.'
      ]},
      { version: '1.5', date: '2026-12-07', items: [
        'Mapa z osnovy – i zpátky z Textu.'
      ]},
      { version: '1.0', date: '2026-12-07', items: [
        'Nová aplikace – buňky podle textu, ikony, stín, spojnice se šipkami.',
        'Rychlé psaní Tabem a Enterem, šablony, prezentace a náhled s hledáním.'
      ]}
    ]
  },
  {
    id: 'chess', name: 'SestaChess', path: 'chess/', icon: 'knight', section: 'souteze',
    desc: 'Školní šachový turnaj',
    long: 'Švýcarský systém s automatickým párováním, výsledky, pořadím, projekcí pro žáky a zálohami po každém kole.',
    version: '1.1', year: 2026,
    changes: [
      { version: '1.1', date: '2026-12-18', items: [
        'Jedno pole Jméno – stačí jedno slovo, třeba příjmení.',
        'Projekce se vejde na jednu obrazovku (až 3 sloupce), logo školy bez pozadí, celá obrazovka klávesou F.'
      ]},
      { version: '1.0', date: '2026-12-10', items: [
        'Nová aplikace pro školní šachový turnaj – až 100 hráčů a 50 šachovnic.',
        'Párování švýcarským systémem, nasazení hráči, projekce na tabuli, zálohy JSON a TXT.'
      ]}
    ]
  }
];
