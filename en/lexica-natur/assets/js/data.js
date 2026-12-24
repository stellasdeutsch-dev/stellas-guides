/* ============================================================
   IN DER NATUR – учебные данные
   Методика: среда обитания → полевой определитель → грамматика
   места и движения → продукция (заметка, диалог) → контроль.
   ============================================================ */

/* ---------- 1. Шесть сред ---------- */
const HABITATS = [
  {
    id:'wald', scene:'wald', art:'der', de:'Wald', ru:'Forest',
    cap:'A third of Germany is covered in forest. That\'s why Wald isn\'t scenery, it\'s a place you go: on a day off, for mushrooms, or just to breathe.',
    wohin:'Wir gehen in den Wald.', wo:'Wir sind im Wald.',
    words:[
      { art:'der', de:'Baum',        ru:'tree',  ic:'baum' },
      { art:'der', de:'Pilz',        ru:'mushroom',    ic:'pilz' },
      { art:'das', de:'Moos',        ru:'moss',     ic:'moos' },
      { art:'der', de:'Ast',         ru:'branch',   ic:'ast' },
      { art:'der', de:'Weg',         ru:'path',   ic:'weg' },
      { art:'das', de:'Eichhörnchen',ru:'squirrel',   ic:'eichhoernchen' }
    ]
  },
  {
    id:'berge', scene:'berge', art:'die', de:'Berge', ru:'Mountains',
    cap:'The Alps cover only a sliver of the country, but they set the tone for the whole German culture of walking: Wandern isn\'t a sport, it\'s a way to spend a Sunday.',
    wohin:'Wir fahren in die Berge.', wo:'Wir sind in den Bergen.',
    words:[
      { art:'der', de:'Gipfel',   ru:'summit',  ic:'berg' },
      { art:'der', de:'Fels',     ru:'cliff',    ic:'fels' },
      { art:'das', de:'Tal',      ru:'valley',   ic:'tal' },
      { art:'die', de:'Höhle',    ru:'cave',   ic:'hoehle' },
      { art:'der', de:'Stein',    ru:'stone',   ic:'stein' },
      { art:'der', de:'Hirsch',   ru:'deer',    ic:'hirsch' }
    ]
  },
  {
    id:'see', scene:'see', art:'der', de:'See', ru:'Lake',
    cap:'See looks like “sea,” and die See really is the sea. But der See is a lake. One little article changes the map: in German, gender sometimes matters more than the root.',
    wohin:'Wir fahren an den See.', wo:'Wir sind am See.',
    words:[
      { art:'das', de:'Wasser',  ru:'water',    ic:'wasser' },
      { art:'der', de:'Fisch',   ru:'fish',    ic:'fisch' },
      { art:'das', de:'Ufer',    ru:'shore',   ic:'kueste' },
      { art:'die', de:'Welle',   ru:'wave',   ic:'wasser' },
      { art:'der', de:'Vogel',   ru:'bird',   ic:'vogel' },
      { art:'das', de:'Boot',    ru:'boat',   ic:'angel' }
    ]
  },
  {
    id:'wiese', scene:'wiese', art:'die', de:'Wiese', ru:'Meadow',
    cap:'The meadow is the most “verb-heavy” habitat: you don\'t look at it, you lie in it, gather, watch. This is where the verbs come from that the topic can\'t do without.',
    wohin:'Wir laufen auf die Wiese.', wo:'Wir liegen auf der Wiese.',
    words:[
      { art:'das', de:'Gras',          ru:'grass',   ic:'gras' },
      { art:'die', de:'Blume',         ru:'flower',  ic:'blume' },
      { art:'die', de:'Biene',         ru:'bee',   ic:'biene' },
      { art:'der', de:'Schmetterling', ru:'butterfly', ic:'schmetterling' },
      { art:'die', de:'Ameise',        ru:'ant', ic:'ameise' },
      { art:'die', de:'Sonne',         ru:'sun',  ic:'sonne' }
    ]
  },
  {
    id:'fluss', scene:'fluss', art:'der', de:'Fluss', ru:'River',
    cap:'The Rhine is der Rhein, but the Elbe and the Danube are die Elbe and die Donau. Most rivers in Germany are feminine. Der Rhein, der Main and der Neckar are the famous exceptions.',
    wohin:'Wir gehen an den Fluss.', wo:'Wir sitzen am Fluss.',
    words:[
      { art:'die', de:'Brücke',      ru:'bridge',      ic:'weg' },
      { art:'das', de:'Ufer',        ru:'riverbank',     ic:'erde' },
      { art:'der', de:'Wasserfall',  ru:'waterfall',   ic:'wasserfall' },
      { art:'der', de:'Stein',       ru:'stone',    ic:'stein' },
      { art:'die', de:'Angel',       ru:'fishing rod',    ic:'angel' },
      { art:'der', de:'Busch',       ru:'bush',      ic:'busch' }
    ]
  },
  {
    id:'kueste', scene:'kueste', art:'die', de:'Küste', ru:'Coast',
    cap:'Germany has two seas: the Nordsee and the Ostsee. Both are die See. And both call for the preposition an: an der Nordsee, an die Ostsee.',
    wohin:'Wir fahren an die Küste.', wo:'Wir sind an der Küste.',
    words:[
      { art:'das', de:'Meer',    ru:'sea',    ic:'wasser' },
      { art:'der', de:'Sand',    ru:'sand',   ic:'erde' },
      { art:'die', de:'Möwe',    ru:'seagull',   ic:'vogel' },
      { art:'die', de:'Muschel', ru:'seashell', ic:'zapfen' },
      { art:'der', de:'Wind',    ru:'wind',   ic:'wind' },
      { art:'die', de:'Welle',   ru:'wave',   ic:'wasser' }
    ]
  }
];

