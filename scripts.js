const cardIds = ['card-01', 'card-02', 'card-03', 'card-04'];
const cards = cardIds
  .map((cardId) => document.getElementById(cardId))
  .filter(Boolean);

function openProfile(profilePage) {
  window.location.href = profilePage;
}

cards.forEach((card) => {
  const profilePage = card.dataset.profile;

  const navigateToProfile = () => {
    if (profilePage) {
      openProfile(profilePage);
    }
  };

  card.addEventListener('click', navigateToProfile);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      navigateToProfile();
    }
  });
});