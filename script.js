const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelectorAll('[data-plan]').forEach(link => {
  link.addEventListener('click', () => {
    const select = document.querySelector('#need');
    const plan = link.dataset.plan;
    if (select && plan) {
      select.value = plan === 'Essentiel' ? 'Création de site web' : plan === 'Évolution' ? 'Maintenance de site' : 'Plusieurs services / autre';
    }
  });
});

const form = document.querySelector('#contactForm');
const feedback = document.querySelector('#formFeedback');
form.addEventListener('submit', event => {
  event.preventDefault();
  const destination = (typeof NEXORA_CONTACT_EMAIL !== 'undefined') ? NEXORA_CONTACT_EMAIL.trim() : '';
  if (!destination || destination === 'REMPLACE_PAR_TON_EMAIL' || !destination.includes('@')) {
    feedback.textContent = 'Le formulaire est prêt, mais l’adresse e-mail de réception doit encore être configurée dans config.js. Ouvre ce fichier et remplace REMPLACE_PAR_TON_EMAIL par ton adresse.';
    feedback.classList.add('feedback-warning');
    return;
  }
  const data = new FormData(form);
  const subject = encodeURIComponent('Nouvelle demande via le site NEXORA Digital');
  const body = encodeURIComponent(
    `Nom : ${data.get('name')}\nE-mail : ${data.get('email')}\nEntreprise : ${data.get('company') || 'Non précisée'}\nBesoin : ${data.get('need')}\n\nProjet :\n${data.get('message')}`
  );
  feedback.textContent = 'Votre application e-mail va s’ouvrir avec votre demande préremplie. Vérifiez le message puis envoyez-le.';
  window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
});
