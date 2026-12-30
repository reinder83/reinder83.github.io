// The words the app uses for card types, badges and rules. Everything is in our own words;
// the text on the card itself decides.

// Type of card: [name, explanation]. Types without an explanation only show their name.
export const TYPES = {
  Curse: ['Vloek', 'Kost je 1 punt aan het eind. Je krijgt hem door een kaart van een ander.'],
  Ruins: ['Ruïne', 'Zwakke actiekaarten die je deck vervuilen.'],
  Shelter: ['Onderdak', 'Startkaarten in plaats van Landgoederen. Ze liggen niet in de voorraad.'],
  Action: ['Actie', 'Speel je in je actiefase. Je mag er 1 per beurt spelen, plus 1 voor elke +1 actie.'],
  Treasure: ['Geld', 'Speel je in je koopfase, zo veel als je wilt.'],
  Victory: ['Overwinning', 'Telt alleen aan het eind, voor punten.'],
  Attack: ['Aanval', 'Hindert de andere spelers. Reacties zoals Slotgracht kunnen helpen.'],
  Reaction: ['Reactie', 'Mag je ook uit je hand gebruiken op het moment dat op de kaart staat.'],
  Duration: ['Duurzaam', 'Werkt ook in je volgende beurt en blijft zo lang liggen.'],
  Looter: ['Plunderaar', 'Brengt Ruïnes in het spel.'],
  Knight: ['Ridder', 'Elke Ridder is anders. Alleen de bovenste is te koop.'],
  Command: ['Bevel', 'Speelt een andere kaart, die zelf op zijn plek blijft.'],
  Night: [
    'Nacht',
    'Speel je in de nachtfase, die na je koopfase komt. Je mag er zo veel spelen als je wilt, zonder acties.',
  ],
  Reserve: ['Reserve', 'Leg je na het spelen op je herbergtableau. Later roep je hem op.'],
  Traveller: [
    'Reiziger',
    'Leg je hem aan het eind van je beurt af, dan mag je hem ruilen voor de volgende kaart uit de reeks.',
  ],
  Gathering: ['Verzamel', 'Op de stapel van deze kaart komen puntenfiches te liggen.'],
  Fate: ['Lot', 'Kan een Gunst opleveren. De bovenste Gunst wordt omgedraaid en je doet wat er staat.'],
  Doom: [
    'Doem',
    'Deelt Spreuken uit. De bovenste Spreuk wordt omgedraaid en geldt voor iedereen die hem krijgt.',
  ],
  Spirit: ['Ziel', 'Een kaart die niet te koop is, je krijgt hem alleen via andere kaarten.'],
  Heirloom: ['Erfstuk', 'Een geldkaart waarmee iedereen begint, in plaats van een van de 7 Kopers.'],
  Castle: ['Kasteel', 'Een van de Kastelen uit de Kastelenstapel.'],
  Liaison: ['Liaison', 'Levert diensten op, voor de Bondgenoot van dit spel.'],
  Omen: [
    'Voorteken',
    'Haalt zonnen weg van de Profetie. Is de laatste zon weg, dan geldt de Profetie voor iedereen tot het einde.',
  ],
  Shadow: [
    'Schaduw',
    'Heeft een andere achterkant. Je mag hem ook spelen als hij nog in je trekstapel zit. Bij het schudden leg je hem onderop.',
  ],
  Prize: ['Prijs', 'Er is er maar 1 van elk. Je wint hem met Toernooi.'],
  Reward: ['Beloning', 'Niet te koop. Je krijgt hem met Joust.'],
  Artifact: ['Artefact', 'Er is er maar 1 van. Je houdt hem tot een ander hem van je overneemt.'],
  Event: [
    'Gebeurtenis',
    'Ligt naast de voorraad. Je kunt hem in je koopfase kopen in plaats van een kaart. Je doet meteen wat er staat en de kaart blijft liggen.',
  ],
  Landmark: [
    'Bezienswaardigheid',
    'Ligt naast de voorraad en geldt het hele spel voor iedereen. Je kunt hem niet kopen.',
  ],
  Project: [
    'Project',
    'Koop je 1 keer en je legt er je blokje op. Daarna geldt hij voor jou tot het einde. Je mag er hooguit 2 hebben.',
  ],
  Way: [
    'Spoor',
    'Speel je een actiekaart, dan mag je doen wat op het Spoor staat in plaats van wat op de kaart staat.',
  ],
  Ally: ['Bondgenoot', 'Ligt naast de voorraad. Iedereen kan er zijn diensten aan uitgeven.'],
  Trait: ['Eigenschap', 'Hoort bij een van de tien stapels en geeft alle kaarten daarvan iets extra.'],
  Prophecy: ['Profetie', 'Doet nog niets zolang er zonnen op liggen. Daarna geldt hij voor iedereen.'],
  Augur: ['Voorspellers'],
  Clash: ['Conflict'],
  Fort: ['Fort'],
  Odyssey: ['Zwerftocht'],
  Townsfolk: ['Stedeling'],
  Wizard: ['Tovenaar'],
  Zombie: ['Zombie'],
  Boon: ['Gunst'],
  Hex: ['Spreuk'],
  State: ['Status'],
  Loot: ['Buit'],
};

// What a card can give you: [singular, plural, icon].
export const BADGES = {
  cards: ['kaart', 'kaarten', 'draw'],
  actions: ['actie', 'acties', 'village'],
  buys: ['aanschaf', 'aanschaf', 'buy'],
  coins: ['geld', 'geld', 'treasure'],
  worth: ['geld', 'geld', 'treasure'],
  points: ['punt', 'punten', 'victory'],
  coffers: ['geldkist', 'geldkisten', 'buy'],
  villagers: ['dorpsbewoner', 'dorpsbewoners', 'village'],
  favors: ['dienst', 'diensten', 'favor'],
  tokens: ['puntenfiche', 'puntenfiches', 'victory'],
  suns: ['zon', 'zonnen', 'sun'],
  debt: ['schuld', 'schuld', 'debt'],
};

