// The words the app uses for card types, badges and rules. Everything is in our own words;
// the text on the card itself decides.
import { t } from '../language.js';

// Type of card: [name, explanation]. Types without an explanation only show their name.
export const TYPES = {
  Curse: [
    t('Curse', 'Vloek'),
    t(
      "Costs you 1 VP at the end. You get it from another player's card.",
      'Kost je 1 punt aan het eind. Je krijgt hem door een kaart van een ander.',
    ),
  ],
  Ruins: [
    t('Ruins', 'Ruïne'),
    t('Weak Action cards that clog up your deck.', 'Zwakke actiekaarten die je deck vervuilen.'),
  ],
  Shelter: [
    t('Shelter', 'Onderdak'),
    t(
      'Starting cards instead of Estates. They are not in the Supply.',
      'Startkaarten in plaats van Landgoederen. Ze liggen niet in de voorraad.',
    ),
  ],
  Action: [
    t('Action', 'Actie'),
    t(
      'Play it in your Action phase. You may play 1 per turn, plus 1 for every +1 Action.',
      'Speel je in je actiefase. Je mag er 1 per beurt spelen, plus 1 voor elke +1 actie.',
    ),
  ],
  Treasure: [
    t('Treasure', 'Geld'),
    t('Play it in your Buy phase, as many as you like.', 'Speel je in je koopfase, zo veel als je wilt.'),
  ],
  Victory: [
    t('Victory', 'Overwinning'),
    t('Only counts at the end, for points.', 'Telt alleen aan het eind, voor punten.'),
  ],
  Attack: [
    t('Attack', 'Aanval'),
    t(
      'Hinders the other players. Reactions such as Moat can help.',
      'Hindert de andere spelers. Reacties zoals Slotgracht kunnen helpen.',
    ),
  ],
  Reaction: [
    t('Reaction', 'Reactie'),
    t(
      'You may also use it from your hand at the moment the card mentions.',
      'Mag je ook uit je hand gebruiken op het moment dat op de kaart staat.',
    ),
  ],
  Duration: [
    t('Duration', 'Duurzaam'),
    t(
      'Also works on your next turn, and stays in play until then.',
      'Werkt ook in je volgende beurt en blijft zo lang liggen.',
    ),
  ],
  Looter: [t('Looter', 'Plunderaar'), t('Brings Ruins into the game.', 'Brengt Ruïnes in het spel.')],
  Knight: [
    t('Knight', 'Ridder'),
    t(
      'Every Knight is different. Only the top one can be bought.',
      'Elke Ridder is anders. Alleen de bovenste is te koop.',
    ),
  ],
  Command: [
    t('Command', 'Bevel'),
    t(
      'Plays another card, which itself stays where it is.',
      'Speelt een andere kaart, die zelf op zijn plek blijft.',
    ),
  ],
  Night: [
    t('Night', 'Nacht'),
    t(
      'Play it in the Night phase, which comes after your Buy phase. You may play as many as you like, without using Actions.',
      'Speel je in de nachtfase, die na je koopfase komt. Je mag er zo veel spelen als je wilt, zonder acties.',
    ),
  ],
  Reserve: [
    t('Reserve', 'Reserve'),
    t(
      'After playing it, put it on your Tavern mat. Later you call it.',
      'Leg je na het spelen op je herbergtableau. Later roep je hem op.',
    ),
  ],
  Traveller: [
    t('Traveller', 'Reiziger'),
    t(
      'When you discard it at the end of your turn, you may exchange it for the next card in the series.',
      'Leg je hem aan het eind van je beurt af, dan mag je hem ruilen voor de volgende kaart uit de reeks.',
    ),
  ],
  Gathering: [
    t('Gathering', 'Verzamel'),
    t(
      'VP tokens collect on the pile of this card.',
      'Op de stapel van deze kaart komen puntenfiches te liggen.',
    ),
  ],
  Fate: [
    t('Fate', 'Lot'),
    t(
      'Can give you a Boon. The top Boon is turned over and you do what it says.',
      'Kan een Gunst opleveren. De bovenste Gunst wordt omgedraaid en je doet wat er staat.',
    ),
  ],
  Doom: [
    t('Doom', 'Doem'),
    t(
      'Hands out Hexes. The top Hex is turned over and applies to everyone who receives it.',
      'Deelt Spreuken uit. De bovenste Spreuk wordt omgedraaid en geldt voor iedereen die hem krijgt.',
    ),
  ],
  Spirit: [
    t('Spirit', 'Ziel'),
    t(
      'A card that cannot be bought; you only get it through other cards.',
      'Een kaart die niet te koop is, je krijgt hem alleen via andere kaarten.',
    ),
  ],
  Heirloom: [
    t('Heirloom', 'Erfstuk'),
    t(
      'A Treasure that everyone starts with, instead of one of the 7 Coppers.',
      'Een geldkaart waarmee iedereen begint, in plaats van een van de 7 Kopers.',
    ),
  ],
  Castle: [
    t('Castle', 'Kasteel'),
    t('One of the Castles from the Castles pile.', 'Een van de Kastelen uit de Kastelenstapel.'),
  ],
  Liaison: [
    t('Liaison', 'Liaison'),
    t('Gives you Favors, for the Ally of this game.', 'Levert diensten op, voor de Bondgenoot van dit spel.'),
  ],
  Omen: [
    t('Omen', 'Voorteken'),
    t(
      'Removes Sun tokens from the Prophecy. Once the last one is gone, the Prophecy applies to everyone until the end.',
      'Haalt zonnen weg van de Profetie. Is de laatste zon weg, dan geldt de Profetie voor iedereen tot het einde.',
    ),
  ],
  Shadow: [
    t('Shadow', 'Schaduw'),
    t(
      'Has a different back. You may also play it while it is still in your deck. When you shuffle, put it at the bottom.',
      'Heeft een andere achterkant. Je mag hem ook spelen als hij nog in je trekstapel zit. Bij het schudden leg je hem onderop.',
    ),
  ],
  Prize: [
    t('Prize', 'Prijs'),
    t(
      'There is only 1 of each. You win it with Tournament.',
      'Er is er maar 1 van elk. Je wint hem met Toernooi.',
    ),
  ],
  Reward: [
    t('Reward', 'Beloning'),
    t('Cannot be bought. You get it with Joust.', 'Niet te koop. Je krijgt hem met Joust.'),
  ],
  Artifact: [
    t('Artifact', 'Artefact'),
    t(
      'There is only 1 of it. You keep it until another player takes it from you.',
      'Er is er maar 1 van. Je houdt hem tot een ander hem van je overneemt.',
    ),
  ],
  Event: [
    t('Event', 'Gebeurtenis'),
    t(
      'Lies next to the Supply. In your Buy phase you can buy it instead of a card. You do what it says right away, and the card stays there.',
      'Ligt naast de voorraad. Je kunt hem in je koopfase kopen in plaats van een kaart. Je doet meteen wat er staat en de kaart blijft liggen.',
    ),
  ],
  Landmark: [
    t('Landmark', 'Bezienswaardigheid'),
    t(
      'Lies next to the Supply and applies to everyone for the whole game. You cannot buy it.',
      'Ligt naast de voorraad en geldt het hele spel voor iedereen. Je kunt hem niet kopen.',
    ),
  ],
  Project: [
    t('Project', 'Project'),
    t(
      'You buy it once and put your cube on it. From then on it works for you until the end. You may have at most 2.',
      'Koop je 1 keer en je legt er je blokje op. Daarna geldt hij voor jou tot het einde. Je mag er hooguit 2 hebben.',
    ),
  ],
  Way: [
    t('Way', 'Spoor'),
    t(
      'When you play an Action card, you may do what the Way says instead of what the card says.',
      'Speel je een actiekaart, dan mag je doen wat op het Spoor staat in plaats van wat op de kaart staat.',
    ),
  ],
  Ally: [
    t('Ally', 'Bondgenoot'),
    t(
      'Lies next to the Supply. Everyone can spend their Favors on it.',
      'Ligt naast de voorraad. Iedereen kan er zijn diensten aan uitgeven.',
    ),
  ],
  Trait: [
    t('Trait', 'Eigenschap'),
    t(
      'Belongs to one of the ten piles and gives all of its cards something extra.',
      'Hoort bij een van de tien stapels en geeft alle kaarten daarvan iets extra.',
    ),
  ],
  Prophecy: [
    t('Prophecy', 'Profetie'),
    t(
      'Does nothing as long as there are Sun tokens on it. After that it applies to everyone.',
      'Doet nog niets zolang er zonnen op liggen. Daarna geldt hij voor iedereen.',
    ),
  ],
  Augur: [t('Augur', 'Voorspellers')],
  Clash: [t('Clash', 'Conflict')],
  Fort: [t('Fort', 'Fort')],
  Odyssey: [t('Odyssey', 'Zwerftocht')],
  Townsfolk: [t('Townsfolk', 'Stedeling')],
  Wizard: [t('Wizard', 'Tovenaar')],
  Zombie: [t('Zombie', 'Zombie')],
  Boon: [t('Boon', 'Gunst')],
  Hex: [t('Hex', 'Spreuk')],
  State: [t('State', 'Status')],
  Loot: [t('Loot', 'Buit')],
};

