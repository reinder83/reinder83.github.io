// Voegt de uitbreidingen samen met de kaarten uit cards.js, en weet wat elke kaart extra nodig heeft.
const NL_SOORT = SOORTNAAM;
const LIGGEND = ['Gebeurtenis','Bezienswaardigheid','Project','Spoor','Bondgenoot','Eigenschap','Profetie'];
const LANDS = [];
for (const [set, tekst] of Object.entries(UITBREIDING)) for (const regel of tekst.split('\n')) {
  const [name, enName, kind, prijs, ed, soorten, nodig, labels, uitleg, ...punten] = regel.split('|');
  const [, cost, debt, pot] = prijs.match(/^(\d+)(?:\+(\d+))?(P?)$/), codes = nodig.split(',').filter(Boolean);
  const types = soorten.split(',').map(t => NL_SOORT[t]), b = labels.replace(/>/g, ' ').replace('?', ' ');
  const roles = (types.includes('Actie') && /A[2-9]/.test(b) ? 'v' : '') + (/K([2-9]|\*)/.test(b) ? 'd' : '') + (codes.includes('t') ? 't' : '') + (/B/.test(b) ? 'b' : '') + (types.includes('Aanval') ? 'a' : '') + (types.includes('Overwinning') && !codes.some(x => x.startsWith('S:')) ? 'p' : '');
  const c = {name, en:enName || name, set, cost:+cost, debt:+(debt || 0), pot:!!pot, ed:+ed, types, roles, needs:codes.filter(x => x !== 't'), noPrice:LIGGEND.includes(types[0]) && !['Gebeurtenis','Project'].includes(types[0]) || ['Gunst','Spreuk','Status','Artefact'].includes(types[0])};
  UITLEG[name] = uitleg; DETAILS[name] = punten; BONUS[name] = labels; EN[name] = c.en.split(' / ')[0];
  if (kind === 'K') CARDS.push(c);
  else { Object.assign(c, {text:uitleg, extra:true}); EXTRA.push(c); if (kind === 'L') { c.land = true; LANDS.push(c); } }
  if (types.includes('Duurzaam') && kind === 'K') REGELS[0][0].push(name);
  if (types.includes('Reactie') && kind === 'K') REGELS[1][0].push(name);
  if (types.includes('Overwinning') && types.length > 1 && kind === 'K') REGELS[2][0].push(name);
}
const byEn = en => [...CARDS, ...EXTRA].find(c => c.en === en || EN[c.name] === en && !c.types);
const metSoort = t => EXTRA.filter(c => c.types && c.types[0] === t).map(c => c.name);
const names = list => list.map(n => byEn(n).name);

