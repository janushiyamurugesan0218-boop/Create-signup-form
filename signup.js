document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signupForm');
    
    // Select input items
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');

    // Select dynamic error container positions
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmError = document.getElementById('confirmError');

    // Standard structure filter expression for email inputs
    const emailRegEx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    signupForm.addEventListener('submit', (e) => {
        // Halt system auto refresh loops
        e.preventDefault();
        
        let isFormValid = true;

        // 1. Full Name Validation
        if (username.value.trim() === "") {
            nameError.style.display = 'block';
            username.style.borderColor = '#ef4444';
            isFormValid = false;
        } else {
            nameError.style.display = 'none';
            username.style.borderColor = '#cbd5e1';
        }

        // 2. Email Address Validation
        if (!emailRegEx.test(email.value.trim())) {
            emailError.style.display = 'block';
            email.style.borderColor = '#ef4444';
            isFormValid = false;
        } else {
            emailError.style.display = 'none';
            email.style.borderColor = '#cbd5e1';
        }

        // 3. Password Length Check (8 Character Requirement)
        if (password.value.trim().length < 8) {
            passwordError.style.display = 'block';
            password.style.borderColor = '#ef4444';
            isFormValid = false;
        } else {
            passwordError.style.display = 'none';
            password.style.borderColor = '#cbd5e1';
        }

        // 4. Match Verification Check 
        if (confirmPassword.value.trim() === "" || password.value.trim() !== confirmPassword.value.trim()) {
            confirmError.style.display = 'block';
            confirmPassword.style.borderColor = '#ef4444';
            isFormValid = false;
        } else {
            confirmError.style.display = 'none';
            confirmPassword.style.borderColor = '#cbd5e1';
        }

        // Success verification conditional block
        if (isFormValid) {
            alert('✨ Account created successfully! Client-side JS validation rules passed.');
            console.log('Registered User:', username.value.trim());
            // Safe to transmit payload to registration database server endpoints here.
        }
    });
});