/* ---------- 2. Полевой определитель ---------- */
const GUIDE = [
{
  key:'land', tab:'Landschaft', title:'Landscape',
  note:'The foundation of the topic. Many of these words turn up inside compounds: der Wald → der Waldweg, der Berg → die Bergspitze.',
  items:[
    { art:'der', de:'Wald',       pl:'die Wälder',      ru:'forest',      ic:'wald',       ex:'Der Wald beginnt hinter dem Dorf.', exru:'The forest begins behind the village.' },
    { art:'der', de:'Berg',       pl:'die Berge',       ru:'mountain',     ic:'berg',       ex:'Wir steigen auf den Berg.',          exru:'We\'re climbing up the mountain.' },
    { art:'das', de:'Tal',        pl:'die Täler',       ru:'valley',   ic:'tal',        ex:'Im Tal liegt noch Nebel.',           exru:'There\'s still fog in the valley.' },
    { art:'der', de:'Hügel',      pl:'die Hügel',       ru:'hill',     ic:'huegel',     ex:'Auf dem Hügel steht ein Baum.',      exru:'There\'s a tree on the hill.' },
    { art:'die', de:'Höhle',      pl:'die Höhlen',      ru:'cave',   ic:'hoehle',     ex:'Die Höhle ist dunkel und kalt.',     exru:'The cave is dark and cold.' },
    { art:'der', de:'See',        pl:'die Seen',        ru:'lake',    ic:'see',        ex:'Der See ist heute ganz ruhig.',      exru:'The lake is very calm today.' },
    { art:'der', de:'Fluss',      pl:'die Flüsse',      ru:'river',     ic:'fluss',      ex:'Der Fluss fließt nach Norden.',      exru:'The river flows north.' },
    { art:'der', de:'Wasserfall', pl:'die Wasserfälle', ru:'waterfall',  ic:'wasserfall', ex:'Man hört den Wasserfall von weitem.', exru:'You can hear the waterfall from far away.' },
    { art:'die', de:'Wiese',      pl:'die Wiesen',      ru:'meadow',      ic:'wiese',      ex:'Auf der Wiese blühen Blumen.',       exru:'Flowers are blooming in the meadow.' },
    { art:'das', de:'Feld',       pl:'die Felder',      ru:'field',     ic:'feld',       ex:'Hinter dem Feld liegt ein Dorf.',    exru:'Beyond the field there\'s a village.' },
    { art:'der', de:'Weg',        pl:'die Wege',        ru:'path, trail', ic:'weg',     ex:'Der Weg führt zum See.',             exru:'The path leads to the lake.' },
    { art:'die', de:'Küste',      pl:'die Küsten',      ru:'coast', ic:'kueste',    ex:'An der Küste weht immer Wind.',      exru:'There\'s always wind on the coast.' }
  ]
},
{
  key:'pflanz', tab:'Pflanzen', title:'Plants',
  note:'Home of the most common plurals with an umlaut: der Baum → die Bäume, das Blatt → die Blätter.',
  items:[
    { art:'der', de:'Baum',         pl:'die Bäume',        ru:'tree',  ic:'baum',   ex:'Der Baum ist über hundert Jahre alt.', exru:'The tree is over a hundred years old.' },
    { art:'das', de:'Blatt',        pl:'die Blätter',      ru:'leaf',    ic:'blatt',  ex:'Ein Blatt fällt auf den Weg.',         exru:'A leaf falls on the path.' },
    { art:'die', de:'Blume',        pl:'die Blumen',       ru:'flower',  ic:'blume',  ex:'Pflück die Blume nicht!',              exru:'Don\'t pick the flower!' },
    { art:'das', de:'Gras',         pl:'die Gräser',       ru:'grass',   ic:'gras',   ex:'Das Gras ist noch nass.',              exru:'The grass is still wet.' },
    { art:'der', de:'Busch',        pl:'die Büsche',       ru:'bush',    ic:'busch',  ex:'Hinter dem Busch sitzt ein Hase.',     exru:'There\'s a hare sitting behind the bush.' },
    { art:'der', de:'Pilz',         pl:'die Pilze',        ru:'mushroom',    ic:'pilz',   ex:'Wir sammeln Pilze im Herbst.',         exru:'We gather mushrooms in the fall.' },
    { art:'die', de:'Wurzel',       pl:'die Wurzeln',      ru:'root',  ic:'wurzel', ex:'Pass auf die Wurzeln auf!',            exru:'Watch out for the roots!' },
    { art:'der', de:'Ast',          pl:'die Äste',         ru:'branch',   ic:'ast',    ex:'Der Ast ist trocken.',                 exru:'The branch is dry.' },
    { art:'der', de:'Tannenzapfen', pl:'die Tannenzapfen', ru:'pine cone',   ic:'zapfen', ex:'Das Kind sammelt Tannenzapfen.',       exru:'The child is collecting pine cones.' },
    { art:'das', de:'Moos',         pl:'die Moose',        ru:'moss',     ic:'moos',   ex:'Moos wächst auf der Nordseite.',       exru:'Moss grows on the north side.' },
    { art:'die', de:'Beere',        pl:'die Beeren',       ru:'berry',   ic:'beere',  ex:'Diese Beeren sind essbar.',            exru:'These berries are edible.' },
    { art:'die', de:'Rinde',        pl:'die Rinden',       ru:'bark',    ic:'baum',   ex:'Die Rinde fühlt sich rau an.',         exru:'The bark feels rough.' }
  ]
},
{
  key:'tiere', tab:'Tiere', title:'Animals',
  note:'Watch the gender: das Eichhörnchen is neuter, because words in -chen are always das. Das Reh, the roe deer, is neuter too, but that one you just have to remember.',
  items:[
    { art:'der', de:'Vogel',         pl:'die Vögel',           ru:'bird',   ic:'vogel',         ex:'Ein Vogel singt im Baum.',        exru:'A bird is singing in the tree.' },
    { art:'der', de:'Fisch',         pl:'die Fische',          ru:'fish',    ic:'fisch',         ex:'Im See gibt es viele Fische.',    exru:'There are lots of fish in the lake.' },
    { art:'der', de:'Hirsch',        pl:'die Hirsche',         ru:'deer',   ic:'hirsch',        ex:'Der Hirsch steht ganz still.',    exru:'The deer is standing perfectly still.' },
    { art:'der', de:'Fuchs',         pl:'die Füchse',          ru:'fox',    ic:'fuchs',         ex:'Ein Fuchs läuft über den Weg.',   exru:'A fox runs across the path.' },
    { art:'der', de:'Wolf',          pl:'die Wölfe',           ru:'wolf',    ic:'wolf',          ex:'Wölfe leben wieder in Deutschland.', exru:'Wolves are living in Germany again.' },
    { art:'der', de:'Bär',           pl:'die Bären',           ru:'bear', ic:'baer',          ex:'Bären gibt es hier nicht mehr.',  exru:'There are no bears here anymore.' },
    { art:'das', de:'Eichhörnchen',  pl:'die Eichhörnchen',    ru:'squirrel',   ic:'eichhoernchen', ex:'Das Eichhörnchen versteckt Nüsse.', exru:'The squirrel is hiding nuts.' },
    { art:'die', de:'Biene',         pl:'die Bienen',          ru:'bee',   ic:'biene',         ex:'Die Biene fliegt zur Blume.',     exru:'The bee is flying to the flower.' },
    { art:'der', de:'Schmetterling', pl:'die Schmetterlinge',  ru:'butterfly', ic:'schmetterling', ex:'Ein Schmetterling sitzt auf dem Gras.', exru:'A butterfly is sitting on the grass.' },
    { art:'die', de:'Ameise',        pl:'die Ameisen',         ru:'ant', ic:'ameise',        ex:'Ameisen bauen einen Hügel.',      exru:'Ants are building an anthill.' },
    { art:'die', de:'Eule',          pl:'die Eulen',           ru:'owl',    ic:'eule',          ex:'Nachts hört man die Eule.',       exru:'At night you can hear the owl.' }
  ]
},
{
  key:'elem', tab:'Elemente', title:'The elements',
  note:'These words link the topic to the weather and give you material for descriptions: das Wasser ist kalt, der Stein ist glatt.',
  items:[
    { art:'die', de:'Sonne',  pl:'die Sonnen',  ru:'sun', ic:'sonne',  ex:'Die Sonne geht hinter dem Berg unter.', exru:'The sun is setting behind the mountain.' },
    { art:'der', de:'Wind',   pl:'die Winde',   ru:'wind',  ic:'wind',   ex:'Der Wind kommt vom Meer.',              exru:'The wind is coming from the sea.' },
    { art:'die', de:'Wolke',  pl:'die Wolken',  ru:'cloud', ic:'wolke',  ex:'Die Wolken ziehen schnell.',            exru:'The clouds are moving fast.' },
    { art:'das', de:'Feuer',  pl:'die Feuer',   ru:'fire',  ic:'feuer',  ex:'Macht das Feuer wieder aus!',           exru:'Put the fire out again!' },
    { art:'der', de:'Stein',  pl:'die Steine',  ru:'stone', ic:'stein',  ex:'Der Stein ist glatt vom Wasser.',       exru:'The stone is smooth from the water.' },
    { art:'der', de:'Fels',   pl:'die Felsen',  ru:'cliff',  ic:'fels',   ex:'Der Fels fällt steil ab.',              exru:'The cliff drops off steeply.' },
    { art:'die', de:'Erde',   pl:'–',           ru:'soil',  ic:'erde',   ex:'Die Erde ist feucht.',                  exru:'The soil is damp.' },
    { art:'das', de:'Wasser', pl:'–',           ru:'water',   ic:'wasser', ex:'Trink kein Wasser aus dem Fluss.',      exru:'Don\'t drink water from the river.' }
  ]
},
{
  key:'aus', tab:'Ausrüstung', title:'Gear',
  note:'Almost everything here is a compound word. Take them apart and you won\'t have to memorize anything.',
  items:[
    { art:'der', de:'Rucksack',      pl:'die Rucksäcke',     ru:'backpack',        ic:'rucksack',   ex:'Mein Rucksack ist zu schwer.',      exru:'My backpack is too heavy.' },
    { art:'das', de:'Zelt',          pl:'die Zelte',         ru:'tent',       ic:'zelt',       ex:'Wir bauen das Zelt am Ufer auf.',   exru:'We\'re pitching the tent on the shore.' },
    { art:'die', de:'Karte',         pl:'die Karten',        ru:'map',         ic:'karte',      ex:'Hast du die Karte dabei?',          exru:'Do you have the map with you?' },
    { art:'der', de:'Kompass',       pl:'die Kompasse',      ru:'compass',        ic:'kompass',    ex:'Der Kompass zeigt nach Norden.',    exru:'The compass points north.' },
    { art:'das', de:'Fernglas',      pl:'die Ferngläser',    ru:'binoculars',       ic:'fernglas',   ex:'Nimm das Fernglas mit.',            exru:'Take the binoculars.' },
    { art:'das', de:'Lagerfeuer',    pl:'die Lagerfeuer',    ru:'campfire',        ic:'lagerfeuer', ex:'Am Lagerfeuer wird es gemütlich.',  exru:'It gets cozy by the campfire.' },
    { art:'die', de:'Wanderschuhe',  pl:'–',                 ru:'hiking boots', ic:'stiefel', ex:'Ohne Wanderschuhe geht es nicht.', exru:'You can\'t do it without hiking boots.' },
    { art:'die', de:'Wasserflasche', pl:'die Wasserflaschen',ru:'water bottle',         ic:'flasche',    ex:'Die Wasserflasche ist leer.',       exru:'The water bottle is empty.' },
    { art:'die', de:'Lupe',          pl:'die Lupen',         ru:'magnifying glass',          ic:'lupe',       ex:'Mit der Lupe sieht man das Moos.',  exru:'With the magnifying glass you can see the moss.' }
  ]
},
{
  key:'verb', tab:'Verben', title:'Verbs',
  note:'Verbs of movement take sein in Perfekt: Wir sind gewandert. The rest take haben.',
  items:[
    { art:'', de:'wandern',        pl:'ist gewandert',       ru:'to hike', ic:'spur',      ex:'Wir wandern drei Stunden.',        exru:'We\'re hiking for three hours.' },
    { art:'', de:'klettern',       pl:'ist geklettert',      ru:'to climb', ic:'berg', ex:'Er klettert auf den Felsen.',      exru:'He\'s climbing up the cliff.' },
    { art:'', de:'zelten',         pl:'hat gezeltet',        ru:'to camp in a tent', ic:'zelt',      ex:'Wir zelten am See.',               exru:'We\'re camping by the lake.' },
    { art:'', de:'spazieren gehen',pl:'ist spazieren gegangen', ru:'to go for a walk',    ic:'weg',        ex:'Gehen wir spazieren?',             exru:'Shall we go for a walk?' },
    { art:'', de:'beobachten',     pl:'hat beobachtet',      ru:'to watch, to observe',     ic:'fernglas',   ex:'Wir beobachten die Vögel.',        exru:'We\'re watching the birds.' },
    { art:'', de:'sammeln',        pl:'hat gesammelt',       ru:'to gather',      ic:'korb',       ex:'Sie sammelt Pilze und Beeren.',    exru:'She\'s gathering mushrooms and berries.' },
    { art:'', de:'angeln',         pl:'hat geangelt',        ru:'to fish',   ic:'angel',      ex:'Mein Vater angelt am Fluss.',      exru:'My father is fishing by the river.' },
    { art:'', de:'schwimmen',      pl:'ist geschwommen',     ru:'to swim',       ic:'wasser',     ex:'Im Sommer schwimmen wir im See.',  exru:'In summer we swim in the lake.' },
    { art:'', de:'pflücken',       pl:'hat gepflückt',       ru:'to pick',ic:'blume',      ex:'Pflück bitte keine Blumen.',       exru:'Please don\'t pick any flowers.' },
    { art:'', de:'sich verlaufen', pl:'hat sich verlaufen',  ru:'to get lost',   ic:'karte',      ex:'Wir haben uns im Wald verlaufen.', exru:'We got lost in the forest.' }
  ]
}
];

