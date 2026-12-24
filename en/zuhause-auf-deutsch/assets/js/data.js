/* ДОМ ПО-НЕМЕЦКИ – лексический минимум A1–A2 */

const CATEGORIES = [
  { id:'all',     label:'All',        ic:'🏡' },
  { id:'wohnung', label:'Housing',      ic:'🏢' },
  { id:'zimmer',  label:'Rooms',    ic:'🚪' },
  { id:'moebel',  label:'Furniture',     ic:'🛋️' },
  { id:'kueche',  label:'Kitchen',      ic:'🍳' },
  { id:'bad',     label:'Bathroom',     ic:'🛁' },
  { id:'gemuet',  label:'Coziness',        ic:'🕯️' },
  { id:'verb',    label:'Verbs',    ic:'🔑' },
  { id:'phrase',  label:'Phrases',      ic:'💬' }
];

const VOCAB = [
  /* ───── ЖИЛЬЁ ───── */
  { cat:'wohnung', art:'das', w:'Haus',        pl:'die Häuser',      ru:'house',                 ic:'🏠', ex:['Wir wohnen in einem alten Haus.','We live in an old house.'] },
  { cat:'wohnung', art:'die', w:'Wohnung',     pl:'die Wohnungen',   ru:'apartment',            ic:'🏢', ex:['Die Wohnung ist hell und ruhig.','The apartment is bright and quiet.'] },
  { cat:'wohnung', art:'das', w:'Zimmer',      pl:'die Zimmer',      ru:'room',             ic:'🚪', ex:['Die Wohnung hat drei Zimmer.','The apartment has three rooms.'] },
  { cat:'wohnung', art:'die', w:'WG',          pl:'die WGs',         ru:'shared apartment', ic:'👥', ex:['Ich wohne in einer WG mit zwei Freunden.','I live in a shared apartment with two friends.'] },
  { cat:'wohnung', art:'der', w:'Altbau',      pl:'die Altbauten',   ru:'prewar building',         ic:'🏛️', ex:['Im Altbau sind die Decken hoch.','Prewar buildings have high ceilings.'] },
  { cat:'wohnung', art:'der', w:'Neubau',      pl:'die Neubauten',   ru:'new building',         ic:'🏗️', ex:['Der Neubau ist teurer, aber wärmer.','The new building is more expensive but warmer.'] },
  { cat:'wohnung', art:'das', w:'Erdgeschoss', pl:'–',               ru:'ground floor',         ic:'⬇️', ex:['Wir wohnen im Erdgeschoss.','We live on the ground floor.'] },
  { cat:'wohnung', art:'der', w:'Stock',       pl:'die Stockwerke',  ru:'floor, story',                ic:'🔢', ex:['Ich wohne im dritten Stock.','I live on the fourth floor (US count).'] },
  { cat:'wohnung', art:'der', w:'Aufzug',      pl:'die Aufzüge',     ru:'elevator',                ic:'🛗', ex:['Der Aufzug ist schon wieder kaputt.','The elevator is broken again.'] },
  { cat:'wohnung', art:'die', w:'Treppe',      pl:'die Treppen',     ru:'stairs',            ic:'🪜', ex:['Die Treppe knarrt bei jedem Schritt.','The stairs creak at every step.'] },
  { cat:'wohnung', art:'der', w:'Keller',      pl:'die Keller',      ru:'basement',              ic:'🔦', ex:['Die Fahrräder stehen im Keller.','The bikes are in the basement.'] },
  { cat:'wohnung', art:'der', w:'Dachboden',   pl:'die Dachböden',   ru:'attic',              ic:'📦', ex:['Auf dem Dachboden liegt alter Kram.','There\'s old junk in the attic.'] },
  { cat:'wohnung', art:'der', w:'Balkon',      pl:'die Balkone',     ru:'balcony',              ic:'🌤️', ex:['Im Sommer frühstücken wir auf dem Balkon.','In summer we have breakfast on the balcony.'] },
  { cat:'wohnung', art:'der', w:'Garten',      pl:'die Gärten',      ru:'garden, yard',                 ic:'🌳', ex:['Der Garten ist klein, aber schön.','The garden is small but beautiful.'] },
  { cat:'wohnung', art:'der', w:'Flur',        pl:'die Flure',       ru:'hallway',   ic:'🧥', ex:['Die Jacken hängen im Flur.','The jackets are hanging in the hallway.'] },
  { cat:'wohnung', art:'die', w:'Tür',         pl:'die Türen',       ru:'door',               ic:'🚪', ex:['Mach bitte die Tür zu.','Please close the door.'] },
  { cat:'wohnung', art:'das', w:'Fenster',     pl:'die Fenster',     ru:'window',                ic:'🪟', ex:['Das Fenster geht nach Süden.','The window faces south.'] },
  { cat:'wohnung', art:'die', w:'Wand',        pl:'die Wände',       ru:'wall',               ic:'🧱', ex:['An der Wand hängt ein Bild.','There\'s a picture on the wall.'] },
  { cat:'wohnung', art:'die', w:'Miete',       pl:'die Mieten',      ru:'rent',      ic:'💶', ex:['Die Miete beträgt 800 Euro.','The rent is 800 euros.'] },
  { cat:'wohnung', art:'der', w:'Vermieter',   pl:'die Vermieter',   ru:'landlord',        ic:'🤝', ex:['Der Vermieter wohnt nebenan.','The landlord lives next door.'] },
  { cat:'wohnung', art:'der', w:'Nachbar',     pl:'die Nachbarn',    ru:'neighbor',               ic:'👋', ex:['Die Nachbarn sind sehr nett.','The neighbors are very nice.'] },
  { cat:'wohnung', art:'der', w:'Umzug',       pl:'die Umzüge',      ru:'move',             ic:'🚚', ex:['Der Umzug war anstrengend.','The move was exhausting.'] },
  { cat:'wohnung', art:'der', w:'Schlüssel',   pl:'die Schlüssel',   ru:'key',                ic:'🔑', ex:['Ich habe den Schlüssel vergessen.','I forgot the key.'] },
  { cat:'wohnung', art:'der', w:'Quadratmeter',pl:'die Quadratmeter',ru:'square meter',     ic:'📐', ex:['Sie ist 60 Quadratmeter groß.','It\'s 60 square meters.'] },

  /* ───── КОМНАТЫ ───── */
  { cat:'zimmer', art:'das', w:'Wohnzimmer',   pl:'die Wohnzimmer',  ru:'living room',            ic:'🛋️', ex:['Abends sitzen wir im Wohnzimmer.','In the evening we sit in the living room.'] },
  { cat:'zimmer', art:'das', w:'Schlafzimmer', pl:'die Schlafzimmer',ru:'bedroom',             ic:'🛏️', ex:['Das Schlafzimmer ist sehr klein.','The bedroom is very small.'] },
  { cat:'zimmer', art:'die', w:'Küche',        pl:'die Küchen',      ru:'kitchen',               ic:'🧑‍🍳', ex:['In der Küche riecht es gut.','It smells good in the kitchen.'] },
  { cat:'zimmer', art:'das', w:'Badezimmer',   pl:'die Badezimmer',  ru:'bathroom',      ic:'🧼', ex:['Das Badezimmer hat kein Fenster.','The bathroom has no window.'] },
  { cat:'zimmer', art:'das', w:'Kinderzimmer', pl:'die Kinderzimmer',ru:'kids\' room',             ic:'🧸', ex:['Im Kinderzimmer liegt alles herum.','Everything\'s lying around in the kids\' room.'] },
  { cat:'zimmer', art:'das', w:'Arbeitszimmer',pl:'die Arbeitszimmer',ru:'study, home office',            ic:'💼', ex:['Ich arbeite im Arbeitszimmer.','I work in the study.'] },
  { cat:'zimmer', art:'die', w:'Toilette',     pl:'die Toiletten',   ru:'toilet',              ic:'🚽', ex:['Die Toilette ist gleich rechts.','The toilet is right there on the right.'] },
  { cat:'zimmer', art:'der', w:'Abstellraum',  pl:'die Abstellräume',ru:'storage room',            ic:'🗃️', ex:['Der Staubsauger steht im Abstellraum.','The vacuum cleaner is in the storage room.'] },
  { cat:'zimmer', art:'die', w:'Garage',       pl:'die Garagen',     ru:'garage',               ic:'🚗', ex:['Das Auto steht in der Garage.','The car is in the garage.'] },
  { cat:'zimmer', art:'der', w:'Eingang',      pl:'die Eingänge',    ru:'entrance',                ic:'🔓', ex:['Der Eingang ist auf der Rückseite.','The entrance is around the back.'] },

  /* ───── МЕБЕЛЬ ───── */
  { cat:'moebel', art:'das', w:'Sofa',         pl:'die Sofas',       ru:'sofa',               ic:'🛋️', ex:['Die Katze liegt auf dem Sofa.','The cat is lying on the sofa.'] },
  { cat:'moebel', art:'der', w:'Sessel',       pl:'die Sessel',      ru:'armchair',              ic:'💺', ex:['Opas Sessel steht am Fenster.','Grandpa\'s armchair is by the window.'] },
  { cat:'moebel', art:'der', w:'Stuhl',        pl:'die Stühle',      ru:'chair',                ic:'🪑', ex:['Wir brauchen noch zwei Stühle.','We need two more chairs.'] },
  { cat:'moebel', art:'der', w:'Tisch',        pl:'die Tische',      ru:'table',                ic:'🪵', ex:['Unter dem Tisch schläft der Hund.','The dog is sleeping under the table.'] },
  { cat:'moebel', art:'das', w:'Bett',         pl:'die Betten',      ru:'bed',             ic:'🛏️', ex:['Das Bett ist frisch bezogen.','The bed has fresh sheets.'] },
  { cat:'moebel', art:'der', w:'Schrank',      pl:'die Schränke',    ru:'wardrobe, cabinet',                ic:'🗄️', ex:['Im Schrank ist kein Platz mehr.','There\'s no more room in the wardrobe.'] },
  { cat:'moebel', art:'das', w:'Regal',        pl:'die Regale',      ru:'shelf, bookcase',      ic:'📚', ex:['Stell das Buch ins Regal.','Put the book on the shelf.'] },
  { cat:'moebel', art:'die', w:'Kommode',      pl:'die Kommoden',    ru:'dresser',               ic:'🧳', ex:['Die Kommode war vom Flohmarkt.','The dresser came from the flea market.'] },
  { cat:'moebel', art:'der', w:'Teppich',      pl:'die Teppiche',    ru:'rug',               ic:'🧵', ex:['Auf dem Teppich spielen die Kinder.','The kids are playing on the rug.'] },
  { cat:'moebel', art:'der', w:'Vorhang',      pl:'die Vorhänge',    ru:'curtain',               ic:'🎭', ex:['Zieh bitte die Vorhänge zu.','Please close the curtains.'] },
  { cat:'moebel', art:'das', w:'Kissen',       pl:'die Kissen',      ru:'pillow',             ic:'💤', ex:['Zwischen den Kissen liegt die Fernbedienung.','The remote is between the pillows.'] },
  { cat:'moebel', art:'die', w:'Decke',        pl:'die Decken',      ru:'blanket; ceiling',     ic:'🧣', ex:['Nimm dir eine Decke, es ist kalt.','Take a blanket, it\'s cold.'] },
  { cat:'moebel', art:'die', w:'Lampe',        pl:'die Lampen',      ru:'lamp',               ic:'💡', ex:['Neben der Lampe steht ein Sessel.','There\'s an armchair next to the lamp.'] },
  { cat:'moebel', art:'der', w:'Spiegel',      pl:'die Spiegel',     ru:'mirror',             ic:'🪞', ex:['Der Spiegel hängt im Flur.','The mirror is hanging in the hallway.'] },
  { cat:'moebel', art:'das', w:'Bild',         pl:'die Bilder',      ru:'picture',             ic:'🖼️', ex:['Das Bild hängt schief.','The picture is hanging crooked.'] },
  { cat:'moebel', art:'der', w:'Schreibtisch', pl:'die Schreibtische',ru:'desk',    ic:'🖥️', ex:['Auf dem Schreibtisch herrscht Chaos.','The desk is total chaos.'] },

  /* ───── КУХНЯ ───── */
  { cat:'kueche', art:'der', w:'Kühlschrank',  pl:'die Kühlschränke',ru:'refrigerator',         ic:'🧊', ex:['Der Kühlschrank ist wieder leer.','The refrigerator is empty again.'] },
  { cat:'kueche', art:'der', w:'Herd',         pl:'die Herde',       ru:'stove',               ic:'🔥', ex:['Der Herd ist noch heiß.','The stove is still hot.'] },
  { cat:'kueche', art:'der', w:'Backofen',     pl:'die Backöfen',    ru:'oven',             ic:'♨️', ex:['Der Kuchen ist im Backofen.','The cake is in the oven.'] },
  { cat:'kueche', art:'die', w:'Spülmaschine', pl:'die Spülmaschinen',ru:'dishwasher',ic:'🍽️', ex:['Räum bitte die Spülmaschine aus.','Please unload the dishwasher.'] },
  { cat:'kueche', art:'die', w:'Waschmaschine',pl:'die Waschmaschinen',ru:'washing machine', ic:'🧺', ex:['Die Waschmaschine läuft seit einer Stunde.','The washing machine has been running for an hour.'] },
  { cat:'kueche', art:'die', w:'Mikrowelle',   pl:'die Mikrowellen', ru:'microwave',       ic:'📻', ex:['In der Mikrowelle wird es schneller.','It\'ll be faster in the microwave.'] },
  { cat:'kueche', art:'der', w:'Wasserkocher', pl:'die Wasserkocher',ru:'electric kettle',       ic:'🫖', ex:['Der Wasserkocher pfeift schon.','The kettle is already whistling.'] },
  { cat:'kueche', art:'die', w:'Kaffeemaschine',pl:'die Kaffeemaschinen',ru:'coffee maker',      ic:'☕', ex:['Ohne Kaffeemaschine kein Morgen.','No coffee maker, no morning.'] },
  { cat:'kueche', art:'die', w:'Spüle',        pl:'die Spülen',      ru:'kitchen sink',      ic:'💧', ex:['In der Spüle steht schmutziges Geschirr.','There are dirty dishes in the sink.'] },
  { cat:'kueche', art:'der', w:'Müll',         pl:'–',               ru:'trash',               ic:'🗑️', ex:['Bringst du den Müll runter?','Can you take out the trash?'] },
  { cat:'kueche', art:'der', w:'Topf',         pl:'die Töpfe',       ru:'pot',            ic:'🍲', ex:['Der Topf ist zu klein.','The pot is too small.'] },
  { cat:'kueche', art:'die', w:'Pfanne',       pl:'die Pfannen',     ru:'frying pan',           ic:'🍳', ex:['Die Pfanne steht auf dem Herd.','The pan is on the stove.'] },
  { cat:'kueche', art:'das', w:'Geschirr',     pl:'–',               ru:'dishes',              ic:'🥣', ex:['Das Geschirr steht im Schrank.','The dishes are in the cabinet.'] },

  /* ───── ВАННАЯ ───── */
  { cat:'bad', art:'die', w:'Dusche',          pl:'die Duschen',     ru:'shower',                 ic:'🚿', ex:['Die Dusche ist frei.','The shower is free.'] },
  { cat:'bad', art:'die', w:'Badewanne',       pl:'die Badewannen',  ru:'bathtub',               ic:'🛁', ex:['Eine Badewanne wäre ein Traum.','A bathtub would be a dream.'] },
  { cat:'bad', art:'das', w:'Waschbecken',     pl:'die Waschbecken', ru:'bathroom sink',            ic:'🚰', ex:['Über dem Waschbecken hängt ein Spiegel.','There\'s a mirror above the sink.'] },
  { cat:'bad', art:'das', w:'Handtuch',        pl:'die Handtücher',  ru:'towel',           ic:'🧖', ex:['Das Handtuch hängt an der Tür.','The towel is hanging on the door.'] },
  { cat:'bad', art:'die', w:'Seife',           pl:'die Seifen',      ru:'soap',                ic:'🧼', ex:['Die Seife ist alle.','We\'re out of soap.'] },
  { cat:'bad', art:'die', w:'Zahnbürste',      pl:'die Zahnbürsten', ru:'toothbrush',        ic:'🪥', ex:['Meine Zahnbürste ist die blaue.','My toothbrush is the blue one.'] },
  { cat:'bad', art:'der', w:'Föhn',            pl:'die Föhne',       ru:'hair dryer',                 ic:'💨', ex:['Der Föhn liegt in der Schublade.','The hair dryer is in the drawer.'] },
  { cat:'bad', art:'die', w:'Heizung',         pl:'die Heizungen',   ru:'heating, radiator',  ic:'🌡️', ex:['Die Heizung ist kaputt.','The heating is broken.'] },

  /* ───── УЮТ ───── */
  { cat:'gemuet', art:'die', w:'Gemütlichkeit',pl:'–',               ru:'coziness (that very one)',      ic:'🕯️', ex:['Gemütlichkeit ist bei uns eine Religion.','Coziness is a religion in our house.'] },
  { cat:'gemuet', art:'die', w:'Kerze',        pl:'die Kerzen',      ru:'candle',               ic:'🔥', ex:['Zünde bitte die Kerzen an.','Please light the candles.'] },
  { cat:'gemuet', art:'die', w:'Wolldecke',    pl:'die Wolldecken',  ru:'throw blanket',                ic:'🧶', ex:['Unter der Wolldecke ist es warm.','It\'s warm under the throw.'] },
  { cat:'gemuet', art:'der', w:'Kamin',        pl:'die Kamine',      ru:'fireplace',               ic:'🏚️', ex:['Vor dem Kamin sitzt die Katze.','The cat is sitting in front of the fireplace.'] },
  { cat:'gemuet', art:'die', w:'Lichterkette', pl:'die Lichterketten',ru:'string lights',           ic:'✨', ex:['Die Lichterkette hängt am Fenster.','The string lights are hanging in the window.'] },
  { cat:'gemuet', art:'die', w:'Pflanze',      pl:'die Pflanzen',    ru:'plant',            ic:'🪴', ex:['Die Pflanze steht neben dem Fenster.','The plant is next to the window.'] },
  { cat:'gemuet', art:'der', w:'Tee',          pl:'die Tees',        ru:'tea',                 ic:'🍵', ex:['Ein Tee, eine Decke, ein Buch.','A tea, a blanket, a book.'] },
  { cat:'gemuet', art:'die', w:'Ruhe',         pl:'–',               ru:'peace and quiet',       ic:'🤫', ex:['Endlich Ruhe im Haus.','Quiet in the house at last.'] },
  { cat:'gemuet', art:'der', w:'Duft',         pl:'die Düfte',       ru:'scent',              ic:'🌸', ex:['Der Duft von frischem Brot.','The scent of fresh bread.'] },
  { cat:'gemuet', art:'das', w:'Nickerchen',   pl:'die Nickerchen',  ru:'nap', ic:'😴', ex:['Ein Nickerchen auf dem Sofa.','A nap on the sofa.'] },
  { cat:'gemuet', art:'die', w:'Katze',        pl:'die Katzen',      ru:'cat',               ic:'🐈', ex:['Die Katze springt auf das Sofa.','The cat jumps onto the sofa.'] },

  /* ───── ГЛАГОЛЫ ───── */
  { cat:'verb', art:null, w:'wohnen',      pl:'er wohnt',      ru:'to live (at an address)',   ic:'🏠', ex:['Ich wohne seit drei Jahren hier.','I\'ve lived here for three years.'] },
  { cat:'verb', art:null, w:'leben',       pl:'er lebt',       ru:'to live (in general)',           ic:'❤️', ex:['Sie lebt in Deutschland.','She lives in Germany.'] },
  { cat:'verb', art:null, w:'mieten',      pl:'er mietet',     ru:'to rent (as a tenant)',         ic:'💶', ex:['Wir mieten eine Zweizimmerwohnung.','We\'re renting a two-room apartment.'] },
  { cat:'verb', art:null, w:'vermieten',   pl:'er vermietet',  ru:'to rent out',         ic:'🔑', ex:['Er vermietet das Zimmer an Studenten.','He rents the room out to students.'] },
  { cat:'verb', art:null, w:'umziehen',    pl:'er zieht um',   ru:'to move (homes)',              ic:'🚚', ex:['Im Mai ziehen wir um.','We\'re moving in May.'] },
  { cat:'verb', art:null, w:'einrichten',  pl:'er richtet ein',ru:'to furnish',              ic:'🪑', ex:['Wir richten das Zimmer neu ein.','We\'re refurnishing the room.'] },
  { cat:'verb', art:null, w:'aufräumen',   pl:'er räumt auf',  ru:'to tidy up',        ic:'🧹', ex:['Räum bitte dein Zimmer auf.','Please tidy up your room.'] },
  { cat:'verb', art:null, w:'putzen',      pl:'er putzt',      ru:'to clean',           ic:'🧽', ex:['Samstags putzen wir die Wohnung.','On Saturdays we clean the apartment.'] },
  { cat:'verb', art:null, w:'staubsaugen', pl:'er saugt Staub',ru:'to vacuum',              ic:'🌀', ex:['Hast du schon gestaubsaugt?','Have you vacuumed yet?'] },
  { cat:'verb', art:null, w:'lüften',      pl:'er lüftet',     ru:'to air out',            ic:'🌬️', ex:['Man muss dreimal am Tag lüften.','You have to air out the place three times a day.'] },
  { cat:'verb', art:null, w:'heizen',      pl:'er heizt',      ru:'to heat',      ic:'🌡️', ex:['Im Winter heizen wir mit Gas.','In winter we heat with gas.'] },
  { cat:'verb', art:null, w:'sich ausruhen',pl:'er ruht sich aus',ru:'to rest',             ic:'😌', ex:['Ich ruhe mich eine Stunde aus.','I\'m going to rest for an hour.'] },
  { cat:'verb', art:null, w:'einladen',    pl:'er lädt ein',   ru:'to invite',              ic:'🎉', ex:['Wir laden die Nachbarn ein.','We\'re inviting the neighbors.'] },
  { cat:'verb', art:null, w:'stellen',     pl:'er stellt',     ru:'to put upright (where to) + Akk',    ic:'⬆️', ex:['Ich stelle die Vase auf den Tisch.','I\'m putting the vase on the table.'] },
  { cat:'verb', art:null, w:'stehen',      pl:'er steht',      ru:'to stand (where) + Dat',      ic:'🧍', ex:['Die Vase steht auf dem Tisch.','The vase is on the table.'] },
  { cat:'verb', art:null, w:'legen',       pl:'er legt',       ru:'to lay down (where to) + Akk',     ic:'↘️', ex:['Ich lege das Buch auf den Tisch.','I\'m putting the book on the table.'] },
  { cat:'verb', art:null, w:'liegen',      pl:'er liegt',      ru:'to lie (where) + Dat',      ic:'🛌', ex:['Das Buch liegt auf dem Tisch.','The book is on the table.'] },
  { cat:'verb', art:null, w:'hängen',      pl:'er hängt',      ru:'to hang (both meanings)',         ic:'🖼️', ex:['Das Bild hängt an der Wand.','The picture is hanging on the wall.'] },

  /* ───── ФРАЗЫ ───── */
  { cat:'phrase', art:null, w:'Wo wohnst du?',                pl:'', ru:'Where do you live?',                 ic:'❓', ex:['Wo wohnst du? In Leipzig.','Where do you live? In Leipzig.'] },
  { cat:'phrase', art:null, w:'Ich wohne in einer Wohnung.',  pl:'', ru:'I live in an apartment.',             ic:'🏢', ex:['Ich wohne in einer kleinen Wohnung.','I live in a small apartment.'] },
  { cat:'phrase', art:null, w:'Die Wohnung hat drei Zimmer.', pl:'', ru:'The apartment has three rooms.',        ic:'🚪', ex:['Die Wohnung hat drei Zimmer und einen Balkon.','The apartment has three rooms and a balcony.'] },
  { cat:'phrase', art:null, w:'Ich wohne im dritten Stock.',  pl:'', ru:'I live on the third floor (German count).',ic:'🔢', ex:['Ich wohne im dritten Stock, ohne Aufzug.','I live on the third floor (German count), no elevator.'] },
  { cat:'phrase', art:null, w:'Wie groß ist die Wohnung?',    pl:'', ru:'How big is the apartment?',      ic:'📐', ex:['Wie groß ist die Wohnung? 60 Quadratmeter.','How big is the apartment? 60 square meters.'] },
  { cat:'phrase', art:null, w:'Die Miete beträgt 800 Euro.',  pl:'', ru:'The rent is 800 euros.',    ic:'💶', ex:['Die Miete beträgt 800 Euro warm.','The rent is 800 euros with utilities.'] },
  { cat:'phrase', art:null, w:'Es gibt einen Balkon.',        pl:'', ru:'There\'s a balcony.',                   ic:'🌤️', ex:['Es gibt einen Balkon und einen Keller.','There\'s a balcony and a basement.'] },
  { cat:'phrase', art:null, w:'Es ist sehr gemütlich.',       pl:'', ru:'It\'s very cozy here.',             ic:'🕯️', ex:['Bei euch ist es sehr gemütlich.','Your place is very cozy.'] },
  { cat:'phrase', art:null, w:'Fühl dich wie zu Hause.',      pl:'', ru:'Make yourself at home.',        ic:'🤗', ex:['Komm rein, fühl dich wie zu Hause.','Come in, make yourself at home.'] },
  { cat:'phrase', art:null, w:'Ich bin zu Hause.',            pl:'', ru:'I\'m at home.',                        ic:'🏡', ex:['Ab sechs bin ich zu Hause.','I\'m at home from six on.'] },
  { cat:'phrase', art:null, w:'Ich gehe nach Hause.',         pl:'', ru:'I\'m going home.',                   ic:'🚶', ex:['Es ist spät, ich gehe nach Hause.','It\'s late, I\'m going home.'] },
  { cat:'phrase', art:null, w:'Die Wohnung ist hell.',        pl:'', ru:'The apartment is bright.',              ic:'☀️', ex:['Die Wohnung ist hell und ruhig.','The apartment is bright and quiet.'] },
  { cat:'phrase', art:null, w:'Ich suche eine Wohnung.',      pl:'', ru:'I\'m looking for an apartment.',                ic:'🔍', ex:['Ich suche eine Wohnung bis 700 Euro.','I\'m looking for an apartment up to 700 euros.'] },
  { cat:'phrase', art:null, w:'Wann kann ich sie besichtigen?',pl:'',ru:'When can I come see it?',    ic:'📅', ex:['Wann kann ich die Wohnung besichtigen?','When can I come see the apartment?'] }
];

