const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    siteNav.classList.toggle('is-open', !isOpen);
    document.body.classList.toggle('nav-open', !isOpen);
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
      document.body.classList.remove('nav-open');
    });
  });
}

const contactForm = document.querySelector('[data-contact-form]');

if (contactForm) {
  const status = contactForm.querySelector('[data-form-status]');

  const showError = (field, message) => {
    const error = contactForm.querySelector(`[data-error-for="${field.id}"]`);
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (error) {
      error.textContent = message;
    }
  };

  const validators = {
    name: (value) => value.trim().length >= 2 || 'Enter your full name.',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Enter a valid email address.',
    phone: (value) => value.trim().length === 0 || /^[+0-9\s()-]{7,}$/.test(value) || 'Enter a valid phone number.',
    subject: (value) => value.trim().length > 0 || 'Choose an enquiry type.',
    message: (value) => value.trim().length >= 20 || 'Tell us a little more about your enquiry.'
  };

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    let isValid = true;

    Object.keys(validators).forEach((id) => {
      const field = contactForm.querySelector(`#${id}`);
      const result = validators[id](field.value);
      const message = result === true ? '' : result;
      showError(field, message);
      if (message) {
        isValid = false;
      }
    });

    if (isValid) {
      status.textContent = 'Thank you. Your message has been checked and is ready to submit when backend processing is connected.';
      status.className = 'form-status success';
      contactForm.reset();
      contactForm.querySelectorAll('[aria-invalid]').forEach((field) => field.setAttribute('aria-invalid', 'false'));
    } else {
      status.textContent = 'Please correct the highlighted fields.';
      status.className = 'form-status error';
    }
  });
}

document.querySelectorAll('[data-faq-question]').forEach((button) => {
  button.addEventListener('click', () => {
    const answer = document.getElementById(button.getAttribute('aria-controls'));
    const isOpen = button.getAttribute('aria-expanded') === 'true';

    document.querySelectorAll('[data-faq-question]').forEach((item) => {
      item.setAttribute('aria-expanded', 'false');
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      if (panel) {
        panel.classList.remove('is-open');
      }
    });

    button.setAttribute('aria-expanded', String(!isOpen));
    if (answer) {
      answer.classList.toggle('is-open', !isOpen);
    }
  });
});