/* ---------- 3. Грамматика ---------- */
const GRAMMATIK = [
{
  id:'wechsel',
  no:'01',
  title:'Wohin? and Wo?: the key mechanism of the topic',
  lead:'Nine prepositions (<b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>) work with two cases. The question <b>wohin?</b> means movement: Akkusativ. The question <b>wo?</b> means position: Dativ. Same preposition, different meaning.',
  table:{
    head:['Wohin? Akkusativ', 'Wo? Dativ'],
    rows:[
      ['Wir gehen <b>in den</b> Wald.',  'Wir sind <b>im</b> Wald.',        'lit', 'into the forest / in the forest'],
      ['Wir fahren <b>an den</b> See.',  'Wir sind <b>am</b> See.',         'lit', 'to the lake / at the lake'],
      ['Wir laufen <b>auf die</b> Wiese.','Wir liegen <b>auf der</b> Wiese.','lit', 'onto the meadow / in the meadow'],
      ['Wir klettern <b>auf den</b> Berg.','Wir stehen <b>auf dem</b> Berg.','lit', 'up the mountain / on the mountain'],
      ['Der Vogel fliegt <b>über den</b> Fluss.','Der Vogel ist <b>über dem</b> Fluss.','lit','across the river / above the river']
    ]
  },
  warn:'An instant check: if the sentence has movement <b>from point A to point B</b>, it\'s Akkusativ. If the action happens <b>inside one place</b>, it\'s Dativ. “We\'re walking around in the forest” is Dativ even though you\'re moving: you\'re moving inside the forest, not into it.'
},
{
  id:'komposita',
  no:'02',
  title:'Compound words: nature\'s building kit',
  lead:'English puts two nouns side by side, German glues them together. Gender and plural come from the <b>last</b> word, the stress falls on the <b>first</b>.',
  chain:[
    { a:'der Wald', b:'der Weg',    r:'der Waldweg',      ru:'forest path' },
    { a:'das Wasser', b:'der Fall', r:'der Wasserfall',   ru:'waterfall' },
    { a:'der Berg', b:'die Spitze', r:'die Bergspitze',   ru:'mountaintop' },
    { a:'der Baum', b:'der Stamm',  r:'der Baumstamm',    ru:'tree trunk' },
    { a:'das Lager', b:'das Feuer', r:'das Lagerfeuer',   ru:'campfire' },
    { a:'die Sonne', b:'der Aufgang', r:'der Sonnenaufgang', ru:'sunrise' }
  ],
  warn:'<b>Sonne<u>n</u>aufgang</b> has picked up a linking <b>-n-</b>. Inserts like these (-s-, -n-, -en-) aren\'t random, but there are too many rules, so you learn them together with the word.'
},
{
  id:'plural',
  no:'03',
  title:'Plurals: five types',
  lead:'Nature vocabulary is the perfect training ground: five plural patterns meet here, including an umlaut with no ending.',
  table:{
    head:['Singular', 'Plural'],
    rows:[
      ['der Stein',  'die Stein<b>e</b>',   'e',      'just -e'],
      ['der Baum',   'die B<b>äu</b>m<b>e</b>', 'umlaut+e', 'umlaut + -e'],
      ['das Blatt',  'die Bl<b>ä</b>tt<b>er</b>', 'umlaut+er', 'umlaut + -er'],
      ['der Vogel',  'die V<b>ö</b>gel',    'umlaut',  'umlaut only'],
      ['die Blume',  'die Blume<b>n</b>',   'n',       'feminine nouns almost always take -(e)n']
    ]
  },
  warn:'A practical rule: feminine nouns form the plural with <b>-(e)n</b> about 90% of the time. For most of them you don\'t have to learn the plural separately.'
},
{
  id:'perfekt',
  no:'04',
  title:'Telling the story of a hike: sein or haben',
  lead:'To tell people how your trip went, you need Perfekt. Verbs of movement and change of state take <b>sein</b>, the rest take <b>haben</b>.',
  table:{
    head:['sein', 'haben'],
    rows:[
      ['Wir <b>sind</b> gewandert.',   'Wir <b>haben</b> gezeltet.',     'lit', 'went hiking / camped in a tent'],
      ['Er <b>ist</b> geklettert.',    'Er <b>hat</b> geangelt.',        'lit', 'climbed / went fishing'],
      ['Sie <b>ist</b> geschwommen.',  'Sie <b>hat</b> Pilze gesammelt.','lit', 'swam / gathered mushrooms'],
      ['Wir <b>sind</b> spazieren gegangen.', 'Wir <b>haben</b> die Vögel beobachtet.', 'lit', 'went for a walk / watched the birds']
    ]
  },
  warn:'<b>schwimmen</b> is an exception that goes both ways: <i>Ich bin über den See geschwommen</i> (a route, movement), but <i>Ich habe eine Stunde geschwommen</i> (an activity with no route).'
}
];

