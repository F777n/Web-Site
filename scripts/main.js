const form = document.getElementById('contactForm');
const nameInput = form.name;
const emailInput = form.email;
const messageInput = form.message;

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formSuccess = document.getElementById('formSuccess');

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

form.addEventListener('submit', (e) => {
  e.preventDefault();

  let isValid = true;

  if (!nameInput.value.trim()) {
    nameError.classList.remove('hidden');
    isValid = false;
  } else {
    nameError.classList.add('hidden');
  }

  if (!emailInput.value.trim() || !isValidEmail(emailInput.value)) {
    emailError.classList.remove('hidden');
    isValid = false;
  } else {
    emailError.classList.add('hidden');
  }

  if (!messageInput.value.trim()) {
    messageError.classList.remove('hidden');
    isValid = false;
  } else {
    messageError.classList.add('hidden');
  }

  if (isValid) {
    formSuccess.classList.remove('hidden');
    form.reset();
  } else {
    formSuccess.classList.add('hidden');
  }
});
