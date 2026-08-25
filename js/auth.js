function showError(input, message) {

    const formGroup = input.parentElement;
    const errorMessage = formGroup.querySelector(".error-message");

    errorMessage.textContent = message;

    input.classList.remove("success");
    input.classList.add("error");

}


function clearError(input) {

    const formGroup = input.parentElement;
    const errorMessage = formGroup.querySelector(".error-message");

    errorMessage.textContent = "";

    input.classList.remove("error");
    input.classList.add("success");

}

// Validar email

function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}


// ================
// LOGIN
// ================

const loginForm = document.querySelector("#login-form");

if (loginForm) {

    const loginEmail = document.querySelector("#login-email");
    const loginPassword = document.querySelector("#login-password");


    loginForm.addEventListener("submit", (event) => {

        event.preventDefault();

        let isValid = true;


        // EMAIL VACÍO

        if (loginEmail.value.trim() === "") {

            showError(
                loginEmail,
                "Email is required"
            );

            isValid = false;

        }

        // EMAIL INVÁLIDO

        else if (!isValidEmail(loginEmail.value.trim())) {

            showError(
                loginEmail,
                "Enter a valid email"
            );

            isValid = false;

        }

        else {

            clearError(loginEmail);

        }


        // PASSWORD

        if (loginPassword.value.trim() === "") {

            showError(
                loginPassword,
                "Password is required"
            );

            isValid = false;

        }

        else if (loginPassword.value.length < 6) {

            showError(
                loginPassword,
                "Password must be at least 6 characters"
            );

            isValid = false;

        }

        else {

            clearError(loginPassword);

        }


        // SI TODO ESTÁ BIEN

        if (isValid) {

            const savedUser = JSON.parse(
                localStorage.getItem("nexusUser")
            );

            if (!savedUser) {

                alert("No account found. Please register first.");

                return;

            }

            if (
                loginEmail.value.trim() === savedUser.email &&
                loginPassword.value === savedUser.password
            ) {

                loginForm.reset();

                window.location.href = "./dashboard.html";

            } else {

                alert(
                    "Incorrect email or password."
                );

            }

        }

    });

}


// ===================
// REGISTER
// ===================

const registerForm = document.querySelector("#register-form");

if (registerForm) {

    const registerName =
        document.querySelector("#register-name");

    const registerEmail =
        document.querySelector("#register-email");

    const registerPassword =
        document.querySelector("#register-password");

    const confirmPassword =
        document.querySelector("#confirm-password");


    registerForm.addEventListener("submit", (event) => {

        event.preventDefault();

        let isValid = true;


        // USERNAME

        if (registerName.value.trim() === "") {

            showError(
                registerName,
                "Username is required"
            );

            isValid = false;

        }

        else if (registerName.value.trim().length < 3) {

            showError(
                registerName,
                "Username must be at least 3 characters"
            );

            isValid = false;

        }

        else {

            clearError(registerName);

        }


        // EMAIL

        if (registerEmail.value.trim() === "") {

            showError(
                registerEmail,
                "Email is required"
            );

            isValid = false;

        }

        else if (!isValidEmail(registerEmail.value.trim())) {

            showError(
                registerEmail,
                "Enter a valid email"
            );

            isValid = false;

        }

        else {

            clearError(registerEmail);

        }


        // PASSWORD

        if (registerPassword.value.trim() === "") {

            showError(
                registerPassword,
                "Password is required"
            );

            isValid = false;

        }

        else if (registerPassword.value.length < 6) {

            showError(
                registerPassword,
                "Password must be at least 6 characters"
            );

            isValid = false;

        }

        else {

            clearError(registerPassword);

        }


        // CONFIRM PASSWORD

        if (confirmPassword.value.trim() === "") {

            showError(
                confirmPassword,
                "Please confirm your password"
            );

            isValid = false;

        }

        else if (
            confirmPassword.value !==
            registerPassword.value
        ) {

            showError(
                confirmPassword,
                "Passwords do not match"
            );

            isValid = false;

        }

        else {

            clearError(confirmPassword);

        }


        // SI TODO ESTÁ CORRECTO

        if (isValid) {

            const user = {
                username: registerName.value.trim(),
                email: registerEmail.value.trim(),
                password: registerPassword.value
            };

            localStorage.setItem(
                "nexusUser",
                JSON.stringify(user)
            );

            alert("Account created successfully!");

            registerForm.reset();

            window.location.href = "./login.html";

        }

    });

}

// ==========================================
// QUITAR ERRORES MIENTRAS EL USUARIO ESCRIBE
// ==========================================

const inputs = document.querySelectorAll(".form-group input");

inputs.forEach((input) => {

    input.addEventListener("input", () => {

        clearError(input);

    });

});