/* ═══════ ИНТЕРАКТИВНАЯ КОМНАТА: WECHSELPRÄPOSITIONEN ═══════ */
const SPOTS = [
  { id:'sofa',    prep:'auf',    gender:'das', dat:'auf dem Sofa',      akk:'auf das Sofa',      ru:'on the sofa / onto the sofa',
    woV:'liegt',          whV:'springt',   ruWo:'The cat is lying on the sofa.',            ruWh:'The cat jumps onto the sofa.',     x:206, y:190, s:1 },
  { id:'tisch',   prep:'unter',  gender:'der', dat:'unter dem Tisch',   akk:'unter den Tisch',   ru:'under the table / in under the table',
    woV:'sitzt',          whV:'läuft',     ruWo:'The cat is sitting under the table.',           ruWh:'The cat is running under the table.',           x:306, y:234, s:.82 },
  { id:'lampe',   prep:'neben',  gender:'die', dat:'neben der Lampe',   akk:'neben die Lampe',   ru:'next to the lamp / over to the lamp',
    woV:'sitzt',          whV:'geht',      ruWo:'The cat is sitting next to the lamp.',       ruWh:'The cat is walking over to the lamp.',             x:92,  y:236, s:1 },
  { id:'fenster', prep:'vor',    gender:'das', dat:'vor dem Fenster',   akk:'vor das Fenster',   ru:'in front of the window / up to the window',
    woV:'sitzt',          whV:'läuft',     ruWo:'The cat is sitting in front of the window.',          ruWh:'The cat is running up to the window.',             x:142, y:236, s:1 },
  { id:'regal',   prep:'in',     gender:'das', dat:'im Regal',          akk:'ins Regal',         ru:'on the shelf / onto the shelf',
    woV:'sitzt',          whV:'klettert',  ruWo:'The cat is sitting on the shelf.',    ruWh:'The cat is climbing onto the shelf.',      x:348, y:116, s:.58 },
  { id:'teppich', prep:'auf',    gender:'der', dat:'auf dem Teppich',   akk:'auf den Teppich',   ru:'on the rug / onto the rug',
    woV:'schläft',        whV:'legt sich', ruWo:'The cat is sleeping on the rug.',              ruWh:'The cat is lying down on the rug.',         x:198, y:252, s:1 },
  { id:'sessel',  prep:'hinter', gender:'der', dat:'hinter dem Sessel', akk:'hinter den Sessel', ru:'behind the armchair / around behind the armchair',
    woV:'versteckt sich', whV:'läuft',     ruWo:'The cat is hiding behind the armchair.',        ruWh:'The cat is running behind the armchair.',          x:349, y:230, s:.86 }
];