/* ---------- 4. Ловушки ---------- */
const FALLEN = [
  { w:'das Natur',        r:'die Natur',            y:'Natur is feminine. And it almost always comes with an article: <b>in der Natur</b>.' },
  { w:'Ich gehe spazieren im Park.', r:'Ich gehe im Park spazieren.', y:'<b>spazieren</b> goes to the very end of the sentence.' },
  { w:'in dem Wald',      r:'im Wald',              y:'in + dem = <b>im</b>, an + dem = <b>am</b>. The full form sounds bookish.' },
  { w:'die See ist tief', r:'der See ist tief',     y:'<b>der</b> See is a lake, <b>die</b> See is the sea. Only the article tells them apart.' },
  { w:'Wir sind in den Wald.', r:'Wir sind im Wald.', y:'After <b>sein</b> there\'s no movement, so it\'s Dativ.' },
  { w:'viele Baume',      r:'viele B<b>äu</b>me',   y:'The umlaut in the plural isn\'t decoration, it\'s part of the form. Without it, people won\'t recognize the word.' }
];

/* ---------- 5. Инфографика ---------- */
const ZAHLEN = {
  lead:'Germany is more of a forest country than people tend to think. These numbers are worth being able to say: they put the topic and percentages into one sentence.',
  items:[
    { v:32,   unit:'%',   de:'zweiunddreißig Prozent',  t:'Anteil des Waldes', ru:'of the country is covered in forest', bar:32 },
    { v:90,   unit:'Mrd', de:'neunzig Milliarden',      t:'Bäume',             ru:'trees grow in Germany\'s forests. Milliarde is a billion', bar:74 },
    { v:16,   unit:'',    de:'sechzehn',                t:'Nationalparks',     ru:'national parks', bar:16 },
    { v:2962, unit:'m',   de:'zweitausendneunhundert&shy;zweiundsechzig Meter', t:'Zugspitze', ru:'is the height of the highest mountain', bar:88 }
  ],
  say:'Zweiunddreißig Prozent von Deutschland sind Wald. Dort wachsen etwa neunzig Milliarden Bäume.'
};

