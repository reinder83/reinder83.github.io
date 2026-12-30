// Small groups of cards that work well together. The names and explanations are shown in the app.
import { t } from '../language.js';

export const COMBOS = [
  {
    id: 'village-engine',
    name: t('Village engine', 'Dorpsmotor'),
    cards: ['Village', 'Smithy', 'Militia'],
    why: t(
      "Village gives Actions, Smithy gives cards. That way you play long turns, while Militia keeps the other players' hands small.",
      'Dorp geeft acties, Smidse geeft kaarten. Zo speel je lange beurten, terwijl Militie de hand van de anderen klein houdt.',
    ),
  },
  {
    id: 'clean-slate',
    name: t('Clean slate', 'Schone lei'),
    cards: ['Chapel', 'Laboratory', 'Market', 'Festival'],
    why: t(
      'Quickly trash your Coppers and Estates with Chapel. With a small deck you draw almost everything, every turn.',
      'Gooi met Kapel snel je Kopers en Landgoederen weg. Met een klein deck trek je bijna alles, elke beurt.',
    ),
  },
  {
    id: 'gardens-rush',
    name: t('Gardens rush', 'Tuinenrace'),
    cards: ['Gardens', 'Workshop', 'Bureaucrat'],
    why: t(
      'Workshop and Bureaucrat quickly make your deck bigger, and that makes every Gardens worth more.',
      'Werkplaats en Bureaucraat maken je deck snel dik, en dat maakt elke Tuinen meer waard.',
    ),
  },
  {
    id: 'duke-battle',
    name: t('Battle of the Dukes', 'Hertogenstrijd'),
    cards: ['Duke', 'Baron', 'Merchant Ship'],
    why: t(
      'Skip the Provinces: buy Duchies and then Dukes. Merchant Ship helps you reach $5 every time.',
      'Sla de Provincies over: koop Hertogdommen en daarna Hertogen. Handelsschip helpt je elke keer aan 5 geld.',
    ),
  },
  {
    id: 'bridge-builder',
    name: t('Bridge builder', 'Bruggenbouwer'),
    cards: ['Bridge', 'Throne Room', 'Mining Village', 'Courtyard'],
    why: t(
      'Every Bridge makes everything $1 cheaper. Play a few, doubled with Throne Room, and buy a whole stack in one turn.',
      'Elke Brug maakt alles 1 goedkoper. Speel er een paar, met Troonzaal dubbel, en koop een stapel in één beurt.',
    ),
  },
  {
    id: 'conspiracy',
    name: t('The conspiracy', 'Het complot'),
    cards: ['Conspirator', 'Pawn', 'Market', 'Cellar'],
    why: t(
      'First play two cheap Actions. From the third Action on, Conspirator also gives a card and an Action.',
      'Speel eerst twee goedkope acties. Vanaf de derde actie geeft Samenzweerder ook een kaart en een actie.',
    ),
  },
  {
    id: 'torture-chamber',
    name: t('Torture chamber', 'Folterkelder'),
    cards: ['Torturer', 'Village', 'Mining Village'],
    why: t(
      'With enough villages you play several Torturers per turn. Mean, and very strong.',
      'Met genoeg dorpen speel je meerdere Folteraars per beurt. Gemeen, en erg sterk.',
    ),
  },
  {
    id: 'tactician-without-treasures',
    name: t('Tactician without Treasures', 'Strateeg zonder schatten'),
    cards: ['Tactician', 'Festival', 'Bazaar', 'Cellar'],
    why: t(
      'Get your money from Actions, and only then play Tactician. You discard an almost empty hand and start the next turn with 5 extra cards.',
      'Haal je geld uit acties, speel dan pas Strateeg. Je legt een bijna lege hand af en begint de volgende beurt met 5 extra kaarten.',
    ),
  },
  {
    id: 'treasure-hunters',
    name: t('Treasure hunters', 'Schatzoekers'),
    cards: ['Treasure Map', 'Warehouse', 'Haven', 'Cellar'],
    why: t(
      'Two Treasure Maps at once give you 4 Golds. Warehouse, Haven and Cellar bring them together in your hand.',
      'Twee Schatkaarten tegelijk leveren 4 Goud op. Pakhuis, Haven en Kelder brengen ze samen in je hand.',
    ),
  },
  {
    id: 'busy-harbour',
    name: t('Busy harbour', 'Drukke haven'),
    cards: ['Wharf', 'Fishing Village', 'Lighthouse'],
    why: t(
      'Fishing Village and Wharf also work on your next turn, so you keep having big hands.',
      'Vissersdorp en Scheepswerf werken ook in je volgende beurt, zodat je grote handen blijft houden.',
    ),
  },
  {
    id: 'indestructible',
    name: t('Indestructible', 'Onverwoestbaar'),
    cards: ['Fortress', 'Procession', 'Remodel', 'Death Cart'],
    why: t(
      'Fortress returns to your hand when it is trashed. So keep feeding it to Procession, Remodel or Death Cart.',
      'Vesting komt terug in je hand als hij wordt weggegooid. Voer hem dus steeds aan Optocht, Verbouwing of Dodenkar.',
    ),
  },
  {
    id: 'rat-plague',
    name: t('Rat plague', 'Rattenplaag'),
    cards: ['Rats', 'Altar', 'Remodel'],
    why: t(
      'Rats multiply and give a card when you trash them. Turn them into better cards with Altar and Remodel.',
      'Ratten vermenigvuldigen zich en geven een kaart als je ze weggooit. Maak er met Altaar en Verbouwing betere kaarten van.',
    ),
  },
  {
    id: 'gold-from-scrap',
    name: t('Gold from scrap', 'Goud uit afval'),
    cards: ['Market Square', 'Chapel', 'Forager', 'Junk Dealer'],
    why: t(
      'Trash a card, discard Market Square and you get a Gold. All the other cards here love to trash.',
      'Gooi een kaart weg, leg Marktplein af en je krijgt Goud. Alle andere kaarten hier gooien graag weg.',
    ),
  },
  {
    id: 'counterfeiters',
    name: t('Counterfeiters', 'Valsemunters'),
    cards: ['Counterfeit', 'Bandit Camp', 'Pillage'],
    why: t(
      'Counterfeit plays a Spoils twice: $6. Bandit Camp and Pillage supply the Spoils.',
      'Vals Geld speelt een Buit twee keer: 6 geld. Bandietenkamp en Plundering leveren de Buit.',
    ),
  },
  {
    id: 'silver-fleet',
    name: t('Silver fleet', 'Zilvervloot'),
    cards: ['Feodum', 'Trading Post', 'Bureaucrat'],
    why: t(
      'Feodum is worth more VP for every 3 Silvers. Trading Post and Bureaucrat supply the Silver.',
      'Feodum is meer punten waard met elke 3 Zilver. Handelspost en Bureaucraat zorgen voor het Zilver.',
    ),
  },
  {
    id: 'poor-but-happy',
    name: t('Poor but happy', 'Arm maar gelukkig'),
    cards: ['Poor House', 'Chapel', 'Festival', 'Wandering Minstrel'],
    why: t(
      'Poor House gives $4, minus $1 for each Treasure in your hand. So trash your Coppers.',
      'Armenhuis geeft 4 geld, min 1 per schatkaart in je hand. Gooi je Kopers dus weg.',
    ),
  },
  {
    id: 'among-the-ruins',
    name: t('Among the ruins', 'Tussen de ruïnes'),
    cards: ['Cultist', 'Forager', 'Wandering Minstrel'],
    why: t(
      'Cultists hand out Ruins and play each other. Clean up your own junk with Forager.',
      'Cultisten delen Ruïnes uit en spelen elkaar door. Ruim je eigen rommel op met Jager-Verzamelaar.',
    ),
  },
  {
    id: 'pirate-bay',
    name: t('Pirate bay', 'Piratenbaai'),
    cards: ['Pirate', 'Corsair', 'Sailor', 'Blockade'],
    why: t(
      'A game full of buccaneers: attack Treasures and supplies, and use Sailor to play a new Duration card right away.',
      'Een spel vol zeeschuimers: val schatten en bevoorrading aan, en speel met Matroos een nieuwe duurzame kaart meteen.',
    ),
  },
  {
    id: 'ghost-ship',
    name: t('Ghost ship', 'Spookschip'),
    cards: ['Pirate Ship', 'Cutpurse', 'Ghost Ship', 'Lighthouse'],
    why: t(
      'Attacks from all sides. Lighthouse is your only safe haven.',
      'Aanvallen van alle kanten. Vuurtoren is je enige veilige haven.',
    ),
  },
  {
    id: 'alchemist-lab',
    name: t("Alchemist's lab", 'Alchemistenlab'),
    cards: ['Alchemist', 'University', 'Apothecary'],
    why: t(
      'With a Potion in play, your Alchemists keep going back on top of your deck. University and Apothecary keep the engine running.',
      'Met een Toverdrank op tafel gaan je Alchemisten steeds terug op je trekstapel. Universiteit en Apotheker houden de motor draaiend.',
    ),
  },
  {
    id: 'vineyard',
    name: t('Vineyard', 'Wijngaard'),
    cards: ['Vineyard', 'University', 'Scrying Pool'],
    why: t(
      'Every 3 Action cards make a Vineyard worth 1 VP more. University gains Actions for free and Scrying Pool draws them all.',
      'Elke 3 actiekaarten maken een Wijnberg 1 punt meer waard. Universiteit pakt gratis acties en Visioen trekt ze allemaal.',
    ),
  },
  {
    id: 'grand-market',
    name: t('Grand market', 'Grote markt'),
    cards: ['Grand Market', "Worker's Village", 'Peddler', 'Quarry'],
    why: t(
      'Play lots of cheap Actions. Quarry and Peddler make the rest almost free.',
      'Speel veel goedkope acties. Steengroeve en Venter maken de rest bijna gratis.',
    ),
  },
  {
    id: 'full-treasury',
    name: t('Full treasury', 'Schatkamer vol'),
    cards: ['Bank', 'Hoard', 'Venture', 'Monument'],
    why: t(
      'It is all about Treasures. Bank is worth more with every Treasure in play.',
      'Alles draait om geldkaarten. Bank wordt meer waard met elke geldkaart op tafel.',
    ),
  },
  {
    id: 'one-of-each',
    name: t('One of each', 'Eén van elk'),
    cards: ['Menagerie', 'Hunting Party', 'Fairgrounds', 'Hamlet'],
    why: t(
      'Buy as many different cards as possible. Menagerie and Hunting Party reward that every turn, Fairgrounds at the end.',
      'Koop zo veel mogelijk verschillende kaarten. Menagerie en Jachtgezelschap belonen dat elke beurt, Kermisterrein aan het eind.',
    ),
  },
  {
    id: 'full-coffers',
    name: t('Full coffers', 'Volle geldkisten'),
    cards: ['Baker', 'Butcher', 'Candlestick Maker', 'Plaza'],
    why: t(
      'Save up Coffers and spend them all at once on an expensive card.',
      'Spaar geldkisten op en geef ze in een klap uit aan een dure kaart.',
    ),
  },
  {
    id: 'tunnel-gold',
    name: t('Tunnel gold', 'Tunnelgoud'),
    cards: ['Tunnel', 'Oasis', 'Inn', 'Embassy'],
    why: t(
      'Discard your Tunnel with Oasis, Inn or Embassy and gain a Gold every time.',
      'Leg je Tunnel af met Oase, Herberg of Ambassade en pak elke keer een Goud.',
    ),
  },
  {
    id: 'highway',
    name: t('Highway', 'Snelweg'),
    cards: ['Highway', 'Border Village', 'Haggler', 'Margrave'],
    why: t(
      'Every Highway makes everything cheaper. With an extra Buy you get several cards per turn.',
      'Elke Hoofdweg maakt alles goedkoper. Met een extra koop haal je meerdere kaarten per beurt.',
    ),
  },
  {
    id: 'travelling',
    name: t('Travelling', 'Op reis'),
    cards: ['Page', 'Port', 'Royal Carriage', 'Ratcatcher'],
    why: t(
      'Turn your Page into a Champion. Royal Carriage plays your best card once more.',
      'Maak van je Wapenknecht een Kampioen. Koninklijke Koets speelt je beste kaart nog een keer.',
    ),
  },
  {
    id: 'reserves',
    name: t('In reserve', 'Op de reservebank'),
    cards: ['Coin of the Realm', 'Duplicate', 'Wine Merchant', 'Transmogrify'],
    why: t(
      'Put cards ready on your Tavern mat and use them at exactly the right moment.',
      'Leg kaarten klaar op je herbergtableau en gebruik ze op precies het goede moment.',
    ),
  },
  {
    id: 'point-harvest',
    name: t('Point harvest', 'Puntenoogst'),
    cards: ['Temple', 'Groundskeeper', "Farmers' Market", 'Chariot Race'],
    why: t(
      'Collect VP tokens without filling your deck with Victory cards.',
      'Verzamel puntenfiches zonder je deck vol puntenkaarten te stoppen.',
    ),
  },
  {
    id: 'city-debts',
    name: t('City debts', 'Stadse schulden'),
    cards: ['City Quarter', 'Royal Blacksmith', 'Capital', 'Villa'],
    why: t(
      'Buy now, pay later. Debt quickly gets you strong cards.',
      'Koop nu, betaal later. Schuld brengt je snel aan sterke kaarten.',
    ),
  },
  {
    id: 'night-work',
    name: t('Night work', 'Nachtwerk'),
    cards: ["Devil's Workshop", 'Den of Sin', 'Night Watchman', 'Monastery'],
    why: t(
      'The night only starts after your Buy phase. These cards do not cost you any Actions.',
      'Na je koopfase begint de nacht pas. Deze kaarten kosten je geen acties.',
    ),
  },
  {
    id: 'fortune-and-misfortune',
    name: t('Fortune and misfortune', 'Geluk en onheil'),
    cards: ['Bard', 'Pixie', 'Tracker', 'Skulk'],
    why: t(
      'Boons for yourself and Hexes for the others.',
      'Gunsten voor jezelf en Spreuken voor de anderen.',
    ),
  },
  {
    id: 'busy-workshop',
    name: t('Busy workshop', 'Drukke werkplaats'),
    cards: ['Inventor', 'Mountain Village', 'Seer', 'Sculptor'],
    why: t(
      'Inventor makes everything cheaper and gives you a free card. Play a few in a row.',
      'Uitvinder maakt alles goedkoper en geeft een gratis kaart. Speel er een paar achter elkaar.',
    ),
  },
  {
    id: 'loyal-servants',
    name: t('Loyal servants', 'Trouwe knechten'),
    cards: ['Recruiter', 'Acting Troupe', 'Scholar', 'Silk Merchant'],
    why: t(
      'Villagers give you Actions when you need them, so you can go all in on drawing cards.',
      'Dorpsbewoners geven acties wanneer jij ze nodig hebt, dus je kunt vol inzetten op trekken.',
    ),
  },
  {
    id: 'stables',
    name: t('Stables', 'Paardenstal'),
    cards: ['Livery', 'Paddock', 'Hostelry', 'Groom'],
    why: t(
      'Horses give 2 cards and an Action. Collect a whole herd.',
      'Paarden geven 2 kaarten en een actie. Verzamel er een hele kudde.',
    ),
  },
  {
    id: 'in-exile',
    name: t('In exile', 'In ballingschap'),
    cards: ['Sanctuary', 'Bounty Hunter', 'Camel Train', 'Displace'],
    why: t(
      'Exile your weak cards instead of trashing them. Your VP still count at the end.',
      'Verban je zwakke kaarten in plaats van ze te vernietigen. Je punten tellen aan het eind gewoon mee.',
    ),
  },
  {
    id: 'good-friends',
    name: t('Good friends', 'Goede vrienden'),
    cards: ['Underling', 'Guildmaster', 'Sycophant', 'Town'],
    why: t(
      'Save up Favors and use the Ally every turn.',
      'Spaar diensten en gebruik de Bondgenoot elke beurt.',
    ),
  },
  {
    id: 'raiding',
    name: t('Raiding', 'Op strooptocht'),
    cards: ['Pickaxe', 'Sack of Loot', 'Jewelled Egg', 'Search'],
    why: t(
      'Bring in as much Loot as possible: strong Treasures that you cannot buy.',
      'Zo veel mogelijk Buit binnenhalen: sterke geldkaarten die je niet kunt kopen.',
    ),
  },
  {
    id: 'under-sail',
    name: t('Under sail', 'Onder zeil'),
    cards: ['Longship', 'Crew', 'Cabin Boy', 'Flagship'],
    why: t(
      'Almost everything carries over into your next turn, so you always start with a head start.',
      'Bijna alles werkt door in je volgende beurt, dus je begint steeds met een voorsprong.',
    ),
  },
  {
    id: 'rising-sun',
    name: t('Rising sun', 'Rijzende zon'),
    cards: ['Tea House', 'Poet', 'Rustic Village', 'River Shrine'],
    why: t(
      'Remove the Sun tokens together and let the Prophecy come true at the moment that suits you.',
      'Haal samen de zonnen weg en laat de Profetie uitkomen op het moment dat het jou past.',
    ),
  },
  {
    id: 'from-the-shadows',
    name: t('From the shadows', 'Uit de schaduw'),
    cards: ['Alley', 'Fishmonger', 'Ronin', 'Tanuki'],
    why: t(
      'You play Shadow cards straight from your deck, so you almost always have them at hand.',
      'Schaduwkaarten speel je rechtstreeks uit je trekstapel. Je hebt ze dus bijna altijd bij de hand.',
    ),
  },
];
