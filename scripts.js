const cardIds = ['card-01', 'card-02', 'card-03', 'card-04'];
const cards = cardIds
  .map((cardId) => document.getElementById(cardId))
  .filter(Boolean);