/* ═══════ ТАБЛИЦА ПРЕДЛОГОВ ═══════ */
const PREPS = [
  { de:'in',       ru:'in, inside',        ic:'📥' },
  { de:'an',       ru:'at, on (vertical)',ic:'🧱' },
  { de:'auf',      ru:'on (a surface)', ic:'⬆️' },
  { de:'unter',    ru:'under',              ic:'⬇️' },
  { de:'über',     ru:'above',              ic:'🔝' },
  { de:'vor',      ru:'in front of',            ic:'⏪' },
  { de:'hinter',   ru:'behind',       ic:'⏩' },
  { de:'neben',    ru:'next to',          ic:'↔️' },
  { de:'zwischen', ru:'between',            ic:'🔀' }
];

/* ═══════ СЛИЯНИЯ ПРЕДЛОГОВ ═══════ */
const MERGES = [
  { full:'in dem',  short:'im',   ex:'im Wohnzimmer',  ru:'in the living room',  case:'Dativ' },
  { full:'in das',  short:'ins',  ex:'ins Wohnzimmer', ru:'into the living room',  case:'Akkusativ' },
  { full:'an dem',  short:'am',   ex:'am Fenster',     ru:'at the window',      case:'Dativ' },
  { full:'an das',  short:'ans',  ex:'ans Fenster',    ru:'to the window',      case:'Akkusativ' },
  { full:'auf das', short:'aufs', ex:'aufs Sofa',      ru:'onto the sofa',    case:'Akkusativ' }
];

