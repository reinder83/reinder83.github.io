// English explanations for ../base-game.js: the text first, then the details.
export default {
  Cellar: [
    "+1 Action. Discard whatever you don't want and draw the same number of new cards.",
    'You choose how many cards to discard, even zero.',
    'Discard everything first and only then draw. If you have to shuffle at that point, the discarded cards are shuffled in too.',
  ],
  Chapel: [
    'Trash up to 4 cards from your hand. Ideal for getting rid of Coppers and Estates.',
    'You may also trash fewer than 4 cards, or none.',
    "The Chapel itself is already on the table, so you can't use it to trash itself. You can trash a second Chapel from your hand.",
  ],
  Moat: [
    "Draw 2 cards. Show it when someone attacks: the attack then doesn't affect you.",
    'You reveal it before the attack does anything. It then simply goes back into your hand, and you may do it again at the next attack.',
    'It only protects you. The attacker still gets their own benefit, such as the 2 cards from a Witch.',
    'On your own turn you play it as a normal Action to draw 2 cards.',
  ],
  Village: [
    '+1 Card and +2 Actions, so you can play more Action cards.',
    'When you play several, count out loud how many Actions you have left.',
  ],
  Workshop: [
    'Gain a card costing up to $4 for free.',
    'The card comes from the Supply and goes to your discard pile.',
    'You may not add money to get a more expensive card.',
  ],
  Bureaucrat: [
    'Gain a Silver and put it on top of your deck. The other players put a Victory card from their hand on top of their deck.',
    'If your deck is empty, the Silver becomes the only card in it.',
    'A player without a Victory card shows their hand.',
  ],
  Gardens: [
    'At the end, 1 VP per 10 cards in your whole deck. So a fat deck pays off.',
    'At the end, count all your cards: hand, deck, discard pile and anything set aside. Round down: 39 cards is 3 VP per Gardens.',
  ],
  Militia: [
    '+$2. All other players discard until they have 3 cards left.',
    'The others choose for themselves what they discard.',
    'Anyone who already has 3 cards or fewer discards nothing.',
  ],
  Moneylender: [
    'Trash a Copper from your hand for +$3.',
    "If you don't trash a Copper, you don't get the extra money either.",
    'You trash only 1 each time.',
  ],
  Remodel: [
    'Trash a card from your hand and gain one that costs up to $2 more.',
    'You must trash a card if you have one. Without a trashed card, you gain nothing.',
    'The new card may also be cheaper, or the same card. It goes to your discard pile.',
  ],
  Smithy: ['Draw 3 cards.', 'If your deck is empty, shuffle your discard pile and keep drawing.'],
  'Throne Room': [
    'Choose an Action card from your hand and play it twice.',
    "Carry out the chosen card completely first, and then once more. This doesn't use any extra Actions.",
    'If you choose another Throne Room, you then play two other Actions, each of them twice.',
    'If you choose a Duration card, the Throne Room stays on the table until that card is cleaned up.',
  ],
  'Council Room': [
    'Draw 4 cards and get +1 Buy. All other players draw 1.',
    "The others must draw a card, even if they don't want to.",
  ],
  Festival: [
    '+2 Actions, +$2 and +1 Buy.',
    "You don't draw any cards. So combine it with cards that refill your hand.",
  ],
  Laboratory: [
    'Draw 2 cards and get +1 Action.',
    'In effect it costs no Action and gives your hand 1 extra card.',
  ],
  Library: [
    'Draw until you have 7 cards. You may skip Action cards that you draw.',
    "For each Action card you draw, decide right away whether to skip it. You don't have to.",
    'You only discard the skipped cards at the end. If you have to shuffle, they are not shuffled in.',
    'If you already have 7 cards or more, you draw nothing.',
  ],
  Market: ['+1 Card, +1 Action, +$1 and +1 Buy.', 'You use the money and the extra Buy in your Buy phase.'],
  Mine: [
    'Trash a Treasure card from your hand and take one that costs up to $3 more, straight into your hand.',
    'Usually you turn a Copper into a Silver, or a Silver into a Gold.',
    'You can already spend the new Treasure card this turn.',
  ],
  Witch: [
    'Draw 2 cards. All other players get a Curse (-1 VP).',
    'Curses go to the discard pile.',
    "If there aren't enough Curses, hand them out in turn order, starting to your left. If they have run out, you still draw 2 cards.",
  ],
  Adventurer: [
    'Turn over cards until you find 2 Treasure cards and take those into your hand. Discard the rest.',
    'If you have to shuffle, the turned-over cards are not shuffled in.',
    'If you find only 1 Treasure card, you get just that one.',
  ],
  Chancellor: [
    '+$2. You may put your whole deck onto your discard pile right away.',
    'Decide right away, before you do anything else.',
    'You may not look through your deck when you discard it.',
  ],
  Feast: [
    'Trash this card and gain a card costing up to $5.',
    'The card goes to your discard pile.',
    'With a Throne Room you gain two cards, even though you trash the Feast only once.',
  ],
  Spy: [
    "+1 Card and +1 Action. Look at the top card of everyone's deck, including your own, and choose: leave it there or discard it.",
    'You draw your own card first. Then everyone reveals their top card.',
    'You decide for each player separately, including yourself.',
  ],
  Thief: [
    'The other players turn over their top 2 cards. From each of them you trash 1 turned-over Treasure card, and you may keep it yourself.',
    'You trash at most 1 Treasure card per player. Copper counts too.',
    'You decide which of the Treasure cards just trashed you gain. None is fine too. The rest of the turned-over cards are discarded.',
  ],
  Woodcutter: ['+$2 and +1 Buy.', 'You use the money and the extra Buy in your Buy phase.'],
  Artisan: [
    'Gain a card costing up to $5 to your hand. Then put a card from your hand on top of your deck.',
    'The gained card goes straight to your hand. You may put that same card on top of your deck.',
  ],
  Bandit: [
    "Gain a Gold. The other players turn over their top 2 cards and lose one Treasure card from them that isn't a Copper.",
    'First you gain the Gold, to your discard pile.',
    "Copper doesn't count. If someone has two Treasure cards that aren't Coppers, they choose which one goes. The rest are discarded.",
  ],
  Harbinger: [
    '+1 Card and +1 Action. You may put a card from your discard pile on top of your deck.',
    'Draw a card first, and only then look through your discard pile.',
  ],
  Merchant: [
    '+1 Card and +1 Action. Your first Silver this turn is worth $1 extra.',
    'Several Merchants add up: each gives $1 extra with your first Silver.',
    'A second Silver gives nothing extra.',
  ],
  Poacher: [
    '+1 Card, +1 Action and +$1. But discard 1 card per empty pile in the Supply.',
    'Draw first and discard after that.',
    'All piles in the Supply count, including Curses and Copper.',
  ],
  Sentry: [
    '+1 Card and +1 Action. Look at your top 2 cards: trash them, discard them or put them back.',
    'You may choose for each card separately: trashing one and discarding the other is fine too.',
  ],
  Vassal: [
    '+$2. Discard your top card. If it is an Action card, you may play it for free.',
    "You may play the Action card, but you don't have to. It doesn't use an Action.",
  ],
  Copper: ['The weakest Treasure card.', 'Worth: $1. You start with 7 Coppers.'],
  Silver: ['The middle Treasure card.', 'Worth: $2.'],
  Gold: ['The strongest Treasure card.', 'Worth: $3.'],
  Estate: ['1 VP.', '1 VP at the end. You usually start with 3 Estates.'],
  Duchy: ['3 VP.', '3 VP at the end.'],
  Province: ['6 VP.', '6 VP at the end. If this pile is empty, the game ends after that turn.'],
  Curse: [
    'Minus 1 VP, and it gets in the way.',
    'Minus 1 VP at the end. A Curse is not a Victory card and not an Action.',
  ],
};
