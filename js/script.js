const loginBox = document.getElementById('loginBox');
const signupBox = document.getElementById('signupBox');
const dashboardBox = document.getElementById('dashboardBox');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const showSignup = document.getElementById('showSignup');
const showLogin = document.getElementById('showLogin');
const logoutBtn = document.getElementById('logoutBtn');


showSignup.addEventListener('click', function(e) {
    e.preventDefault();
    loginBox.style.display = 'none';
    signupBox.style.display = 'block';
});


showLogin.addEventListener('click', function(e) {
    e.preventDefault();
    signupBox.style.display = 'none';
    loginBox.style.display = 'block';
});


function setupPasswordToggle(toggleId, inputId) {
    const toggleBtn = document.getElementById(toggleId);
    const passwordInput = document.getElementById(inputId);

    toggleBtn.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });
}


setupPasswordToggle('toggleLoginPassword', 'loginPassword');
setupPasswordToggle('toggleSignupPassword', 'signupPassword');
setupPasswordToggle('toggleConfirmPassword', 'signupConfirmPassword');


$('#loginForm').on('submit', function(e) {
    e.preventDefault();
    
    var email = $('#loginEmail').val();
    var password = $('#loginPassword').val();
    var errorDiv = $('#loginError');
    
    errorDiv.text('');

    $.ajax({
        url: 'api/login.php',
        type: 'POST',
        dataType: 'json',
        contentType: 'application/x-www-form-urlencoded',
        data: {
            email: email,
            password: password
        },
        success: function(response) {
            if (response.success) {
                $('#loginBox').hide();
                $('#signupBox').hide();
                $('#dashboardBox').show();
                $('#userName').text(response.user.first_name + ' ' + response.user.last_name);
                $('#userEmail').text(response.user.email_address);
            } else {
                errorDiv.text(response.message);
            }
        },
        error: function(xhr, status, error) {
            errorDiv.text('Connection error: ' + error);
        }
    });
});


signupForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const errorDiv = document.getElementById('signupError');
    const confirmErrorDiv = document.getElementById('confirmError');

    
    errorDiv.innerText = '';
    confirmErrorDiv.innerText = '';

    
    let hasError = false;

    if (password.length < 6) {
        errorDiv.innerText = 'Password must be at least 6 characters!';
        hasError = true;
    }

    if (password !== confirmPassword) {
        confirmErrorDiv.innerText = 'Passwords do not match!';
        hasError = true;
    }

    if (!hasError) {
        const nameParts = name.trim().split(/\s+/);
        let firstName, middleName, lastName;
        
        if (nameParts.length === 1) {
            firstName = nameParts[0];
            middleName = '';
            lastName = nameParts[0];
        } else if (nameParts.length === 2) {
            firstName = nameParts[0];
            middleName = '';
            lastName = nameParts[1];
        } else {
            firstName = nameParts[0];
            middleName = nameParts.slice(1, -1).join(' ');
            lastName = nameParts[nameParts.length - 1];
        }

        $.ajax({
            url: 'api/create-user.php',
            type: 'POST',
            dataType: 'json',
            contentType: 'application/x-www-form-urlencoded',
            data: {
                first_name: firstName,
                middle_name: middleName,
                last_name: lastName,
                username: email.split('@')[0],
                password: password,
                email_address: email,
                mobile_no: '0000-000-0000'
            },
            success: function(response) {
                if (response.success) {
                    loginBox.style.display = 'none';
                    signupBox.style.display = 'none';
                    dashboardBox.style.display = 'block';
                    document.getElementById('userName').innerText = name;
                    document.getElementById('userEmail').innerText = email;
                    alert('Registration successful!');
                } else {
                    errorDiv.innerText = response.message || 'Registration failed. Please try again.';
                }
            },
            error: function(xhr, status, error) {
                errorDiv.innerText = 'Connection error: ' + error;
            }
        });
    }
});


logoutBtn.addEventListener('click', function() {
    dashboardBox.style.display = 'none';
    loginBox.style.display = 'block';
    
    
    loginForm.reset();
    signupForm.reset();
    
    
    document.getElementById('loginError').innerText = '';
    document.getElementById('signupError').innerText = '';
    document.getElementById('confirmError').innerText = '';
});

function submitForm() {
   
}