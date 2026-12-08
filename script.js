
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

// Année automatique
const year = document.querySelector('#year');
if (year) {
  year.textContent = new Date().getFullYear();
}

// Sélection du service depuis les offres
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
      formData._replyto = formData.email;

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

      let result;

      try {
        result = await response.json();
      } catch {
        throw new Error(
          'Le service a renvoyé une réponse illisible.'
        );
      }

      if (
        !response.ok ||
        !result ||
        String(result.success) !== 'true'
      ) {
        throw new Error(
          result?.message || 'Le service a refusé la demande.'
        );
      }

      form.reset();

      feedback.textContent =
        '✓ Votre demande a bien été envoyée ! Merci pour votre confiance.';

      feedback.classList.remove('feedback-warning');

    } catch (error) {
      console.error('Erreur formulaire NEXORA :', error);

      feedback.textContent =
        'Erreur : ' + error.message +
        ' — Vos informations sont conservées. Vous pouvez aussi nous écrire à nexoradigital343@gmail.com.';

      feedback.classList.add('feedback-warning');

    } finally {
      if (button) {
        button.disabled = false;
        button.innerHTML = originalButtonHTML;
      }
    }
  });
}
