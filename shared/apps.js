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
  version: '2.0',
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
  { id: 'predmety', name: 'Předměty', empty: 'Aplikace k jednotlivým předmětům připravujeme.' }
];
SESTA.apps = [
  {
    id: 'paint', name: 'Rastr', path: 'rastr/', icon: 'brush', section: 'grafika',
    desc: 'Malování a úpravy obrázků',
    long: 'Štětec, tužka, guma, kbelík a vrstvy. Export do PNG, PDF, JPG a WebP pro Canvu.',
    version: '2.0', year: 2026,
    changes: [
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
    long: 'Tvary, čáry, kbelík a ořez v průsečících. Export do SVG, PNG a PDF pro Canvu.',
    version: '2.0', year: 2026,
    changes: [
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
    long: 'Psaní a úprava dokumentů na stránkách A4 a A3. Export do PDF, Wordu, HTML a TXT.',
    version: '2.0', year: 2026,
    changes: [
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
    long: 'Tabulky se vzorci SUMA, PRŮMĚR, KDYŽ, vysvětlením vzorců, řazením a exportem do Excelu.',
    version: '1.0', year: 2026,
    changes: [
      { version: '1.0', date: '2026-12-07', items: [
        'Nová aplikace – jednoduché tabulky se vzorci a vysvětlením, co vzorec počítá.',
        'Ohraničení, výplň, sloučení, vyplnění řady, řazení, Excel a CSV.'
      ]}
    ]
  },
  {
    id: 'mind', name: 'Mind', path: 'mind/', icon: 'mind', section: 'kancelar',
    desc: 'Myšlenkové mapy',
    long: 'Myšlenkové mapy a diagramy s magnetickými spojnicemi, šablonami a prezentací.',
    version: '1.0', year: 2026,
    changes: [
      { version: '1.0', date: '2026-12-07', items: [
        'Nová aplikace – buňky podle textu, ikony, stín, spojnice se šipkami.',
        'Rychlé psaní Tabem a Enterem, šablony, prezentace a náhled s hledáním.'
      ]}
    ]
  }
];