// What a card can give you: [singular, plural, icon].
export const BADGES = {
  cards: [t('Card', 'kaart'), t('Cards', 'kaarten'), 'draw'],
  actions: [t('Action', 'actie'), t('Actions', 'acties'), 'village'],
  buys: [t('Buy', 'aanschaf'), t('Buys', 'aanschaf'), 'buy'],
  coins: [t('coin', 'geld'), t('coins', 'geld'), 'treasure'],
  worth: [t('coin', 'geld'), t('coins', 'geld'), 'treasure'],
  points: [t('VP', 'punt'), t('VP', 'punten'), 'victory'],
  coffers: [t('Coffers', 'geldkist'), t('Coffers', 'geldkisten'), 'buy'],
  villagers: [t('Villager', 'dorpsbewoner'), t('Villagers', 'dorpsbewoners'), 'village'],
  favors: [t('Favor', 'dienst'), t('Favors', 'diensten'), 'favor'],
  tokens: [t('VP token', 'puntenfiche'), t('VP tokens', 'puntenfiches'), 'victory'],
  suns: [t('Sun', 'zon'), t('Suns', 'zonnen'), 'sun'],
  debt: [t('Debt', 'schuld'), t('Debt', 'schuld'), 'debt'],
};

// Rules that only show when a card in the game needs them.
export const GROUP_RULES = {
  duration: [
    t('Duration cards', 'Duurzame kaarten'),
    t(
      'These cards also work on your next turn. Leave them in play, and only discard them at the end of the turn in which they last do something. In this game: ',
      'Deze kaarten werken ook in je volgende beurt. Laat ze op tafel liggen en leg ze pas af aan het eind van de beurt waarin ze voor het laatst iets doen. In dit spel: ',
    ),
  ],
  reaction: [
    t('Reaction cards', 'Reactiekaarten'),
    t(
      "You may also use them at the moment the card mentions, often on another player's turn. In this game: ",
      'Je mag ze ook gebruiken op het moment dat op de kaart staat, vaak in de beurt van een ander. In dit spel: ',
    ),
  ],
  doubleType: [
    t('Cards with two uses', 'Dubbele kaarten'),
    t(
      'You play them as an Action or Treasure, and at the end they are also worth VP. In this game: ',
      'Je speelt ze als actie of geld, en aan het eind zijn ze ook punten waard. In dit spel: ',
    ),
  ],
  onTrash: [
    t('Something extra when trashed', 'Iets krijgen bij vernietigen'),
    t(
      'These cards do something when they are trashed, also when another player causes it. In this game: ',
      'Deze kaarten doen iets als ze worden vernietigd, ook als een ander dat veroorzaakt. In dit spel: ',
    ),
  ],
};
export const SPLIT_PILE_RULE = [
  t('Mixed piles', 'Gemengde stapels'),
  t(
    'Only the top card of a mixed pile can be bought. Some cards let you rotate a pile: then all identical cards on top go to the bottom.',
    'Alleen de bovenste kaart van een gemengde stapel is te koop. Sommige kaarten laten je een stapel draaien: alle bovenste gelijke kaarten gaan dan onderop.',
  ),
];
export const OVERPAY_RULE = [
  t('Overpaying', 'Meer betalen'),
  t(
    'For cards that say so, you may spend more money than the price when you buy them. You get something for every extra $1. This only works when you buy the card, not when you gain it for free.',
    'Bij kaarten die dat zeggen mag je bij het kopen meer geld uitgeven dan de prijs. Voor elk geld extra krijg je iets. Dat werkt alleen als je de kaart koopt, niet als je hem gratis pakt.',
  ),
];

