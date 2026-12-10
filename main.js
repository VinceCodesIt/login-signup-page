const logIn = document.querySelector("#login-form");
const signUp = document.querySelector("#sign-up-form");
const heading = document.querySelector("#heading");
const buttons = document.querySelectorAll("[data-show]");
const password = document.querySelector("#sign-up-password");
const confirmPassword = document.querySelector("#confirm-password");
const errorMessage = document.querySelector("#errorMessage");
const showButton = document.querySelector(".showPassword");
const input = document.querySelector("#log-in-password");

logIn.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("login submitted")

})
signUp.addEventListener("submit", (e) => {
    e.preventDefault();

    if (password.value !== confirmPassword.value) {
        errorMessage.textContent = "Passwords Do not Match!";
        return;
    }
    else {
        clearError();
    }
    console.log("signup successful")
})

confirmPassword.addEventListener("input", clearError)

password.addEventListener("input", clearError)

function clearError() {
    errorMessage.textContent = "";
}

function showForm(formId) {
    logIn.classList.add("hidden");
    signUp.classList.add("hidden");

    if (logIn.id === formId) {
        logIn.classList.remove("hidden");
        heading.textContent = "Welcome Back";
    }
    else if (signUp.id === formId) {
        signUp.classList.remove("hidden");
        heading.textContent = "Create Account";
    }


    buttons.forEach((button) => {
        button.classList.toggle("active", button.dataset.show === formId);
    });


}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const targetId = button.dataset.show;
        showForm(targetId);
    })
})

showButton.addEventListener("click", () => {
    if (input.type === "password"){
        input.type="text";
        showButton.textContent="H"
    }
    else{
        input.type="password";
         showButton.textContent="S"
    }
})