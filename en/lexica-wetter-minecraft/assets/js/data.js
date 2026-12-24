/* ============================================================
   WETTER – учебные данные
   Методика: от узнавания (иконка+слово) → к модели (Es ist ...)
   → к продукции (прогноз, диалог) → к контролю (тренажёр).
   ============================================================ */

/* ---------- 1. Лексика по гнёздам ---------- */
const WORTSCHATZ = [
{
  key: 'himmel', tab: 'Himmel', title: 'Sky and basics',
  hint: 'The core of the topic. These words show up in both the question and the answer.',
  items: [
    { art:'das', de:'Wetter',       ru:'weather',       ic:'wetter',     ex:'Wie ist das Wetter heute?',        exru:'What\'s the weather like today?' },
    { art:'der', de:'Himmel',       ru:'sky',         ic:'himmel',     ex:'Der Himmel ist blau.',              exru:'The sky is blue.' },
    { art:'die', de:'Sonne',        ru:'sun',       ic:'sonne',      ex:'Die Sonne scheint.',                exru:'The sun is shining.' },
    { art:'der', de:'Mond',         ru:'moon',         ic:'mond',       ex:'Am Abend sieht man den Mond.',      exru:'In the evening you can see the moon.' },
    { art:'die', de:'Wolke',        ru:'cloud', ic:'wolke',      ex:'Am Himmel sind viele Wolken.',      exru:'There are lots of clouds in the sky.' },
    { art:'die', de:'Luft',         ru:'air',       ic:'wind',       ex:'Die Luft ist frisch.',              exru:'The air is fresh.' },
    { art:'der', de:'Regenbogen',   ru:'rainbow',       ic:'regenbogen', ex:'Nach dem Regen kommt der Regenbogen.', exru:'After the rain comes the rainbow.' },
    { art:'der', de:'Sonnenschein', ru:'sunshine', ic:'sonne',    ex:'Wir haben Sonnenschein.',           exru:'We have sunshine.' }
  ]
},
{
  key: 'nieder', tab: 'Niederschlag', title: 'Precipitation',
  hint: 'The noun is what falls. The verb is the process: der Regen → es regnet.',
  items: [
    { art:'der', de:'Regen',        ru:'rain',        ic:'regen',    ex:'Der Regen hört nicht auf.',        exru:'The rain won\'t stop.' },
    { art:'der', de:'Schnee',       ru:'snow',         ic:'schnee',   ex:'Der Schnee liegt auf der Straße.',  exru:'There\'s snow on the street.' },
    { art:'der', de:'Hagel',        ru:'hail',         ic:'hagel',    ex:'Der Hagel schlägt aufs Dach.',      exru:'The hail is pounding on the roof.' },
    { art:'der', de:'Nebel',        ru:'fog',        ic:'nebel',    ex:'Am Morgen liegt Nebel.',            exru:'In the morning there\'s fog.' },
    { art:'das', de:'Gewitter',     ru:'thunderstorm',        ic:'gewitter', ex:'Es gibt ein Gewitter.',             exru:'There\'s going to be a thunderstorm.' },
    { art:'der', de:'Blitz',        ru:'lightning',       ic:'blitz',    ex:'Ein Blitz war am Himmel.',          exru:'There was a flash of lightning in the sky.' },
    { art:'der', de:'Donner',       ru:'thunder',         ic:'gewitter', ex:'Nach dem Blitz kommt der Donner.',  exru:'After the lightning comes the thunder.' },
    { art:'der', de:'Schauer', ru:'rain shower',       ic:'schauer',  ex:'Am Nachmittag gibt es Schauer.',    exru:'There will be showers in the afternoon.' },
    { art:'der', de:'Tropfen',      ru:'drop',        ic:'tropfen',  ex:'Die ersten Tropfen fallen.',        exru:'The first drops are falling.' },
    { art:'die', de:'Schneeflocke', ru:'snowflake',     ic:'flocke',   ex:'Eine Schneeflocke fällt langsam.',  exru:'A snowflake is falling slowly.' }
  ]
},
{
  key: 'wind', tab: 'Wind', title: 'Wind',
  hint: 'From weakest to strongest: die Brise → der Wind → der Sturm → der Orkan.',
  items: [
    { art:'der', de:'Wind',   ru:'wind',    ic:'wind',  ex:'Der Wind weht aus dem Norden.', exru:'The wind is blowing from the north.' },
    { art:'die', de:'Brise',  ru:'breeze', ic:'wind', ex:'Eine leichte Brise weht.', exru:'A light breeze is blowing.' },
    { art:'der', de:'Sturm',  ru:'storm', ic:'sturm', ex:'Draußen tobt ein Sturm.',    exru:'A storm is raging outside.' },
    { art:'der', de:'Orkan',  ru:'hurricane-force storm',   ic:'sturm', ex:'Der Orkan war sehr gefährlich.', exru:'The hurricane-force storm was very dangerous.' },
    { art:'',    de:'windig', ru:'windy',  ic:'wind',  ex:'Heute ist es windig.',           exru:'It\'s windy today.' }
  ]
},
{
  key: 'temp', tab: 'Temperatur', title: 'Temperature',
  hint: 'Grad doesn\'t change in the plural: 20 Grad, not *20 Grade.',
  items: [
    { art:'die', de:'Temperatur', ru:'temperature', ic:'grad',       ex:'Die Temperatur steigt.',        exru:'The temperature is rising.' },
    { art:'das', de:'Grad',       ru:'degree',      ic:'grad',       ex:'Es sind zwanzig Grad.',         exru:'It\'s twenty degrees.' },
    { art:'die', de:'Hitze',      ru:'heat',        ic:'hitze',      ex:'Ich mag die Hitze nicht.',      exru:'I don\'t like the heat.' },
    { art:'die', de:'Kälte',      ru:'the cold',       ic:'kaelte',     ex:'Die Kälte kommt aus dem Osten.', exru:'The cold is coming from the east.' },
    { art:'der', de:'Frost',      ru:'frost',       ic:'frost',      ex:'In der Nacht gibt es Frost.',   exru:'There will be frost tonight.' },
    { art:'das', de:'Eis',        ru:'ice',         ic:'eis',        ex:'Auf dem See ist Eis.',          exru:'There\'s ice on the lake.' },
    { art:'das', de:'Glatteis',   ru:'black ice',     ic:'glatteis',   ex:'Vorsicht, Glatteis!',           exru:'Careful, black ice!' },
    { art:'das', de:'Thermometer',ru:'thermometer',   ic:'kaelte',     ex:'Das Thermometer zeigt null Grad.', exru:'The thermometer shows zero degrees.' }
  ]
},
{
  key: 'jahr', tab: 'Jahreszeiten', title: 'Seasons',
  hint: 'All four are masculine. The preposition is always im: im Winter.',
  items: [
    { art:'die', de:'Jahreszeit', ru:'season', ic:'jahreszeit', ex:'Welche Jahreszeit magst du?', exru:'Which season do you like?' },
    { art:'der', de:'Frühling',   ru:'spring',      ic:'fruehling',  ex:'Im Frühling wird es wärmer.',  exru:'In spring it gets warmer.' },
    { art:'der', de:'Sommer',     ru:'summer',       ic:'sommer',     ex:'Im Sommer ist es heiß.',       exru:'In summer it\'s hot.' },
    { art:'der', de:'Herbst',     ru:'fall',      ic:'herbst',     ex:'Im Herbst regnet es oft.',     exru:'In the fall it often rains.' },
    { art:'der', de:'Winter',     ru:'winter',       ic:'winter',     ex:'Im Winter schneit es.',        exru:'In winter it snows.' }
  ]
},
{
  key: 'adj', tab: 'Adjektive', title: 'Adjectives',
  hint: 'They follow the model Es ist + adjective. The form doesn\'t change.',
  items: [
    { art:'', de:'sonnig',     ru:'sunny',   ic:'sonne',    ex:'Heute ist es sonnig.',        exru:'It\'s sunny today.' },
    { art:'', de:'wolkig',     ru:'cloudy',    ic:'wolkig',   ex:'Es ist wolkig.',              exru:'It\'s cloudy.' },
    { art:'', de:'bewölkt',    ru:'overcast',   ic:'wolke',    ex:'Der Himmel ist bewölkt.',     exru:'The sky is overcast.' },
    { art:'', de:'regnerisch', ru:'rainy',   ic:'regen',    ex:'Das Wetter ist regnerisch.',  exru:'The weather is rainy.' },
    { art:'', de:'neblig',     ru:'foggy',    ic:'nebel',    ex:'Morgens ist es neblig.',      exru:'It\'s foggy in the mornings.' },
    { art:'', de:'stürmisch',  ru:'stormy',  ic:'sturm',    ex:'Es ist stürmisch am Meer.',   exru:'It\'s stormy at the seaside.' },
    { art:'', de:'heiß',       ru:'hot',      ic:'hitze',    ex:'Im Juli ist es heiß.',        exru:'It\'s hot in July.' },
    { art:'', de:'warm',       ru:'warm',      ic:'sonne',    ex:'Es ist angenehm warm.',       exru:'It\'s pleasantly warm.' },
    { art:'', de:'mild',       ru:'mild', ic:'heiter', ex:'Der Winter war mild.',     exru:'The winter was mild.' },
    { art:'', de:'kühl',       ru:'cool',  ic:'wolkig',   ex:'Am Abend wird es kühl.',      exru:'In the evening it gets cool.' },
    { art:'', de:'kalt',       ru:'cold',    ic:'kaelte',   ex:'Zieh dich an, es ist kalt.',  exru:'Get dressed, it\'s cold.' },
    { art:'', de:'eiskalt',    ru:'ice-cold', ic:'eis', ex:'Das Wasser ist eiskalt.', exru:'The water is ice-cold.' },
    { art:'', de:'trocken',    ru:'dry',       ic:'trocken',  ex:'Der Sommer war trocken.',     exru:'The summer was dry.' },
    { art:'', de:'nass',       ru:'wet',      ic:'nass',     ex:'Die Straße ist nass.',        exru:'The street is wet.' },
    { art:'', de:'schwül',     ru:'muggy',      ic:'hitze',    ex:'Vor dem Gewitter ist es schwül.', exru:'Before a thunderstorm it\'s muggy.' },
    { art:'', de:'frostig',    ru:'frosty',    ic:'frost',    ex:'Es ist frostig draußen.',     exru:'It\'s frosty outside.' }
  ]
},
{
  key: 'verb', tab: 'Verben', title: 'Verbs',
  hint: 'Almost all of them are impersonal. The subject is es, and nothing else will do.',
  items: [
    { art:'', de:'regnen',   ru:'to rain', ic:'regen',    ex:'Es regnet seit zwei Stunden.',  exru:'It\'s been raining for two hours.' },
    { art:'', de:'schneien', ru:'to snow', ic:'schnee',   ex:'Es schneit den ganzen Tag.',    exru:'It\'s snowing all day long.' },
    { art:'', de:'hageln',   ru:'to hail', ic:'hagel',    ex:'Plötzlich hagelt es.',          exru:'Suddenly it\'s hailing.' },
    { art:'', de:'donnern',  ru:'to thunder', ic:'gewitter', ex:'Es donnert laut.',           exru:'It\'s thundering loudly.' },
    { art:'', de:'blitzen',  ru:'to flash (lightning)', ic:'blitz', ex:'Es blitzt und donnert.',      exru:'There\'s thunder and lightning.' },
    { art:'', de:'scheinen', ru:'to shine',        ic:'sonne',    ex:'Die Sonne scheint hell.',       exru:'The sun is shining brightly.' },
    { art:'', de:'wehen',    ru:'to blow',           ic:'wind',     ex:'Der Wind weht stark.',          exru:'The wind is blowing hard.' },
    { art:'', de:'frieren',  ru:'to freeze, to be cold', ic:'frost', ex:'Ich friere. Es friert draußen.', exru:'I\'m freezing. It\'s freezing outside.' },
    { art:'', de:'tauen',    ru:'to thaw, to melt',          ic:'nass',     ex:'Der Schnee taut.',              exru:'The snow is melting.' }
  ]
}
];