export const BASIC_RULES = [
  [
    t('Your turn', 'Je beurt'),
    t(
      'First the Action phase: play 1 Action card, and more if you get +Actions. Then the Buy phase: play your Treasures and buy 1 card, and 1 more for every +1 Buy. After that, discard everything you played and everything left in your hand, and draw 5 new cards.',
      'Eerst de actiefase: speel 1 actiekaart, en meer als je +acties krijgt. Dan de koopfase: speel je geldkaarten en koop 1 kaart, en 1 meer voor elke +1 aanschaf (een extra koop). Leg daarna alles af wat je speelde en nog in je hand hebt, en trek 5 nieuwe kaarten.',
    ),
  ],
  [
    t('Buying and gaining', 'Kopen en pakken'),
    t(
      'You buy with money in your Buy phase. Gaining is free, because a card says so. Both go to your discard pile, unless stated otherwise.',
      'Kopen doe je met geld in je koopfase. Pakken is gratis, omdat een kaart dat zegt. Allebei gaan naar je aflegstapel, tenzij er iets anders staat.',
    ),
  ],
  [
    t('Discarding and trashing', 'Afleggen en vernietigen'),
    t(
      'Discarded cards come back when you shuffle. Trashed cards are out of your deck for good and go to a pile of their own.',
      'Afgelegde kaarten komen terug als je schudt. Vernietigde kaarten zijn voorgoed uit je deck en liggen op een eigen stapel.',
    ),
  ],
  [
    t('Deck empty', 'Trekstapel leeg'),
    t('Shuffle your discard pile and continue drawing.', 'Schud je aflegstapel en ga verder met trekken.'),
  ],
  [
    t('End of the game', 'Einde van het spel'),
    t(
      'At the end of a turn when the Provinces are gone, or when 3 piles in the Supply are empty (4 piles with 5 or 6 players). Most VP wins. In a tie, the player who had fewer turns wins.',
      'Aan het eind van een beurt als de Provincies op zijn, of als 3 stapels uit de voorraad leeg zijn (4 stapels bij 5 of 6 spelers). De meeste punten wint. Bij gelijke stand wint wie minder beurten had.',
    ),
  ],
];

