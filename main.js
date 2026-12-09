const logIn = document.querySelector("#login-form");
const signUp = document.querySelector("#sign-up-form");
const heading = document.querySelector("#heading");
const buttons = document.querySelectorAll("[data-show]");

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

    
        buttons.forEach((button) =>{
            button.classList.toggle("active", button.dataset.show === formId);
        });
    
}

buttons.forEach((button) =>{
    button.addEventListener("click",()=>{
       const targetId = button.dataset.show;
       showForm(targetId);
    })
})

 