/* ---------- 2. Грамматика ---------- */
const GRAMMATIK = [
  {
    id: 'es',
    title: 'The impersonal “es”',
    lead: '“It\'s raining.” So what is “it”? Nothing. The rain has no doer, but the sentence needs a subject. German solves it exactly like English: an empty <b>es</b> takes the seat. You can\'t drop it, or the sentence falls apart.',
    rows: [
      { de:'Es regnet.',   ru:'It\'s raining.',      ic:'regen' },
      { de:'Es schneit.',  ru:'It\'s snowing.',       ic:'schnee' },
      { de:'Es hagelt.',   ru:'It\'s hailing.',       ic:'hagel' },
      { de:'Es donnert.',  ru:'It\'s thundering.',     ic:'gewitter' },
      { de:'Es blitzt.',   ru:'There\'s lightning.', ic:'blitz' },
      { de:'Es friert.',   ru:'It\'s freezing.',         ic:'frost' },
      { de:'Es taut.',     ru:'It\'s thawing.',            ic:'nass' }
    ],
    warn: 'A classic A1 mistake: <s>Es ist regnen.</s> Nobody ever says that. The verb needs no ist: <b>Es regnet.</b>'
  },
  {
    id: 'modelle',
    title: 'Four ways to answer “Wie ist das Wetter?”',
    lead: 'One question, four different grammar models. Learn all four: native speakers switch between them freely.',
    rows: [
      { de:'Es ist sonnig.',        ru:'It\'s sunny.',        ic:'sonne',    note:'es ist + adjective' },
      { de:'Es regnet.',            ru:'It\'s raining.',      ic:'regen',    note:'es + impersonal verb' },
      { de:'Es gibt ein Gewitter.', ru:'There\'s going to be a thunderstorm.',     ic:'gewitter', note:'es gibt + Akkusativ' },
      { de:'Die Sonne scheint.',    ru:'The sun is shining.',   ic:'sonne',    note:'ordinary subject + verb' }
    ],
    warn: 'After <b>es gibt</b> it\'s always Akkusativ: es gibt <b>einen</b> Sturm, <b>ein</b> Gewitter, <b>eine</b> Wolke.'
  },
  {
    id: 'grad',
    title: 'Temperature',
    lead: 'Any number above one takes <b>sind</b>, not <b>ist</b>. And the word Grad gets no ending.',
    rows: [
      { de:'Wie viel Grad sind es?',   ru:'How many degrees is it?',        ic:'grad' },
      { de:'Es sind zwanzig Grad.',    ru:'It\'s twenty degrees.',       ic:'grad_plus' },
      { de:'Es sind minus fünf Grad.', ru:'It\'s minus five degrees.',     ic:'grad_minus' },
      { de:'Es ist ein Grad.',         ru:'It\'s one degree.',             ic:'grad',  note:'singular → ist' },
      { de:'Es ist 30 Grad heiß.',     ru:'It\'s a hot 30 degrees.',  ic:'hitze' }
    ],
    warn: 'Don\'t say <s>zwanzig Grade</s>. After a number it\'s always <b>Grad</b>.'
  },
  {
    id: 'praep',
    title: 'Prepositions',
    lead: 'Three prepositions cover almost every situation: <b>im</b> for seasons and months, <b>bei</b> for what the weather is like at the time, <b>aus</b> for where the wind comes from.',
    rows: [
      { de:'im Winter, im Sommer',   ru:'in winter, in summer',            ic:'jahreszeit' },
      { de:'im Januar, im Juli',     ru:'in January, in July',        ic:'jahreszeit' },
      { de:'bei Regen, bei Schnee',  ru:'in the rain, in the snow',         ic:'regen' },
      { de:'bei 30 Grad',            ru:'at thirty degrees',   ic:'hitze' },
      { de:'in der Sonne',           ru:'in the sun',               ic:'sonne' },
      { de:'aus dem Norden',         ru:'from the north',                ic:'wind' }
    ],
    warn: 'English says it\'s cold “out.” In German that\'s <b>draußen</b>, not *aus. Es ist kalt <b>draußen</b>.'
  },
  {
    id: 'komp',
    title: 'Comparing: warm, warmer, warmest',
    lead: 'Short adjectives with the vowels a/o/u usually get an umlaut in the comparative. With weather you run into it at every step.',
    rows: [
      { de:'warm – wärmer – am wärmsten',    ru:'warm, warmer, warmest', ic:'sonne' },
      { de:'kalt – kälter – am kältesten',   ru:'cold, colder, coldest', ic:'kaelte' },
      { de:'heiß – heißer – am heißesten',   ru:'hot, hotter, hottest',  ic:'hitze' },
      { de:'Heute ist es wärmer als gestern.', ru:'Today it\'s warmer than yesterday.',   ic:'grad_plus', note:'comparison with als' }
    ],
    warn: 'To compare, use only <b>als</b>: wärmer <b>als</b> gestern. <b>Wie</b> is for things that are equal: so warm <b>wie</b> gestern.'
  }
];