/* ═══════ ПАРЫ ГЛАГОЛОВ ═══════ */
const PAIRS = [
  { wo:'stehen', wh:'stellen', ru:'to stand / to put upright',
    exWo:'Die Vase steht auf dem Tisch.', exWh:'Ich stelle die Vase auf den Tisch.',
    ruWo:'The vase is on the table.', ruWh:'I\'m putting the vase on the table.', ic:'🏺' },
  { wo:'liegen', wh:'legen',  ru:'to lie / to lay',
    exWo:'Das Buch liegt auf dem Bett.', exWh:'Ich lege das Buch auf das Bett.',
    ruWo:'The book is lying on the bed.', ruWh:'I\'m laying the book on the bed.', ic:'📕' },
  { wo:'hängen', wh:'hängen', ru:'to be hanging / to hang up',
    exWo:'Das Bild hängt an der Wand.', exWh:'Ich hänge das Bild an die Wand.',
    ruWo:'The picture is hanging on the wall.', ruWh:'I\'m hanging the picture on the wall.', ic:'🖼️' },
  { wo:'sitzen', wh:'setzen', ru:'to sit / to set',
    exWo:'Die Katze sitzt auf dem Stuhl.', exWh:'Ich setze die Katze auf den Stuhl.',
    ruWo:'The cat is sitting on the chair.', ruWh:'I\'m setting the cat on the chair.', ic:'🐈' }
];

