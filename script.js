document.addEventListener('DOMContentLoaded', function () {

  /** @type {HTMLFormElement} login form */
  const form = document.getElementById('loginForm');

  /** @type {HTMLInputElement} username input */
  const usernameInput = document.getElementById('username');

  /** @type {HTMLInputElement} password input */
  const passwordInput = document.getElementById('password');

  form.addEventListener('submit', function (event) {

    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!username || !password) {
      console.warn('⚠️  Please fill in both Username and Password.');
      return; // Stop here; do not log incomplete credentials
    }

    // Log the values to the browser console 
    console.log('Username:', username);
    console.log('Password:', password);

    // Clear input after submission
    usernameInput.value = '';
    passwordInput.value = '';

    usernameInput.focus();

  }); 

});