/* ---------- 3. Ложные друзья и интерференция ---------- */
const FALLEN = [
  { wrong:'Es ist regnen.',      right:'Es regnet.',            why:'The weather verb does the whole job: es + regnet, and that\'s it.' },
  { wrong:'Es ist heiter warm.',  right:'Es ist heiß.',          why:'heiß is hot, heiter is clear and bright. Don\'t mix them up.' },
  { wrong:'Zwanzig Grade.',       right:'Zwanzig Grad.',         why:'Grad doesn\'t change after a number.' },
  { wrong:'Es ist zwanzig Grad.', right:'Es sind zwanzig Grad.', why:'The plural needs sind.' },
  { wrong:'In Winter.',           right:'Im Winter.',            why:'in + dem = im. All the seasons go with im.' },
  { wrong:'Die Wetter sind gut.', right:'Das Wetter ist gut.',   why:'In this meaning das Wetter exists only in the singular.' }
];

/* ---------- 4. Прогноз погоды ---------- */
const BERICHT = {
  intro: 'Guten Morgen und herzlich willkommen zum Wetterbericht.',
  text: [
    'Im Norden ist es heute bewölkt, am Nachmittag gibt es Regen. Die Temperaturen liegen bei zwölf Grad.',
    'Im Osten bleibt es trocken, aber es weht ein starker Wind aus dem Norden.',
    'Im Süden scheint die Sonne den ganzen Tag. Es wird sehr warm, bis zu achtundzwanzig Grad.',
    'Im Westen ziehen am Abend Gewitter auf. Vorsicht: Es kann auch hageln.',
    'Und morgen? Morgen wird es kühler. Einen schönen Tag noch!'
  ],
  textru: [
    'In the north it\'s overcast today, with rain in the afternoon. Temperatures will be around twelve degrees.',
    'In the east it stays dry, but a strong wind is blowing from the north.',
    'In the south the sun shines all day. It will be very warm, up to twenty-eight degrees.',
    'In the west thunderstorms move in this evening. Careful: there may be hail too.',
    'And tomorrow? Tomorrow it gets cooler. Have a nice day!'
  ],
  cities: [
    { de:'Hamburg', ru:'Hamburg', ic:'regen',    t:12, w:'Regen' },
    { de:'Berlin',  ru:'Berlin',  ic:'wind',     t:14, w:'Wind' },
    { de:'München', ru:'Munich',  ic:'sonne',    t:28, w:'Sonne' },
    { de:'Köln',    ru:'Cologne',   ic:'gewitter', t:19, w:'Gewitter' }
  ]
};

