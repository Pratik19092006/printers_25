// contact.js

document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('#contact form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Retrieve input values
    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const subject = form.querySelector('input[placeholder^="Subject"]').value.trim();
    const message = form.querySelector('textarea').value.trim();

    // Simple validation
    if (!name || !email || !subject || !message) {
      alert('Please fill all fields before submitting.');
      return;
    }
    if (!validateEmail(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Here you would normally send the data to a server via AJAX/fetch.
    // This is just a demonstration:
    alert('Thank you for contacting us, ' + name + '!\n\nYour message has been received.');
    form.reset();
  });

  function validateEmail(email) {
    // Simple email pattern
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
});
