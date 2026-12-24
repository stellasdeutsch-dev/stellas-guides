/* ============================================================
   LEXICA 431 – данные
   ============================================================ */

/* --- предметы на 3D-столе. id совпадает с объектом в scene.js --- */
const TABLE = [
  { id:'teller',  art:'der', de:'Teller',      ru:'plate',        pl:'die Teller',      ex:'Der Teller ist noch heiß. (The plate is still hot.)' },
  { id:'gabel',   art:'die', de:'Gabel',       ru:'fork',          pl:'die Gabeln',      ex:'Die Gabel liegt links. (The fork is on the left.)' },
  { id:'messer',  art:'das', de:'Messer',      ru:'knife',            pl:'die Messer',      ex:'Das Messer liegt rechts. (The knife is on the right.)' },
  { id:'loeffel', art:'der', de:'Löffel',      ru:'spoon',          pl:'die Löffel',      ex:'Ich brauche einen Löffel. (I need a spoon.)' },
  { id:'glas',    art:'das', de:'Glas',        ru:'glass',  pl:'die Gläser',      ex:'Noch ein Glas Wasser, bitte. (Another glass of water, please.)' },
  { id:'flasche', art:'die', de:'Flasche',     ru:'bottle',        pl:'die Flaschen',    ex:'Eine Flasche Wein, bitte. (A bottle of wine, please.)' },
  { id:'karte',   art:'die', de:'Speisekarte', ru:'menu',           pl:'die Speisekarten',ex:'Die Speisekarte, bitte. (The menu, please.)' },
  { id:'kerze',   art:'die', de:'Kerze',       ru:'candle',          pl:'die Kerzen',      ex:'Auf dem Tisch steht eine Kerze. (There\'s a candle on the table.)' },
  { id:'serviette',art:'die',de:'Serviette',   ru:'napkin',       pl:'die Servietten',  ex:'Haben Sie eine Serviette? (Do you have a napkin?)' }
];

/* --- меню --- */
const KARTE = [
  { key:'vor', tab:'Vorspeisen', title:'Appetizers', items:[
    { art:'die', de:'Suppe',        ru:'soup',              p:'5,50' },
    { art:'der', de:'Salat',        ru:'salad',            p:'7,20' },
    { art:'die', de:'Brezel',       ru:'pretzel',          p:'2,80' },
    { art:'die', de:'Brühe',        ru:'broth',           p:'4,90' },
    { art:'das', de:'Brot',         ru:'bread',             p:'1,50' },
    { art:'die', de:'Vorspeise',    ru:'appetizer',          p:'6,00' }
  ]},
  { key:'haupt', tab:'Hauptgerichte', title:'Main courses', items:[
    { art:'das', de:'Schnitzel',    ru:'schnitzel',          p:'16,90' },
    { art:'die', de:'Bratwurst',    ru:'grilled sausage', p:'11,50' },
    { art:'der', de:'Braten',       ru:'roast',           p:'18,40' },
    { art:'die', de:'Nudeln',       ru:'noodles, pasta',     p:'12,00' },
    { art:'der', de:'Fisch',        ru:'fish',             p:'19,80' },
    { art:'das', de:'Hähnchen',     ru:'chicken',           p:'14,20' },
    { art:'das', de:'Rindfleisch',  ru:'beef',         p:'21,00' },
    { art:'das', de:'Hauptgericht', ru:'main course',   p:'–' }
  ]},
  { key:'bei', tab:'Beilagen', title:'Side dishes', items:[
    { art:'die', de:'Kartoffeln',   ru:'potatoes',        p:'3,90' },
    { art:'der', de:'Reis',         ru:'rice',              p:'3,50' },
    { art:'die', de:'Pommes',       ru:'French fries',    p:'4,20' },
    { art:'das', de:'Gemüse',       ru:'vegetables',            p:'4,60' },
    { art:'das', de:'Sauerkraut',   ru:'sauerkraut', p:'3,80' },
    { art:'der', de:'Knödel',       ru:'dumpling',          p:'4,10' }
  ]},
  { key:'nach', tab:'Nachspeisen', title:'Desserts', items:[
    { art:'der', de:'Kuchen',       ru:'cake',            p:'5,20' },
    { art:'das', de:'Eis',          ru:'ice cream',        p:'4,80' },
    { art:'der', de:'Apfelstrudel', ru:'apple strudel',p:'6,40' },
    { art:'die', de:'Sahne',        ru:'whipped cream',           p:'0,90' },
    { art:'die', de:'Nachspeise',   ru:'dessert',           p:'–' },
    { art:'die', de:'Schokolade',   ru:'chocolate',          p:'3,60' }
  ]},
  { key:'trink', tab:'Getränke', title:'Drinks', items:[
    { art:'das', de:'Wasser',       ru:'water',             p:'2,50' },
    { art:'das', de:'Bier',         ru:'beer',             p:'4,90' },
    { art:'der', de:'Wein',         ru:'wine',             p:'6,50' },
    { art:'der', de:'Kaffee',       ru:'coffee',             p:'3,20' },
    { art:'der', de:'Saft',         ru:'juice',              p:'3,40' },
    { art:'der', de:'Tee',          ru:'tea',              p:'2,90' },
    { art:'die', de:'Limonade',     ru:'soda',          p:'3,10' },
    { art:'das', de:'Getränk',      ru:'drink',          p:'–' }
  ]},
  { key:'menschen', tab:'Im Lokal', title:'People and words', items:[
    { art:'der', de:'Kellner',      ru:'waiter',         p:'–' },
    { art:'die', de:'Kellnerin',    ru:'waitress',       p:'–' },
    { art:'der', de:'Gast',         ru:'guest',            p:'–' },
    { art:'die', de:'Rechnung',     ru:'check',             p:'–' },
    { art:'das', de:'Trinkgeld',    ru:'tip',           p:'10%' },
    { art:'die', de:'Bestellung',   ru:'order',            p:'–' },
    { art:'der', de:'Tisch',        ru:'table',     p:'–' },
    { art:'die', de:'Reservierung', ru:'reservation',            p:'–' }
  ]}
];