/* ---------- 5. Диалог ---------- */
const DIALOG = [
  { who:'A', de:'Hallo Ben! Wie ist das Wetter bei euch?',            ru:'Hi Ben! What\'s the weather like where you are?' },
  { who:'B', de:'Hi! Hier regnet es schon den ganzen Tag.',           ru:'Hi! It\'s been raining here all day.' },
  { who:'A', de:'Oh nein. Wie viel Grad sind es denn?',               ru:'Oh no. How many degrees is it?' },
  { who:'B', de:'Nur elf Grad. Es ist ziemlich kühl und windig.',     ru:'Only eleven degrees. It\'s pretty cool and windy.' },
  { who:'A', de:'Bei uns ist es sonnig und warm, fast dreißig Grad.', ru:'Here it\'s sunny and warm, almost thirty degrees.' },
  { who:'B', de:'Du hast Glück! Und wie wird das Wetter morgen?',     ru:'Lucky you! And what\'s the weather going to be like tomorrow?' },
  { who:'A', de:'Morgen soll es ein Gewitter geben.',                 ru:'There\'s supposed to be a thunderstorm tomorrow.' },
  { who:'B', de:'Dann nimm einen Regenschirm mit!',                   ru:'Then take an umbrella!' }
];

/* ---------- 6. Термометр ---------- */
const TEMP_ZONES = [
  { max:-10, de:'Es ist eiskalt!',        ru:'It\'s ice-cold!',       ic:'eis',      tip:'Mütze, Schal und Handschuhe – Pflicht.', tipru:'Hat, scarf and gloves are a must.' },
  { max:-1,  de:'Es friert. Es ist frostig.', ru:'It\'s freezing.',         ic:'frost',    tip:'Vorsicht, Glatteis!',                    tipru:'Careful, black ice!' },
  { max:4,   de:'Es ist kalt.',           ru:'It\'s cold.',             ic:'kaelte',   tip:'Zieh eine dicke Jacke an.',              tipru:'Put on a thick jacket.' },
  { max:12,  de:'Es ist kühl.',           ru:'It\'s cool.',           ic:'wolkig',   tip:'Nimm eine Jacke mit.',                   tipru:'Take a jacket.' },
  { max:19,  de:'Es ist mild.',           ru:'It\'s mild.',     ic:'heiter',   tip:'Ein Pullover reicht.',                   tipru:'A sweater is enough.' },
  { max:26,  de:'Es ist warm.',           ru:'It\'s warm.',               ic:'sonne',    tip:'Perfektes Wetter zum Spazieren.',        tipru:'Perfect weather for a walk.' },
  { max:32,  de:'Es ist heiß.',           ru:'It\'s hot.',               ic:'hitze',    tip:'Trink viel Wasser!',                     tipru:'Drink lots of water!' },
  { max:99,  de:'Es ist sehr heiß!',      ru:'It\'s very hot!',         ic:'hitze',    tip:'Bleib im Schatten.',                     tipru:'Stay in the shade.' }
];