// Rules that only show when a card in the game needs them.
export const GROUP_RULES = {
  duration: [
    'Duurzame kaarten',
    'Deze kaarten werken ook in je volgende beurt. Laat ze op tafel liggen en leg ze pas af aan het eind van de beurt waarin ze voor het laatst iets doen. In dit spel: ',
  ],
  reaction: [
    'Reactiekaarten',
    'Je mag ze ook gebruiken op het moment dat op de kaart staat, vaak in de beurt van een ander. In dit spel: ',
  ],
  doubleType: [
    'Dubbele kaarten',
    'Je speelt ze als actie of geld, en aan het eind zijn ze ook punten waard. In dit spel: ',
  ],
  onTrash: [
    'Iets krijgen bij vernietigen',
    'Deze kaarten doen iets als ze worden vernietigd, ook als een ander dat veroorzaakt. In dit spel: ',
  ],
};
export const SPLIT_PILE_RULE = [
  'Gemengde stapels',
  'Alleen de bovenste kaart van een gemengde stapel is te koop. Sommige kaarten laten je een stapel draaien: alle bovenste gelijke kaarten gaan dan onderop.',
];
export const OVERPAY_RULE = [
  'Meer betalen',
  'Bij kaarten die dat zeggen mag je bij het kopen meer geld uitgeven dan de prijs. Voor elk geld extra krijg je iets. Dat werkt alleen als je de kaart koopt, niet als je hem gratis pakt.',
];

export const BASIC_RULES = [
  [
    'Je beurt',
    'Eerst de actiefase: speel 1 actiekaart, en meer als je +acties krijgt. Dan de koopfase: speel je geldkaarten en koop 1 kaart, en 1 meer voor elke +1 aanschaf (een extra koop). Leg daarna alles af wat je speelde en nog in je hand hebt, en trek 5 nieuwe kaarten.',
  ],
  [
    'Kopen en pakken',
    'Kopen doe je met geld in je koopfase. Pakken is gratis, omdat een kaart dat zegt. Allebei gaan naar je aflegstapel, tenzij er iets anders staat.',
  ],
  [
    'Afleggen en vernietigen',
    'Afgelegde kaarten komen terug als je schudt. Vernietigde kaarten zijn voorgoed uit je deck en liggen op een eigen stapel.',
  ],
  ['Trekstapel leeg', 'Schud je aflegstapel en ga verder met trekken.'],
  [
    'Einde van het spel',
    'Aan het eind van een beurt als de Provincies op zijn, of als 3 stapels uit de voorraad leeg zijn (4 stapels bij 5 of 6 spelers). De meeste punten wint. Bij gelijke stand wint wie minder beurten had.',
  ],
];

// Tokens and mats: what to put ready, and the rule that goes with it.
export const TOKENS = {
  'victory-tokens': {
    ready: 'De puntenfiches.',
    rule: [
      'Puntenfiches',
      'Fiches die aan het eind elk 1 punt waard zijn. Je houdt ze bij je en ze zitten niet in je deck.',
    ],
  },
  debt: {
    ready: 'De schuldfiches.',
    rule: [
      'Schuld',
      'Sommige kaarten koop je met schuld in plaats van geld. Zolang je schuld hebt, mag je niets kopen. In je koopfase los je 1 schuld af met 1 geld.',
    ],
  },
  coffers: {
    ready: 'De munten voor geldkisten en dorpsbewoners.',
    rule: [
      'Geldkisten en dorpsbewoners',
      'Spaarfiches. Een geldkist lever je in je koopfase in voor +1 geld, een dorpsbewoner in je actiefase voor +1 actie. Je bewaart ze zo lang je wilt.',
    ],
  },
  exile: {
    ready: 'Voor iedereen een verbanningstableau.',
    rule: [
      'Verbannen',
      'Verbannen kaarten liggen op je eigen tableau. Ze zitten niet in je deck, maar tellen aan het eind wel mee. Pak je later dezelfde kaart, dan mag je alle verbannen exemplaren daarvan afleggen, zodat ze weer meedoen.',
    ],
  },
  tavern: {
    ready: 'Voor iedereen een herbergtableau.',
    rule: [
      'Herbergtableau',
      'Een reservekaart leg je na het spelen op je tableau. Daar blijft hij tot je hem oproept op het moment dat op de kaart staat. Oproepen kost geen actie.',
    ],
  },
  journey: {
    ready: 'Voor iedereen een reisfiche, open.',
    rule: [
      'Reisfiche',
      'Je hebt 1 reisfiche. Het begint open. Elke keer dat een kaart dat zegt, draai je het om, en je kijkt daarna of het open of dicht ligt.',
    ],
  },
  'adventure-tokens': {
    ready: 'Voor iedereen de eigen fiches, zoals +1 kaart en -1 geld.',
    rule: [
      'Eigen fiches',
      "Een plusfiche ligt op een stapel en geeft alleen jou een bonus als je zo'n kaart speelt. Het fiche -1 kaart: je trekt de eerstvolgende keer 1 kaart minder. Het fiche -1 geld: de eerstvolgende keer krijg je 1 geld minder. Daarna haal je het weg.",
    ],
  },
  favors: {
    ready: 'De diensten: iedereen begint met 1 dienst.',
    rule: [
      'Diensten',
      'Een Liaison levert diensten op. Die geef je uit aan de Bondgenoot die in dit spel meedoet.',
    ],
  },
};
