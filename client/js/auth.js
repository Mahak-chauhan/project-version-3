// ==========================================
// LOGIN
// ==========================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const email =
            document.getElementById("email").value.trim();

        const password =
            document.getElementById("password").value;

        let isValid = true;


        // Email validation
        if (!validateEmail(email)) {

            document.getElementById("emailError").textContent =
                "Please enter a valid email";

            isValid = false;

        } else {

            document.getElementById("emailError").textContent = "";

        }


        // Password validation
        if (password.length < 6) {

            document.getElementById("passwordError").textContent =
                "Password must be at least 6 characters";

            isValid = false;

        } else {

            document.getElementById("passwordError").textContent = "";

        }


        if (!isValid) {
            return;
        }


        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );


            const data = await response.json();


            if (response.ok) {

                // Save JWT token
                localStorage.setItem(
                    "token",
                    data.token
                );


                // Save user information
                localStorage.setItem(
                    "user",
                    JSON.stringify(data.user)
                );


                // Existing SkillSync authentication
                localStorage.setItem(
                    "isLoggedIn",
                    "true"
                );


                // Save email for existing dashboard logic
                localStorage.setItem(
                    "userEmail",
                    data.user?.email || email
                );


                alert("Login Successful!");


                window.location.href =
                    "dashboard.html";

            } else {

                alert(
                    data.message ||
                    "Invalid email or password"
                );

            }

        } catch (error) {

            console.error(
                "Login error:",
                error
            );

            alert(
                "Unable to connect to server. Please make sure the server is running."
            );

        }

    });

}


// ==========================================
// REGISTER
// ==========================================

const registerForm =
    document.getElementById("registerForm");


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        async function (e) {

            e.preventDefault();


            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const password =
                document.getElementById("password").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;


            let isValid = true;


            // Clear previous errors

            document.getElementById(
                "nameError"
            ).textContent = "";

            document.getElementById(
                "emailError"
            ).textContent = "";

            document.getElementById(
                "passwordError"
            ).textContent = "";

            document.getElementById(
                "confirmPasswordError"
            ).textContent = "";


            // Name validation

            if (name.length < 2) {

                document.getElementById(
                    "nameError"
                ).textContent =
                    "Please enter your name";

                isValid = false;

            }


            // Email validation

            if (!validateEmail(email)) {

                document.getElementById(
                    "emailError"
                ).textContent =
                    "Please enter a valid email";

                isValid = false;

            }


            // Password validation

            if (password.length < 6) {

                document.getElementById(
                    "passwordError"
                ).textContent =
                    "Password must be at least 6 characters";

                isValid = false;

            }


            // Confirm password

            if (password !== confirmPassword) {

                document.getElementById(
                    "confirmPasswordError"
                ).textContent =
                    "Passwords do not match";

                isValid = false;

            }


            if (!isValid) {
                return;
            }


            // Register with backend

            try {

                const response = await fetch(
                    "http://localhost:5000/api/auth/register",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            name,
                            email,
                            password
                        })
                    }
                );


                const data =
                    await response.json();


                if (response.ok) {

                    alert(
                        "Registration Successful! Please login."
                    );


                    window.location.href =
                        "login.html";

                } else {

                    alert(
                        data.message ||
                        "Registration failed"
                    );

                }

            } catch (error) {

                console.error(
                    "Registration error:",
                    error
                );

                alert(
                    "Unable to connect to server. Please make sure the server is running."
                );

            }

        }
    );

}


// ==========================================
// EMAIL VALIDATION
// ==========================================

function validateEmail(email) {

    const re =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return re.test(email);

}


// ==========================================
// SHOW / HIDE PASSWORD
// ==========================================

function togglePassword() {

    const passwordInput =
        document.getElementById("password");

    const eyeIcon =
        document.getElementById("eyeIcon");


    if (!passwordInput || !eyeIcon) {
        return;
    }


    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        eyeIcon.innerHTML = `
            <path
                d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94">
            </path>

            <line
                x1="1"
                y1="1"
                x2="23"
                y2="23">
            </line>
        `;

    } else {

        passwordInput.type = "password";

        eyeIcon.innerHTML = `
            <path
                d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z">
            </path>

            <circle
                cx="12"
                cy="12"
                r="3">
            </circle>
        `;

    }

}


// ==========================================
// SOCIAL LOGIN
// ==========================================

function socialLogin(provider) {

    alert(
        provider +
        " login is not implemented yet."
    );

}


// ==========================================
// LOGOUT
// ==========================================

function logout() {

    // Remove authentication data
    localStorage.removeItem("token");

    // Remove logged-in user
    localStorage.removeItem("user");

    // Remove old authentication flag
    localStorage.removeItem("isLoggedIn");

    // Remove stored email
    localStorage.removeItem("userEmail");


    // Return to login page
    window.location.href =
        "login.html";
}