/* ---------- 7. Погодная станция (3D-мир) ---------- */
const STATIONEN = [
  { id:'klar',     ic:'sonne',    de:'Es ist sonnig.',            ru:'It\'s sunny.',            label:'Sonne' },
  { id:'wolkig',   ic:'wolkig',   de:'Es ist bewölkt.',           ru:'It\'s overcast.',            label:'Wolken' },
  { id:'regen',    ic:'regen',    de:'Es regnet.',                ru:'It\'s raining.',          label:'Regen' },
  { id:'gewitter', ic:'gewitter', de:'Es gibt ein Gewitter.',     ru:'There\'s a thunderstorm.',               label:'Gewitter' },
  { id:'schnee',   ic:'schnee',   de:'Es schneit.',               ru:'It\'s snowing.',           label:'Schnee' },
  { id:'nebel',    ic:'nebel',    de:'Es ist neblig.',            ru:'It\'s foggy.',             label:'Nebel' },
  { id:'wind',     ic:'wind',     de:'Der Wind weht stark.',      ru:'The wind is blowing hard.',       label:'Wind' },
  { id:'nacht',    ic:'mond',     de:'Es ist Nacht. Der Mond scheint.', ru:'It\'s night. The moon is shining.', label:'Nacht' }
];

/* ---------- 8. Достижения ---------- */
const ACHIEVEMENTS = [
  { id:'station', title:'Meteorologist',    desc:'Every type of weather tried' },
  { id:'words',   title:'Collector',    desc:'50 words listened to' },
  { id:'quiz',    title:'Weather master', desc:'Quiz finished without a scratch' }
];
