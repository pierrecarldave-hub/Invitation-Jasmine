// Invitation numérique préparée pour Jasmine Délice ❤️

const envelope = document.getElementById('envelope');
const openBtn = document.getElementById('openBtn');
const acceptBtn = document.getElementById('acceptBtn');
const secretBtn = document.getElementById('secretBtn');
const secretMessage = document.getElementById('secretMessage');

const welcomeScreen = document.getElementById('welcome');
const invitationScreen = document.getElementById('invitation');
const celebrationScreen = document.getElementById('celebration');
const heartsContainer = document.getElementById('hearts');

// Affiche un écran et masque les autres.
function showScreen(screenToShow) {
  document.querySelectorAll('.screen').forEach((screen) => {
    screen.classList.remove('active');
  });
  screenToShow.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Crée une animation de petits cœurs.
function createHearts(number = 12) {
  for (let i = 0; i < number; i++) {
    const heart = document.createElement('span');
    heart.classList.add('heart-particle');
    heart.textContent = Math.random() > 0.5 ? '♥' : '♡';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (12 + Math.random() * 20) + 'px';
    heart.style.animationDuration = (3 + Math.random() * 3) + 's';
    heartsContainer.appendChild(heart);
    heart.addEventListener('animationend', () => heart.remove());
  }
}

// Ouvre l'enveloppe puis révèle l'invitation.
openBtn.addEventListener('click', () => {
  if (openBtn.disabled) return;
  openBtn.disabled = true;
  envelope.classList.add('open');
  createHearts(15);
  window.setTimeout(() => {
    showScreen(invitationScreen);
    createHearts(8);
  }, 1100);
});

// Après son acceptation, affiche l'écran de célébration.
acceptBtn.addEventListener('click', () => {
  if (acceptBtn.disabled) return;
  acceptBtn.disabled = true;
  showScreen(celebrationScreen);
  createHearts(35);
  window.setTimeout(() => createHearts(20), 500);
  window.setTimeout(() => createHearts(20), 1200);
});

// Le message profond reste caché jusqu'à ce qu'elle appuie sur le bouton.
secretBtn.addEventListener('click', () => {
  const isOpen = secretBtn.getAttribute('aria-expanded') === 'true';
  secretMessage.hidden = isOpen;
  secretBtn.setAttribute('aria-expanded', String(!isOpen));
  secretBtn.textContent = isOpen ? 'Découvrir mon message secret 💌' : 'Refermer mon message ❤️';
  if (!isOpen) {
    window.setTimeout(() => secretMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
    createHearts(12);
  }
});

console.log('Invitation de Jasmine Délice');
console.log('Rendez-vous : 12 décembre 2026 à 17 h 00');
console.log('Préparée avec amour par Pierre Carl Dave ❤️');
