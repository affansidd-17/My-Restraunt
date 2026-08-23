// Login page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Form toggle functionality
    const loginToggle = document.getElementById('login-toggle');
    const signupToggle = document.getElementById('signup-toggle');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    loginToggle.addEventListener('click', () => toggleForm('login'));
    signupToggle.addEventListener('click', () => toggleForm('signup'));

    function toggleForm(formType) {
        if (formType === 'login') {
            loginToggle.classList.add('active');
            signupToggle.classList.remove('active');
            loginForm.classList.add('active');
            signupForm.classList.remove('active');
        } else {
            signupToggle.classList.add('active');
            loginToggle.classList.remove('active');
            signupForm.classList.add('active');
            loginForm.classList.remove('active');
        }

        // Clear all errors when switching forms
        clearAllErrors();
    }

    // Password visibility toggle
    document.querySelectorAll('.toggle-password').forEach(toggle => {
        toggle.addEventListener('click', function() {
            const targetId = this.dataset.target;
            const passwordInput = document.getElementById(targetId);

            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                this.textContent = '🙈';
            } else {
                passwordInput.type = 'password';
                this.textContent = '👁️';
            }
        });
    });

    // Form validation and submission
    const loginFormElement = document.getElementById('login-form');
    const signupFormElement = document.getElementById('signup-form');

    loginFormElement.addEventListener('submit', handleLogin);
    signupFormElement.addEventListener('submit', handleSignup);

    // Real-time validation
    setupRealTimeValidation();

    // Password strength checker
    const passwordInput = document.getElementById('signup-password');
    passwordInput.addEventListener('input', checkPasswordStrength);

    function handleLogin(e) {
        e.preventDefault();

        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const rememberMe = document.getElementById('remember-me').checked;

        // Clear previous errors
        clearAllErrors();

        // Validate form
        let isValid = true;

        if (!validateEmail(email)) {
            showError('login-email-error', 'Please enter a valid email address');
            isValid = false;
        }

        if (!password) {
            showError('login-password-error', 'Password is required');
            isValid = false;
        }

        if (!isValid) return;

        // Show loading state
        setLoadingState(loginFormElement, true);

        // Simulate API call
        setTimeout(() => {
            // Mock successful login
            showNotification('Login successful! Welcome back!', 'success');

            // Store user session (mock)
            localStorage.setItem('userLoggedIn', 'true');
            localStorage.setItem('userEmail', email);

            if (rememberMe) {
                localStorage.setItem('rememberMe', 'true');
            }

            setLoadingState(loginFormElement, false);

            // Redirect to main page after successful login
            setTimeout(() => {
                window.location.href = 'main.html';
            }, 1500);
        }, 2000);
    }

    function handleSignup(e) {
        e.preventDefault();

        const firstname = document.getElementById('signup-firstname').value;
        const lastname = document.getElementById('signup-lastname').value;
        const email = document.getElementById('signup-email').value;
        const phone = document.getElementById('signup-phone').value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm-password').value;
        const termsAgree = document.getElementById('terms-agree').checked;

        // Clear previous errors
        clearAllErrors();

        // Validate form
        let isValid = true;

        if (!firstname.trim()) {
            showError('signup-firstname-error', 'First name is required');
            isValid = false;
        }

        if (!lastname.trim()) {
            showError('signup-lastname-error', 'Last name is required');
            isValid = false;
        }

        if (!validateEmail(email)) {
            showError('signup-email-error', 'Please enter a valid email address');
            isValid = false;
        }

        if (!validatePhone(phone)) {
            showError('signup-phone-error', 'Please enter a valid phone number');
            isValid = false;
        }

        if (!validatePassword(password)) {
            showError('signup-password-error', 'Password must be at least 8 characters with uppercase, lowercase, and number');
            isValid = false;
        }

        if (password !== confirmPassword) {
            showError('signup-confirm-password-error', 'Passwords do not match');
            isValid = false;
        }

        if (!termsAgree) {
            showError('signup-confirm-password-error', 'You must agree to the terms and conditions');
            isValid = false;
        }

        if (!isValid) return;

        // Show loading state
        setLoadingState(signupFormElement, true);

        // Simulate API call
        setTimeout(() => {
            // Mock successful signup
            showNotification('Account created successfully! Welcome to FoodieHub!', 'success');

            // Store user session (mock)
            localStorage.setItem('userLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', `${firstname} ${lastname}`);

            setLoadingState(signupFormElement, false);

            // Redirect to main page after successful signup
            setTimeout(() => {
                window.location.href = 'main.html';
            }, 1500);
        }, 2500);
    }

    function setupRealTimeValidation() {
        // Email validation
        document.getElementById('login-email').addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                showError('login-email-error', 'Please enter a valid email address');
            } else {
                hideError('login-email-error');
            }
        });

        document.getElementById('signup-email').addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                showError('signup-email-error', 'Please enter a valid email address');
            } else {
                hideError('signup-email-error');
            }
        });

        // Phone validation
        document.getElementById('signup-phone').addEventListener('blur', function() {
            if (this.value && !validatePhone(this.value)) {
                showError('signup-phone-error', 'Please enter a valid phone number');
            } else {
                hideError('signup-phone-error');
            }
        });

        // Password confirmation
        document.getElementById('signup-confirm-password').addEventListener('input', function() {
            const password = document.getElementById('signup-password').value;
            if (this.value && this.value !== password) {
                showError('signup-confirm-password-error', 'Passwords do not match');
            } else {
                hideError('signup-confirm-password-error');
            }
        });
    }

    function checkPasswordStrength() {
        const password = passwordInput.value;
        const strengthFill = document.getElementById('password-strength-fill');
        const strengthText = document.getElementById('password-strength-text');

        let strength = 0;
        let feedback = [];

        if (password.length >= 8) strength++;
        else feedback.push('at least 8 characters');

        if (/[a-z]/.test(password)) strength++;
        else feedback.push('lowercase letter');

        if (/[A-Z]/.test(password)) strength++;
        else feedback.push('uppercase letter');

        if (/[0-9]/.test(password)) strength++;
        else feedback.push('number');

        if (/[^A-Za-z0-9]/.test(password)) strength++;
        else feedback.push('special character');

        // Update UI
        const percentage = (strength / 5) * 100;
        strengthFill.style.width = percentage + '%';

        if (strength < 2) {
            strengthFill.style.background = 'var(--error-color)';
            strengthText.textContent = 'Weak password';
        } else if (strength < 4) {
            strengthFill.style.background = 'var(--warning-color)';
            strengthText.textContent = 'Fair password';
        } else {
            strengthFill.style.background = 'var(--success-color)';
            strengthText.textContent = 'Strong password';
        }
    }

    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function validatePhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
    }

    function validatePassword(password) {
        // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
        return passwordRegex.test(password);
    }

    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        errorElement.textContent = message;
        errorElement.style.display = 'block';

        // Add error styling to input
        const inputWrapper = errorElement.previousElementSibling;
        if (inputWrapper && inputWrapper.classList.contains('input-wrapper')) {
            inputWrapper.classList.add('error');
        }
    }

    function hideError(elementId) {
        const errorElement = document.getElementById(elementId);
        errorElement.style.display = 'none';

        // Remove error styling from input
        const inputWrapper = errorElement.previousElementSibling;
        if (inputWrapper && inputWrapper.classList.contains('input-wrapper')) {
            inputWrapper.classList.remove('error');
        }
    }

    function clearAllErrors() {
        document.querySelectorAll('.error-message').forEach(error => {
            error.style.display = 'none';
        });

        document.querySelectorAll('.input-wrapper').forEach(wrapper => {
            wrapper.classList.remove('error');
        });
    }

    function setLoadingState(form, isLoading) {
        const submitBtn = form.querySelector('.auth-submit-btn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');

        if (isLoading) {
            submitBtn.disabled = true;
            btnText.style.display = 'none';
            btnLoading.style.display = 'inline';
        } else {
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
        }
    }

    function showNotification(message, type = 'info', duration = 3000) {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Trigger animation
        setTimeout(() => notification.classList.add('show'), 10);

        // Auto remove
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, duration);
    }

    // Social login buttons (mock functionality)
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.classList.contains('google-btn') ? 'Google' : 'Facebook';
            showNotification(`${provider} login is not implemented in this demo`, 'info');
        });
    });

    // Forgot password link
    document.querySelector('.forgot-password').addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('Password reset functionality would be implemented here', 'info');
    });

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    document.querySelectorAll('.feature-card').forEach(card => {
        observer.observe(card);
    });

    // Check if user is already logged in
    if (localStorage.getItem('userLoggedIn') === 'true') {
        const userEmail = localStorage.getItem('userEmail');
        showNotification(`Welcome back, ${userEmail}!`, 'success');
    }
});