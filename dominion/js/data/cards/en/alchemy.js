// English explanations for ../alchemy.js: the text first, then the details.
export default {
  Alchemist: [
    'Draw 2 cards and +1 Action. If you have a Potion in play at Clean-up, you may put this back onto your deck.',
    'That way you can play the same Alchemist again every turn, as long as you also play a Potion.',
  ],
  Apothecary: [
    '+1 Card and +1 Action. Reveal the top 4 cards of your deck: Coppers and Potions go to your hand, and you put the rest back in any order you like.',
  ],
  Apprentice: [
    '+1 Action. Trash a card from your hand and draw 1 card for each $1 it cost. If there is a Potion in its price, draw 2 more.',
    'A Copper or Curse costs $0, so you draw no cards for those.',
  ],
  Familiar: ['+1 Card and +1 Action. All other players gain a Curse.'],
  Golem: [
    "Reveal cards until you have 2 Action cards that aren't Golems. Play them both, in the order you like. Discard the other revealed cards.",
    "The two cards don't use up any of your Actions.",
    'If you find only one, you play just that one.',
  ],
  Herbalist: [
    '+$1 and +1 Buy. At Clean-up you may put one of the Treasures you played back onto your deck.',
    "Handy for a Potion or a Gold: you'll have it again next turn.",
  ],
  "Philosopher's Stone": [
    'Treasure: $1 for every 5 cards in your deck and discard pile combined.',
    "Count at the moment you play it. Your hand and the cards in play don't count.",
  ],
  Possession: [
    'The player to your left takes an extra turn that you control: you see the cards and make all the decisions. Whatever that player would gain, you get instead.',
    "Any of that player's cards trashed during that turn are returned to them at the end.",
  ],
  'Scrying Pool': [
    "+1 Action. Look at the top card of every player's deck, including your own, and choose: leave it or discard it. Then reveal cards until one isn't an Action, and put them all into your hand.",
  ],
  Transmute: [
    'Trash a card from your hand. If it was an Action, gain a Duchy. Treasure: gain a Transmute. Victory: gain a Gold.',
    'If the card has two types, you get both rewards.',
  ],
  University: [
    '+2 Actions. You may gain an Action card costing up to $5.',
    "You can't gain a card with a Potion in its price this way.",
  ],
  Vineyard: [
    'Points: 1 per 3 Action cards in your deck.',
    'Cards with two types, such as an Action that is also worth points, count too.',
  ],
  Potion: [
    'Treasure that gives 1 Potion. You use it to buy cards with a Potion in their price.',
    'You need 1 Potion per card, on top of the normal money.',
  ],
};
