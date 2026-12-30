// English explanations for ../intrigue.js: the text first, then the details.
export default {
  Baron: [
    "+1 Buy. Discard an Estate for +$4. If you don't, you gain an Estate.",
    'You never have to discard an Estate, even if you have one. But then you do gain one.',
  ],
  Bridge: [
    '+$1 and +1 Buy. Everything costs $1 less this turn. Several Bridges add up.',
    "The discount applies everywhere: in your hand, in the Supply and in everyone's deck.",
    'A card never costs less than $0.',
  ],
  Conspirator: [
    '+$2. If this is at least your third Action this turn, also +1 Card and +1 Action.',
    'Count all the Action cards you played this turn, including this one. If you play a card twice with Throne Room, it counts twice, and so does the Throne Room itself.',
  ],
  Courtyard: [
    'Draw 3 cards and then put 1 from your hand on top of your deck.',
    "The card you put back doesn't have to be one you just drew.",
  ],
  Duke: [
    'VP: 1 for each Duchy you have.',
    'All Duchies in your deck count, again for each Duke. So with 4 Duchies and 3 Dukes you get 12 extra VP.',
  ],
  Harem: ['Treasure card and points in one: $2 and 2 VP.', 'Play it in your Buy phase, just like a Silver.'],
  Ironworks: [
    'Gain a card costing up to $4. Action: +1 Action. Treasure: +$1. Victory: +1 Card.',
    'A card with two types gives both extras. If you gain Mill, for example, you get +1 Action and +1 Card.',
  ],
  Masquerade: [
    'Draw 2 cards. Everyone passes 1 card to the left. Then you may trash 1.',
    "Everyone chooses at the same time and passes the card face down. So you don't get to see what you will receive first.",
    "This is not an attack. A Moat doesn't help.",
  ],
  'Mining Village': [
    '+1 Card and +2 Actions. You may trash this card for +$2.',
    'Decide right away whether to trash it, before you play anything else.',
  ],
  Minion: [
    '+1 Action. Choose: +$2, or discard your hand and draw 4 new cards. With that second choice, other players with 5 or more cards must do the same.',
    'You make the choice after the +1 Action.',
    'With the second choice, only players with 5 or more cards take part. They also draw 4.',
  ],
  Nobles: [
    'Choose: draw 3 cards or +2 Actions. Also worth 2 VP.',
    'You choose one of the two, not a bit of each.',
  ],
  Pawn: [
    'Choose two different ones: +1 Card, +1 Action, +$1 or +1 Buy.',
    "Choose both things before you start. So don't look at a card first and then choose.",
  ],
  'Shanty Town': [
    '+2 Actions. Show your hand: if there are no Action cards in it, draw 2 cards.',
    'Cards that are also Actions, such as Nobles, count as Action cards.',
    "Play your other Actions first, and then you'll draw the 2 cards.",
  ],
  Steward: [
    'Choose: draw 2 cards, +$2, or trash 2 cards from your hand.',
    'If you choose to trash, it must be 2 cards if you have enough.',
  ],
  Swindler: [
    '+$2. Each other player trashes their top card and gains a card with the same cost. You choose which one.',
    'You choose the new card from the Supply, with exactly the same cost. Giving back the same card is allowed.',
    'If someone loses a Copper, you may give that player a Curse, because that also costs $0.',
    'If there is nothing with that cost, that player gets nothing.',
  ],
  Torturer: [
    'Draw 3 cards. Each other player chooses: discard 2 cards or take a Curse into their hand.',
    'The Curse goes straight to their hand.',
    "Someone may choose an option they can't fully do. With 1 card, they then discard 1. If the Curses have run out, nothing happens.",
  ],
  'Trading Post': [
    'Trash 2 cards from your hand and take a Silver into your hand.',
    'You must trash 2 if you have them. With only 1 card you lose that one and get no Silver.',
  ],
  Upgrade: [
    '+1 Card and +1 Action. Trash a card from your hand and gain one that costs exactly $1 more.',
    'Draw first and trash after that. You must trash.',
    'Exactly $1 more: if there is nothing with that cost, you gain nothing. So a Copper almost never gets you anything.',
  ],
  'Wishing Well': [
    '+1 Card and +1 Action. Guess your top card. Guessed right? Then you may take it into your hand.',
    'Name a real card, so "Copper" and not "money".',
    'Guessed wrong? The card goes back on top of your deck.',
  ],
  Coppersmith: [
    'Each Copper is worth $1 extra this turn.',
    'Several Coppersmiths add up. With two, each Copper is worth $3.',
  ],
  'Great Hall': [
    '+1 Card and +1 Action, and worth 1 VP.',
    'In effect it takes up no room in your hand: you draw a new card right away.',
  ],
  Saboteur: [
    'The other players turn over cards until one costing $3 or more appears. That one is trashed. They may gain a card that costs at least $2 less.',
    'The other turned-over cards are discarded.',
    "They may gain the new card, but they don't have to.",
  ],
  Scout: [
    '+1 Action. Turn over your top 4 cards: Victory cards go to your hand, and you put the rest back in the order you like.',
    'All Victory cards go to your hand; you may not leave any behind.',
    'Curses are not Victory cards.',
  ],
  'Secret Chamber': [
    'Discard cards for $1 each. When there is an attack, you may reveal this: draw 2 cards and put 2 back on top of your deck.',
    'When there is an attack, you do this first. After that the attack simply goes ahead.',
    "The cards you put back don't have to be the ones you just drew.",
  ],
  Tribute: [
    'The player to your left discards their top 2 cards face up. For each different card you get: Action +2 Actions, Treasure +$2, Victory +2 Cards.',
    'Two of the same card count only once.',
    'A card with two types gives both extras. A Curse gives nothing.',
  ],
  Courtier: [
    'Reveal a card from your hand. For each type on that card, choose something different: +1 Action, +1 Buy, +$3 or a Gold.',
    'The types are at the bottom of the card. A Mill has two, so you choose two different things.',
  ],
  Diplomat: [
    'Draw 2 cards. If you then have 5 or fewer, +2 Actions. When there is an attack and you have 5 or more cards in hand: draw 2, discard 3.',
    'Count your hand after you have drawn.',
    'As a reaction, you do this before the attack does anything. If you still have 5 cards afterwards, you may reveal it again.',
  ],
  Lurker: [
    '+1 Action. Trash an Action card from the Supply, or gain an Action card from the trash.',
    'What you gain goes to your discard pile. If you choose to gain, an Action card must already have been trashed.',
    'The trick is to trash an expensive card from the Supply first and gain it later.',
  ],
  Mill: [
    '+1 Card and +1 Action. You may discard 2 cards for +$2. Also worth 1 VP.',
    'You only get the money if you really discard 2 cards.',
  ],
  Patrol: [
    'Draw 3 cards. Then turn over 4: Victory cards and Curses go to your hand, and you put the rest back in the order you like.',
    'Draw the 3 cards first. All turned-over Victory cards and Curses go to your hand.',
  ],
  Replace: [
    'Trash a card from your hand and gain one that costs up to $2 more. An Action or Treasure goes on top of your deck. With a Victory card, the other players get a Curse.',
    'If you gain a card that is an Action or Treasure and also a Victory card, such as Mill or Harem, both things happen.',
  ],
  'Secret Passage': [
    'Draw 2 cards and get +1 Action. Then put a card from your hand anywhere in your deck.',
    'On top, at the bottom or somewhere in between: feel free to count. It may also be a card you just drew.',
  ],
};