// Extra stapels: code -> kaarten en de regel bij Klaarleggen. "ook" haalt er andere codes bij.
const GROEPEN = {
 VL:{cards:['Vloek'], line:n => `${(n-1)*10} Vloeken`},
 RU:{cards:['Ruïnes'], line:n => `${(n-1)*10} Ruïnes, geschud, bovenste open`},
 BU:{cards:['Buit'], line:() => 'De stapel Buit, naast de voorraad'},
 KR:{cards:['Krankzinnige'], line:() => 'De Krankzinnigen, naast de voorraad'},
 HU:{cards:['Huurling'], line:() => 'De Huurlingen, naast de voorraad'},
 PO:{cards:['Toverdrank'], line:() => 'De stapel Toverdranken, in de voorraad'},
 PZ:{cards:names(['Bag of Gold','Diadem','Followers','Princess','Trusty Steed']), line:() => 'De 5 Prijzen, naast de voorraad'},
 RW:{cards:names(['Coronet','Courser','Demesne','Housecarl','Huge Turnip','Renown']), line:n => `De 6 Beloningen, ${n === 2 ? '1 van elk' : '2 van elk'}, naast de voorraad`},
 PAG:{cards:names(['Treasure Hunter','Warrior','Hero','Champion']), line:() => 'Roofridder, Krijger, Held en Kampioen, naast de voorraad'},
 PEA:{cards:names(['Soldier','Fugitive','Disciple','Teacher']), line:() => 'Landknecht, Vluchteling, Leerknecht en Leermeester, naast de voorraad'},
 BOON:{cards:metSoort('Gunst'), ook:['WISP'], line:() => 'De 12 Gunsten, geschud en gedekt'},
 HEX:{cards:[...metSoort('Spreuk'), ...names(['Envious / Deluded','Miserable / Twice Miserable'])], ook:['VL'], line:() => 'De 12 Spreuken, geschud en gedekt, met de kaarten Jaloers/Misleid en Ellendig'},
 WISP:{cards:names(["Will-o'-Wisp"]), line:() => 'De Dwaallichten, naast de voorraad'},
 IMP:{cards:names(['Imp']), line:() => 'De Duiveltjes, naast de voorraad'},
 GHO:{cards:names(['Ghost']), line:() => 'De Geesten, naast de voorraad'},
 WISH:{cards:names(['Wish']), line:() => 'De Wensen, naast de voorraad'},
 BAT:{cards:names(['Bat']), line:() => 'De Vleermuizen, naast de voorraad'},
 ZOM:{cards:names(['Zombie Apprentice','Zombie Mason','Zombie Spy']), line:() => 'De 3 Zombies, open bij de vernietigde kaarten'},
 LIT:{cards:names(['Lost in the Woods']), line:() => 'De kaart Verdwaald in het Bos'},
 HOR:{cards:names(['Horse']), line:() => 'De Paarden, naast de voorraad'},
 LOOT:{cards:names(['Loot']), line:() => 'De Buit van Plunderen, geschud en gedekt, naast de voorraad'},
};
// Fiches en tableaus: code -> regel bij Klaarleggen, en uitleg bij de regels.
const FICHES = {
 V:['De puntenfiches.', 'Puntenfiches', 'Fiches die aan het eind elk 1 punt waard zijn. Je houdt ze bij je en ze zitten niet in je deck.'],
 D:['De schuldfiches.', 'Schuld', 'Sommige kaarten koop je met schuld in plaats van geld. Zolang je schuld hebt, mag je niets kopen. In je koopfase los je 1 schuld af met 1 geld.'],
 C:['De munten voor geldkisten en dorpsbewoners.', 'Geldkisten en dorpsbewoners', 'Spaarfiches. Een geldkist lever je in je koopfase in voor +1 geld, een dorpsbewoner in je actiefase voor +1 actie. Je bewaart ze zo lang je wilt.'],
 E:['Voor iedereen een verbanningstableau.', 'Verbannen', 'Verbannen kaarten liggen op je eigen tableau. Ze zitten niet in je deck, maar tellen aan het eind wel mee. Pak je later dezelfde kaart, dan mag je alle verbannen exemplaren daarvan afleggen, zodat ze weer meedoen.'],
 R:['Voor iedereen een herbergtableau.', 'Herbergtableau', 'Een reservekaart leg je na het spelen op je tableau. Daar blijft hij tot je hem oproept op het moment dat op de kaart staat. Oproepen kost geen actie.'],
 J:['Voor iedereen een reisfiche, open.', 'Reisfiche', 'Je hebt 1 reisfiche. Het begint open. Elke keer dat een kaart dat zegt, draai je het om, en je kijkt daarna of het open of dicht ligt.'],
 T:['Voor iedereen de eigen fiches, zoals +1 kaart en -1 geld.', 'Eigen fiches', 'Een plusfiche ligt op een stapel en geeft alleen jou een bonus als je zo\'n kaart speelt. Het fiche -1 kaart: je trekt de eerstvolgende keer 1 kaart minder. Het fiche -1 geld: de eerstvolgende keer krijg je 1 geld minder. Daarna haal je het weg.'],
 F:['De diensten: iedereen begint met 1 dienst.', 'Diensten', 'Een Liaison levert diensten op. Die geef je uit aan de Bondgenoot die in dit spel meedoet.'],
};
const codesVan = Object.fromEntries([['Vloek','VL'],['Ruïnes','RU'],['Buit','BU'],['Krankzinnige','KR'],['Huurling','HU']].flatMap(([x, k]) => NEEDS[x].map(n => [n, k])).reduce((m, [n, k]) => m.set(n, [...(m.get(n) || []), k]), new Map()));
const codes = c => [...(c.needs || codesVan[c.name] || []), ...(c.pot ? ['PO'] : [])];

