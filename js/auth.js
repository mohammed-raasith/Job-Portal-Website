document.addEventListener('DOMContentLoaded', () => {
    // Toggles
    const btnLogin = document.getElementById('btn-login');
    const btnRegister = document.getElementById('btn-register');
    const formLogin = document.getElementById('login-form');
    const formRegister = document.getElementById('register-form');

    // Toggle Logic
    if (btnLogin && btnRegister) {
        btnLogin.addEventListener('click', () => {
            btnLogin.classList.add('active');
            btnRegister.classList.remove('active');
            formLogin.classList.add('active');
            formRegister.classList.remove('active');
        });

        btnRegister.addEventListener('click', () => {
            btnRegister.classList.add('active');
            btnLogin.classList.remove('active');
            formRegister.classList.add('active');
            formLogin.classList.remove('active');
        });
    }

    // Password Strength Logic
    const regPassword = document.getElementById('reg-password');
    const strengthBar = document.getElementById('strength-bar');
    const strengthText = document.getElementById('strength-text');

    if (regPassword) {
        regPassword.addEventListener('input', () => {
            const val = regPassword.value;
            let strength = 0;
            let color = '#e2e8f0';
            let text = '';

            if (val.length >= 6) strength++;
            if (val.match(/[A-Z]/)) strength++;
            if (val.match(/[0-9]/)) strength++;
            if (val.match(/[^A-Za-z0-9]/)) strength++;

            if (val.length === 0) {
                strength = 0;
                text = '';
            } else if (val.length < 6) {
                strength = 1;
                color = '#ef4444'; // Red
                text = 'Weak';
            } else if (strength < 3) {
                color = '#f59e0b'; // Orange
                text = 'Medium';
            } else {
                color = '#10b981'; // Green
                text = 'Strong';
            }

            const width = Math.min((val.length > 0 ? (strength / 4) * 100 : 0), 100);

            strengthBar.style.width = val.length > 0 ? (width > 25 ? width : 25) + '%' : '0%';
            strengthBar.style.backgroundColor = color;
            strengthText.textContent = text;
            strengthText.style.color = color;
        });
    }

    // Register Validation
    if (formRegister) {
        formRegister.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const name = document.getElementById('reg-name');
            const email = document.getElementById('reg-email');
            const pass = document.getElementById('reg-password');
            const confirm = document.getElementById('reg-confirm-password');

            // Reset errors
            [name, email, pass, confirm].forEach(el => el.parentElement.classList.remove('error'));

            // Name
            if (!name.value.trim()) {
                name.parentElement.classList.add('error');
                isValid = false;
            }

            // Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                email.parentElement.classList.add('error');
                isValid = false;
            }

            // Password
            if (pass.value.length < 6) {
                pass.parentElement.classList.add('error');
                isValid = false;
            }

            // Confirm
            if (pass.value !== confirm.value) {
                confirm.parentElement.classList.add('error');
                isValid = false;
            }

            if (isValid) {
                // Check if user exists
                const users = JSON.parse(localStorage.getItem('users')) || [];
                if (users.find(u => u.email === email.value.trim())) {
                    alert('User already exists!');
                    return;
                }

                // Register
                const newUser = {
                    name: name.value.trim(),
                    email: email.value.trim(),
                    password: pass.value // In real app, hash this!
                };
                users.push(newUser);
                localStorage.setItem('users', JSON.stringify(users));

                // Auto Login
                localStorage.setItem('currentUser', JSON.stringify(newUser));
                alert('Registration successful!');
                window.location.href = 'index.html';
            }
        });
    }

    // Login Validation
    if (formLogin) {
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const email = document.getElementById('login-email');
            const pass = document.getElementById('login-password');

            // Reset errors
            [email, pass].forEach(el => el.parentElement.classList.remove('error'));

            if (!email.value.trim()) {
                email.parentElement.classList.add('error');
                isValid = false;
            }

            if (!pass.value) {
                pass.parentElement.classList.add('error');
                isValid = false;
            }

            if (isValid) {
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const user = users.find(u => u.email === email.value.trim() && u.password === pass.value);

                if (user) {
                    localStorage.setItem('currentUser', JSON.stringify(user));
                    window.location.href = 'index.html';
                } else {
                    alert('Invalid credentials!');
                }
            }
        });
    }
});
