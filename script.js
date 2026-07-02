// Get DOM Elements
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const showRegisterBtn = document.getElementById('show-register');
const showLoginBtn = document.getElementById('show-login');
const formTitle = document.getElementById('form-title');
const messageBox = document.getElementById('message');

// Utility function to display messages
function showMessage(text, type) {
    messageBox.textContent = text;
    messageBox.className = type; 
    setTimeout(() => {
        messageBox.textContent = '';
        messageBox.className = '';
    }, 4000);
}

// Function to toggle password visibility
function toggleVisibility(inputId, iconElement) {
    const passwordInput = document.getElementById(inputId);
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        // Cross mark emoji or style change to indicate 'hide'
        iconElement.style.opacity = '0.5'; 
    } else {
        passwordInput.type = 'password';
        iconElement.style.opacity = '1';
    }
}

// Toggle between Login and Register views
showRegisterBtn.addEventListener('click', () => {
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
    formTitle.textContent = 'Register';
    messageBox.textContent = ''; 
});

showLoginBtn.addEventListener('click', () => {
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
    formTitle.textContent = 'Login';
    messageBox.textContent = '';
});

// Handle Registration
registerForm.addEventListener('submit', (e) => {
    e.preventDefault(); 

    const username = document.getElementById('reg-username').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const dob = document.getElementById('reg-dob').value;
    const address = document.getElementById('reg-address').value.trim();
    const password = document.getElementById('reg-password').value.trim();
    const confirmPassword = document.getElementById('reg-confirm-password').value.trim();

    // 1. Check if passwords match
    if (password !== confirmPassword) {
        showMessage('Passwords do not match!', 'error');
        return;
    }

    // 2. Retrieve existing users
    const users = JSON.parse(localStorage.getItem('usersData')) || {};

    // 3. Check if username already exists
    if (users[username]) {
        showMessage('Username already exists! Choose another.', 'error');
        return;
    }

    // 4. Save new user as an object containing all details
    users[username] = {
        password: password,
        email: email,
        phone: phone,
        dob: dob,
        address: address
    };
    
    localStorage.setItem('usersData', JSON.stringify(users));

    showMessage('Registration successful! You can now login.', 'success');
    registerForm.reset();
    
    setTimeout(() => {
        showLoginBtn.click();
    }, 1500);
});

// Handle Login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();

    const users = JSON.parse(localStorage.getItem('usersData')) || {};

    // Verify credentials - Now checking the password property inside the user object
    if (users[username] && users[username].password === password) {
        showMessage('Login successful! Welcome, ' + username + '!', 'success');
        loginForm.reset();
    } else {
        showMessage('Invalid username or password.', 'error');
    }
});