// Kaarten die bij het klaarleggen om een keuze vragen: [welke kaarten mogen, uit het spel zelf?, regel].
const koninkrijk = c => !c.debt && !c.pot, soort = (c, t) => (c.types || typesOf(c.name)).includes(t);
const KEUZE = {
 'Young Witch':[c => koninkrijk(c) && [2,3].includes(c.cost), false, x => `${x} als elfde stapel: de Banstapel (voor Jonge Heks).`],
 'Ferryman':[c => koninkrijk(c) && [3,4].includes(c.cost), false, x => `${x} naast de voorraad (voor Ferryman).`],
 'Riverboat':[c => koninkrijk(c) && c.cost === 5 && soort(c, 'Actie') && !soort(c, 'Duurzaam'), false, x => `1 kaart ${x} opzij (voor Riverboat).`],
 'Way of the Mouse':[c => koninkrijk(c) && [2,3].includes(c.cost) && soort(c, 'Actie'), false, x => `1 kaart ${x} opzij (voor Spoor van de Muis).`],
 'Approaching Army':[c => soort(c, 'Aanval'), false, x => `${x} als extra stapel in de voorraad (voor Approaching Army).`],
 'Obelisk':[c => soort(c, 'Actie'), true, x => `De Obelisk hoort in dit spel bij ${x}.`],
};
for (const c of LANDS) if (c.types[0] === 'Eigenschap') KEUZE[c.en] = [x => (soort(x, 'Actie') || soort(x, 'Geld')) && !soort(x, 'Overwinning'), true, x => `${c.name} hoort in dit spel bij ${x}.`];

// Losse regels bij het klaarleggen, per Engelse naam.
const KLAAR = {
 'Trade Route':() => 'Op elke stapel overwinningskaarten 1 fiche, en het handelsroutetableau.',
 'Baker':() => 'Iedereen begint met 1 geldkist (voor Bakker).',
 'Castles':n => n === 2 ? 'Van elk Kasteel 1: 8 kaarten, op volgorde van prijs, de goedkoopste boven.' : 'Alle 12 Kastelen op volgorde van prijs, de goedkoopste boven.',
 'Port':() => 'Alle 12 Zeehavens.',
 'Druid':() => 'Voor Druïde: 3 Gunsten open naast de voorraad.',
 'Importer':() => 'Iedereen krijgt 4 diensten extra (voor Importeur).',
 'Black Market':() => 'De Black Market-stapel: van een aantal koninkrijkkaarten die niet meedoen telkens 1 kaart, geschud.',
 'Tax':() => 'Op elke stapel in de voorraad 1 schuld (voor Belasting).',
 'Aqueduct':() => '8 puntenfiches op Zilver en 8 op Goud (voor Aquaduct).',
 'Defiled Shrine':() => '2 puntenfiches op elke actiestapel die niet Verzamel is (voor Geschonden Altaar).',
};
for (const x of ['Arena','Basilica','Baths','Battlefield','Colonnade','Labyrinth']) KLAAR[x] = n => `${n*6} puntenfiches op ${byEn(x).name}.`;
const ZONNEN = {2:5, 3:8, 4:10, 5:12, 6:13};