/* --- диалог --- */
const DIALOG = [
  { who:'K', de:'Guten Abend! Haben Sie reserviert?', ru:'Good evening! Do you have a reservation?' },
  { who:'G', de:'Guten Abend. Ja, auf den Namen Gribov. Ein Tisch für zwei Personen.', ru:'Good evening. Yes, under the name Gribov. A table for two.' },
  { who:'K', de:'Sehr gut. Folgen Sie mir bitte. Hier ist die Speisekarte.', ru:'Very good. Please follow me. Here\'s the menu.' },
  { who:'G', de:'Danke. Was können Sie empfehlen?', ru:'Thank you. What do you recommend?' },
  { who:'K', de:'Das Schnitzel mit Kartoffeln ist heute sehr gut.', ru:'The schnitzel with potatoes is very good today.' },
  { who:'G', de:'Dann nehme ich das Schnitzel. Und einen grünen Salat, bitte.', ru:'Then I\'ll have the schnitzel. And a green salad, please.' },
  { who:'K', de:'Und zu trinken?', ru:'And to drink?' },
  { who:'G', de:'Ein Glas Wasser ohne Kohlensäure und ein Bier, bitte.', ru:'A glass of still water and a beer, please.' },
  { who:'K', de:'Gerne. Ich bringe es sofort.', ru:'Of course. I\'ll bring it right away.' },
  { who:'K', de:'So, bitte schön. Guten Appetit!', ru:'Here you are. Enjoy your meal!' },
  { who:'G', de:'Danke schön. Entschuldigung, ich brauche noch eine Gabel.', ru:'Thank you. Excuse me, I need another fork.' },
  { who:'K', de:'Selbstverständlich. Hat es geschmeckt?', ru:'Of course. Did you enjoy your meal?' },
  { who:'G', de:'Es war ausgezeichnet. Die Rechnung, bitte.', ru:'It was excellent. The check, please.' },
  { who:'K', de:'Zusammen oder getrennt?', ru:'Together or separately?' },
  { who:'G', de:'Zusammen, bitte. Stimmt so.', ru:'Together, please. Keep the change.' },
  { who:'K', de:'Vielen Dank und einen schönen Abend noch!', ru:'Thank you very much, and have a lovely evening!' }
];

/* --- конструкции --- */
const PHRASEN = [
  { de:'Ich hätte gern …',              ru:'I\'d like …',             use:'The most polite way to order. Then comes <b>Akkusativ</b>: <b>einen</b> Salat, <b>eine</b> Suppe, <b>ein</b> Bier.' },
  { de:'Ich nehme …',                   ru:'I\'ll have …',                  use:'Shorter and more confident. <b>Ich nehme das Schnitzel.</b>' },
  { de:'Für mich bitte …',              ru:'For me, … please',          use:'For when the whole table is ordering. The dish still takes Akkusativ: einen Salat, eine Suppe.' },
  { de:'Was können Sie empfehlen?',     ru:'What do you recommend?',         use:'Works every time. And the waiter loves you instantly.' },
  { de:'Ein Tisch für zwei Personen.',  ru:'A table for two.',            use:'Just change the number: <b>für drei / für vier Personen</b>.' },
  { de:'Haben Sie einen Tisch frei?',   ru:'Do you have a table free?',use:'No reservation. <b>frei</b> is free, <b>besetzt</b> is taken.' },
  { de:'Die Speisekarte, bitte.',       ru:'The menu, please.',           use:'Two words plus <b>bitte</b>, and that\'s already a complete request.' },
  { de:'Noch ein Glas Wasser, bitte.',  ru:'Another glass of water, please.',use:'<b>noch ein</b> is “another one.” Works for refills of anything.' },
  { de:'Ich bin allergisch gegen …',    ru:'I\'m allergic to …',        use:'Then comes <b>Akkusativ</b>: <b>gegen Nüsse, gegen Milch</b>.' },
  { de:'Hat es geschmeckt?',            ru:'Did it taste good?',  use:'The waiter\'s question. The answer: <b>Ja, sehr gut!</b>' },
  { de:'Die Rechnung, bitte.',          ru:'The check, please.',           use:'The main phrase of the evening. Or <b>Zahlen, bitte.</b>' },
  { de:'Zusammen oder getrennt?',       ru:'Together or separately?',       use:'A question about paying. The answer: <b>Zusammen.</b> / <b>Getrennt.</b>' }
];

/* --- вердикты теста --- */
const VERDICTS = [
  { min:0,  t:'You ordered water. By pointing. That\'s a result, too, but let\'s try again.' },
  { min:4,  t:'You would have eaten. Not what you wanted, but you would have eaten. Run through the cards and come back.' },
  { min:7,  t:'The waiter understood you the first time. He didn\'t even switch to English.' },
  { min:9,  t:'You ordered, finished your plate, asked for the check and left a tip. You can open your own restaurant.' }
];
