const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const successMessage = document.getElementById('successMessage');

function validateName() {
    const value = nameInput.value.trim();
    if (value === '') {
        nameError.textContent = 'Name is required';
        nameInput.classList.add('error');
        nameInput.classList.remove('success');
        return false;
    }
    if (value.length < 3) {
        nameError.textContent = 'Name must be at least 3 characters';
        nameInput.classList.add('error');
        nameInput.classList.remove('success');
        return false;
    }
    nameError.textContent = '';
    nameInput.classList.remove('error');
    nameInput.classList.add('success');
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value === '') {
        emailError.textContent = 'Email is required';
        emailInput.classList.add('error');
        emailInput.classList.remove('success');
        return false;
    }
    if (!emailRegex.test(value)) {
        emailError.textContent = 'Please enter a valid email';
        emailInput.classList.add('error');
        emailInput.classList.remove('success');
        return false;
    }
    emailError.textContent = '';
    emailInput.classList.remove('error');
    emailInput.classList.add('success');
    return true;
}

function validatePassword() {
    const value = passwordInput.value;
    if (value === '') {
        passwordError.textContent = 'Password is required';
        passwordInput.classList.add('error');
        passwordInput.classList.remove('success');
        return false;
    }
    if (value.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters';
        passwordInput.classList.add('error');
        passwordInput.classList.remove('success');
        return false;
    }
    passwordError.textContent = '';
    passwordInput.classList.remove('error');
    passwordInput.classList.add('success');
    return true;
}

nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', validatePassword);

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();

    if (isNameValid && isEmailValid && isPasswordValid) {
        successMessage.classList.add('show');
        form.reset();
        nameInput.classList.remove('success');
        emailInput.classList.remove('success');
        passwordInput.classList.remove('success');

        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 3000);
    }
});