/* ═══════ ДИАЛОГ: ПРОСМОТР КВАРТИРЫ ═══════ */
const DIALOG = [
  ['a','Maklerin','Kommen Sie rein. Das ist der Flur.','Come in. This is the hallway.'],
  ['b','Sie',     'Schön hell hier. Wie groß ist die Wohnung?','Nice and bright in here. How big is the apartment?'],
  ['a','Maklerin','58 Quadratmeter, zwei Zimmer.','58 square meters, two rooms.'],
  ['b','Sie',     'Und gibt es einen Balkon?','And is there a balcony?'],
  ['a','Maklerin','Ja, der Balkon geht nach Süden.','Yes, the balcony faces south.'],
  ['b','Sie',     'In welchem Stock sind wir?','What floor are we on?'],
  ['a','Maklerin','Im dritten. Leider ohne Aufzug.','The third (the fourth in the US). No elevator, unfortunately.'],
  ['b','Sie',     'Wie hoch ist die Miete?','How much is the rent?'],
  ['a','Maklerin','800 Euro warm, inklusive Heizung.','800 euros with utilities, heating included.'],
  ['b','Sie',     'Sehr gemütlich. Ich melde mich morgen.','Very cozy. I\'ll get back to you tomorrow.']
];

/* ═══════ ТЕСТ ═══════ */
const QUIZ = [
  { q:'Die Katze liegt ___ Sofa.', opts:['auf dem','auf das','auf der'], a:0,
    hint:'Wo? A state, no movement → Dativ. das Sofa → dem Sofa.' },
  { q:'Die Katze springt ___ Sofa.', opts:['auf dem','auf das','auf den'], a:1,
    hint:'Wohin? Movement toward a goal → Akkusativ. Neuter doesn\'t change in Akkusativ: das Sofa.' },
  { q:'Ich hänge das Bild ___ Wand.', opts:['an der','an die','an das'], a:1,
    hint:'hängen (to hang something up) = movement → Akkusativ. die Wand → an die Wand.' },
  { q:'Das Bild hängt ___ Wand.', opts:['an der','an die','am'], a:0,
    hint:'hängen (to be hanging) = state → Dativ. die Wand → an der Wand.' },
  { q:'in + dem =', opts:['ins','im','am'], a:1,
    hint:'in dem → im. And in das → ins. In everyday speech you can\'t skip these contractions.' },
  { q:'Ich gehe ___ Küche.', opts:['in der','in die','im'], a:1,
    hint:'gehen = movement → Akkusativ. die Küche → in die Küche.' },
  { q:'___ Wohnung', opts:['der','die','das'], a:1,
    hint:'die Wohnung. Every noun with the suffix -ung is feminine, no exceptions.' },
  { q:'I\'m at home:', opts:['Ich bin nach Hause.','Ich bin zu Hause.','Ich bin im Hause.'], a:1,
    hint:'zu Hause is a state (I\'m at home). nach Hause is a direction (going home).' },
  { q:'“There\'s a balcony”:', opts:['Es gibt ein Balkon.','Es gibt einen Balkon.','Es ist ein Balkon.'], a:1,
    hint:'es gibt always takes Akkusativ. der Balkon → einen Balkon.' },
  { q:'Der Staubsauger steht ___ Abstellraum.', opts:['im','ins','in den'], a:0,
    hint:'stehen = state → Dativ. der Abstellraum → in dem = im.' }
];
