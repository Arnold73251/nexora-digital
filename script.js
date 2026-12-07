
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

// Menu mobile
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Année automatique dans le pied de page
const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}

// Sélection automatique du service depuis les offres
document.querySelectorAll('[data-plan]').forEach(link => {
  link.addEventListener('click', () => {
    const select = document.querySelector('#need');
    const plan = link.dataset.plan;

    if (select && plan) {
      select.value = plan === 'Essentiel'
        ? 'Création de site web'
        : plan === 'Évolution'
          ? 'Maintenance de site'
          : 'Plusieurs services / autre';
    }
  });
});

// Formulaire de contact
const form = document.querySelector('#contactForm');
const feedback = document.querySelector('#formFeedback');

if (form && feedback) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const button = form.querySelector('button[type="submit"]');
    const originalButtonHTML = button ? button.innerHTML : '';

    if (button) {
      button.disabled = true;
      button.textContent = 'Envoi en cours...';
    }

    feedback.textContent = 'Envoi de votre demande en cours...';
    feedback.classList.remove('feedback-warning');

    try {
      const formData = Object.fromEntries(
        new FormData(form).entries()
      );

      formData._subject =
        'Nouvelle demande via le site NEXORA Digital';

      formData._template = 'table';

      const response = await fetch(
        'https://formsubmit.co/ajax/nexoradigital343@gmail.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      const result = await response.json();

      const succeeded = response.ok &&
        result &&
        (result.success === 'true' || result.success === true);

      if (!succeeded) {
        throw new Error('Envoi non confirmé');
      }

      // Vider les champs uniquement après confirmation
      form.reset();

      feedback.textContent =
        '✓ Votre demande a bien été envoyée ! Merci pour votre confiance. Nous vous répondrons rapidement.';

      feedback.classList.remove('feedback-warning');

    } catch (error) {
      feedback.textContent =
        'L’envoi n’a pas pu être confirmé. Vos informations sont conservées. Réessayez dans quelques instants ou contactez-nous à nexoradigital343@gmail.com.';

      feedback.classList.add('feedback-warning');

    } finally {
      if (button) {
        button.disabled = false;
        button.innerHTML = originalButtonHTML;
      }
    }
  });
}