const SPLIT_REGEL = 'Alleen de bovenste kaart van een gemengde stapel is te koop. Sommige kaarten laten je een stapel draaien: alle bovenste gelijke kaarten gaan dan onderop.';
const SOORT_UITLEG = {
 Nacht:'Speel je in de nachtfase, die na je koopfase komt. Je mag er zo veel spelen als je wilt, zonder acties.',
 Reserve:'Leg je na het spelen op je herbergtableau. Later roep je hem op.',
 Reiziger:'Leg je hem aan het eind van je beurt af, dan mag je hem ruilen voor de volgende kaart uit de reeks.',
 Verzamel:'Op de stapel van deze kaart komen puntenfiches te liggen.',
 Lot:'Kan een Gunst opleveren. De bovenste Gunst wordt omgedraaid en je doet wat er staat.',
 Doem:'Deelt Spreuken uit. De bovenste Spreuk wordt omgedraaid en geldt voor iedereen die hem krijgt.',
 Ziel:'Een kaart die niet te koop is, je krijgt hem alleen via andere kaarten.',
 Erfstuk:'Een geldkaart waarmee iedereen begint, in plaats van een van de 7 Kopers.',
 Kasteel:'Een van de Kastelen uit de Kastelenstapel.',
 Liaison:'Levert diensten op, voor de Bondgenoot van dit spel.',
 Voorteken:'Haalt zonnen weg van de Profetie. Is de laatste zon weg, dan geldt de Profetie voor iedereen tot het einde.',
 Schaduw:'Heeft een andere achterkant. Je mag hem ook spelen als hij nog in je trekstapel zit. Bij het schudden leg je hem onderop.',
 Prijs:'Er is er maar 1 van elk. Je wint hem met Toernooi.',
 Beloning:'Niet te koop. Je krijgt hem met Joust.',
 Artefact:'Er is er maar 1 van. Je houdt hem tot een ander hem van je overneemt.',
 Gebeurtenis:'Ligt naast de voorraad. Je kunt hem in je koopfase kopen in plaats van een kaart. Je doet meteen wat er staat en de kaart blijft liggen.',
 Bezienswaardigheid:'Ligt naast de voorraad en geldt het hele spel voor iedereen. Je kunt hem niet kopen.',
 Project:'Koop je 1 keer en je legt er je blokje op. Daarna geldt hij voor jou tot het einde. Je mag er hooguit 2 hebben.',
 Spoor:'Speel je een actiekaart, dan mag je doen wat op het Spoor staat in plaats van wat op de kaart staat.',
 Bondgenoot:'Ligt naast de voorraad. Iedereen kan er zijn diensten aan uitgeven.',
 Eigenschap:'Hoort bij een van de tien stapels en geeft alle kaarten daarvan iets extra.',
 Profetie:'Doet nog niets zolang er zonnen op liggen. Daarna geldt hij voor iedereen.',
};