// Tokens and mats: what to put ready, and the rule that goes with it.
export const TOKENS = {
  'victory-tokens': {
    ready: t('The VP tokens.', 'De puntenfiches.'),
    rule: [
      t('VP tokens', 'Puntenfiches'),
      t(
        'Tokens that are each worth 1 VP at the end. You keep them with you; they are not part of your deck.',
        'Fiches die aan het eind elk 1 punt waard zijn. Je houdt ze bij je en ze zitten niet in je deck.',
      ),
    ],
  },
  debt: {
    ready: t('The Debt tokens.', 'De schuldfiches.'),
    rule: [
      t('Debt', 'Schuld'),
      t(
        'Some cards you buy with Debt instead of money. As long as you have Debt, you cannot buy anything. In your Buy phase you pay off 1 Debt with $1.',
        'Sommige kaarten koop je met schuld in plaats van geld. Zolang je schuld hebt, mag je niets kopen. In je koopfase los je 1 schuld af met 1 geld.',
      ),
    ],
  },
  coffers: {
    ready: t('The coins for Coffers and Villagers.', 'De munten voor geldkisten en dorpsbewoners.'),
    rule: [
      t('Coffers and Villagers', 'Geldkisten en dorpsbewoners'),
      t(
        'Tokens you save up. Spend a Coffers in your Buy phase for +$1, or a Villager in your Action phase for +1 Action. You can keep them as long as you like.',
        'Spaarfiches. Een geldkist lever je in je koopfase in voor +1 geld, een dorpsbewoner in je actiefase voor +1 actie. Je bewaart ze zo lang je wilt.',
      ),
    ],
  },
  exile: {
    ready: t('An Exile mat for everyone.', 'Voor iedereen een verbanningstableau.'),
    rule: [
      t('Exile', 'Verbannen'),
      t(
        'Exiled cards lie on your own mat. They are not in your deck, but they do count at the end. If you gain the same card later, you may discard all your exiled copies of it, so that they take part again.',
        'Verbannen kaarten liggen op je eigen tableau. Ze zitten niet in je deck, maar tellen aan het eind wel mee. Pak je later dezelfde kaart, dan mag je alle verbannen exemplaren daarvan afleggen, zodat ze weer meedoen.',
      ),
    ],
  },
  tavern: {
    ready: t('A Tavern mat for everyone.', 'Voor iedereen een herbergtableau.'),
    rule: [
      t('Tavern mat', 'Herbergtableau'),
      t(
        'After playing a Reserve card, you put it on your mat. It stays there until you call it at the moment the card mentions. Calling does not cost an Action.',
        'Een reservekaart leg je na het spelen op je tableau. Daar blijft hij tot je hem oproept op het moment dat op de kaart staat. Oproepen kost geen actie.',
      ),
    ],
  },
  journey: {
    ready: t('A Journey token for everyone, face up.', 'Voor iedereen een reisfiche, open.'),
    rule: [
      t('Journey token', 'Reisfiche'),
      t(
        'You have 1 Journey token. It starts face up. Every time a card says so, you turn it over, and then check whether it is face up or face down.',
        'Je hebt 1 reisfiche. Het begint open. Elke keer dat een kaart dat zegt, draai je het om, en je kijkt daarna of het open of dicht ligt.',
      ),
    ],
  },
  'adventure-tokens': {
    ready: t(
      "Everyone's own tokens, such as +1 Card and -$1.",
      'Voor iedereen de eigen fiches, zoals +1 kaart en -1 geld.',
    ),
    rule: [
      t('Your own tokens', 'Eigen fiches'),
      t(
        'A plus token lies on a pile and gives only you a bonus when you play a card from it. The -1 Card token: the next time you draw, you draw 1 card fewer. The -$1 token: the next time you get money, you get $1 less. After that you remove it.',
        "Een plusfiche ligt op een stapel en geeft alleen jou een bonus als je zo'n kaart speelt. Het fiche -1 kaart: je trekt de eerstvolgende keer 1 kaart minder. Het fiche -1 geld: de eerstvolgende keer krijg je 1 geld minder. Daarna haal je het weg.",
      ),
    ],
  },
  favors: {
    ready: t('The Favors: everyone starts with 1 Favor.', 'De diensten: iedereen begint met 1 dienst.'),
    rule: [
      t('Favors', 'Diensten'),
      t(
        'A Liaison gives you Favors. You spend them on the Ally that takes part in this game.',
        'Een Liaison levert diensten op. Die geef je uit aan de Bondgenoot die in dit spel meedoet.',
      ),
    ],
  },
};