/* ---------- 6. Полевая заметка ---------- */
const NOTIZ = {
  title:'Feldnotiz',
  sub:'A model text: this is what a spoken story about a hike sounds like. Notice Perfekt and the prepositions of place.',
  lines:[
    { de:'Am Samstag sind wir früh aufgestanden und in den Wald gegangen.', ru:'On Saturday we got up early and went into the forest.' },
    { de:'Der Weg war nass, überall lag Moos auf den Steinen.',             ru:'The path was wet, there was moss on the stones everywhere.' },
    { de:'Nach zwei Stunden haben wir auf einem Hügel Pause gemacht.',      ru:'After two hours we took a break on a hill.' },
    { de:'Von dort sieht man das ganze Tal und den See.',                   ru:'From there you can see the whole valley and the lake.' },
    { de:'Wir haben Pilze gesammelt und einen Hirsch beobachtet.',          ru:'We gathered mushrooms and watched a deer.' },
    { de:'Am Abend haben wir am Ufer gezeltet und ein Lagerfeuer gemacht.', ru:'In the evening we camped on the shore and made a campfire.' },
    { de:'Es war still. Nur die Eule hat gerufen.',                         ru:'It was quiet. Only the owl was calling.' }
  ]
};

/* ---------- 7. Диалог ---------- */
const DIALOG = [
  { who:'A', de:'Wohin gehen wir am Wochenende?',                    ru:'Where are we going this weekend?' },
  { who:'B', de:'Ich möchte in die Berge. Oder an den See.',         ru:'I\'d like to go to the mountains. Or to the lake.' },
  { who:'A', de:'In den Bergen war ich letztes Jahr. Fahren wir an den See!', ru:'I was in the mountains last year. Let\'s go to the lake!' },
  { who:'B', de:'Gut. Nimmst du das Zelt mit?',                      ru:'Good. Will you bring the tent?' },
  { who:'A', de:'Ja, und den Rucksack. Hast du eine Karte?',         ru:'Yes, and the backpack. Do you have a map?' },
  { who:'B', de:'Ich habe eine App. Aber im Wald gibt es kein Netz.',ru:'I have an app. But there\'s no signal in the forest.' },
  { who:'A', de:'Dann nehmen wir doch lieber die Karte mit.',        ru:'Then we\'d better take the map.' },
  { who:'B', de:'Einverstanden. Und bitte pflück keine Blumen – das ist dort verboten.', ru:'Agreed. And please don\'t pick any flowers, it\'s not allowed there.' }
];

/* ---------- 8. Вердикты теста ---------- */
const VERDICTS = [
  { min:0, t:'So far this is a walk around the block. Go through the field guide again, one habitat at a time.' },
  { min:5, t:'Half the trail is behind you. The weak spot is usually the same one: Akkusativ versus Dativ.' },
  { min:8, t:'A solid level. All that\'s left is to make the umlaut plurals automatic.' },
  { min:10, t:'The full trail with no losses. With this vocabulary you could keep a field journal in German.' }
];