// Aanbevolen sets en combinaties met de nieuwe kaarten.
for (const regel of AANBEVOLEN.split('\n')) {
  const [name, cards, lands = '', opties = '', keuzes = ''] = regel.split('|');
  OFFICIAL.push({id:'o' + OFFICIAL.length, name, cards:cards.split(','), lands:lands.split(',').filter(Boolean), shelters:opties.includes('s'), colony:opties.includes('k'), picks:Object.fromEntries(keuzes.split(',').filter(Boolean).map(k => k.split('=')))});
}
COMBOS.push(...[
 ['Alchemistenlab', 'Alchemist,University,Apothecary', 'Met een Toverdrank op tafel gaan je Alchemisten steeds terug op je trekstapel. Universiteit en Apotheker houden de motor draaiend.'],
 ['Wijngaard', "Vineyard,University,Scrying Pool", 'Elke 3 actiekaarten maken een Wijnberg 1 punt meer waard. Universiteit pakt gratis acties en Visioen trekt ze allemaal.'],
 ['Grote markt', "Grand Market,Worker's Village,Peddler,Quarry", 'Speel veel goedkope acties. Steengroeve en Venter maken de rest bijna gratis.'],
 ['Schatkamer vol', 'Bank,Hoard,Venture,Monument', 'Alles draait om geldkaarten. Bank wordt meer waard met elke geldkaart op tafel.'],
 ['Eén van elk', 'Menagerie,Hunting Party,Fairgrounds,Hamlet', 'Koop zo veel mogelijk verschillende kaarten. Menagerie en Jachtgezelschap belonen dat elke beurt, Kermisterrein aan het eind.'],
 ['Volle geldkisten', 'Baker,Butcher,Candlestick Maker,Plaza', 'Spaar geldkisten op en geef ze in een klap uit aan een dure kaart.'],
 ['Tunnelgoud', 'Tunnel,Oasis,Inn,Embassy', 'Leg je Tunnel af met Oase, Herberg of Ambassade en pak elke keer een Goud.'],
 ['Snelweg', 'Highway,Border Village,Haggler,Margrave', 'Elke Hoofdweg maakt alles goedkoper. Met een extra koop haal je meerdere kaarten per beurt.'],
 ['Op reis', 'Page,Port,Royal Carriage,Ratcatcher', 'Maak van je Wapenknecht een Kampioen. Koninklijke Koets speelt je beste kaart nog een keer.'],
 ['Op de reservebank', 'Coin of the Realm,Duplicate,Wine Merchant,Transmogrify', 'Leg kaarten klaar op je herbergtableau en gebruik ze op precies het goede moment.'],
 ['Puntenoogst', "Temple,Groundskeeper,Farmers' Market,Chariot Race", 'Verzamel puntenfiches zonder je deck vol puntenkaarten te stoppen.'],
 ['Stadse schulden', 'City Quarter,Royal Blacksmith,Capital,Villa', 'Koop nu, betaal later. Schuld brengt je snel aan sterke kaarten.'],
 ['Nachtwerk', "Devil's Workshop,Den of Sin,Night Watchman,Monastery", 'Na je koopfase begint de nacht pas. Deze kaarten kosten je geen acties.'],
 ['Geluk en onheil', 'Bard,Pixie,Tracker,Skulk', 'Gunsten voor jezelf en Spreuken voor de anderen.'],
 ['Drukke werkplaats', 'Inventor,Mountain Village,Seer,Sculptor', 'Uitvinder maakt alles goedkoper en geeft een gratis kaart. Speel er een paar achter elkaar.'],
 ['Trouwe knechten', 'Recruiter,Acting Troupe,Scholar,Silk Merchant', 'Dorpsbewoners geven acties wanneer jij ze nodig hebt, dus je kunt vol inzetten op trekken.'],
 ['Paardenstal', 'Livery,Paddock,Hostelry,Groom', 'Paarden geven 2 kaarten en een actie. Verzamel er een hele kudde.'],
 ['In ballingschap', 'Sanctuary,Bounty Hunter,Camel Train,Displace', 'Verban je zwakke kaarten in plaats van ze te vernietigen. Je punten tellen aan het eind gewoon mee.'],
 ['Goede vrienden', 'Underling,Guildmaster,Sycophant,Town', 'Spaar diensten en gebruik de Bondgenoot elke beurt.'],
 ['Op strooptocht', 'Pickaxe,Sack of Loot,Jewelled Egg,Search', 'Zo veel mogelijk Buit binnenhalen: sterke geldkaarten die je niet kunt kopen.'],
 ['Onder zeil', 'Longship,Crew,Cabin Boy,Flagship', 'Bijna alles werkt door in je volgende beurt, dus je begint steeds met een voorsprong.'],
 ['Rijzende zon', 'Tea House,Poet,Rustic Village,River Shrine', 'Haal samen de zonnen weg en laat de Profetie uitkomen op het moment dat het jou past.'],
 ['Uit de schaduw', 'Alley,Fishmonger,Ronin,Tanuki', 'Schaduwkaarten speel je rechtstreeks uit je trekstapel. Je hebt ze dus bijna altijd bij de hand.'],
].map(([name, cards, why]) => ({name, cards:names(cards.split(',')), why})));
MONEY.push(...CARDS.filter(c => c.needs && !c.roles.includes('p') && (soort(c, 'Geld') || /(^|\s)[GW][2-9]/.test((BONUS[c.name] || '').split(/[?>]/)[0]))).map(c => c.name));
DEFENCE.push(...names(['Horse Traders','Guardian','Guard Dog','Watchtower','Caravan Guard','Clerk']));
