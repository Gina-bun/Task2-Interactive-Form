const showButton = document.querySelectorAll(".show-btn")
const emailInput = document.querySelector(".email-input")
const emailError = document.querySelector(".email-error")
const phoneInput = document.getElementById("phone")
const phoneError = document.querySelector(".phone-error")
const passwordInput = document.querySelectorAll(".password-input")
const firstPasswordInput = document.querySelectorAll(".password-input")[0]
const secondPasswordInput = document.querySelectorAll(".password-input")[1]
const confirmPasswordError = secondPasswordInput.nextElementSibling.nextElementSibling

//validation for email
emailInput.addEventListener("input", () => {
    const value = emailInput.value.trim();

    if(value === ""){
        emailError.style.display = "none"
    }
    else if(!emailInput.validity.valid) {
        emailError.textContent = "Enter a valid email"
    }
    else if(emailInput.validity.valid){
        emailError.style.display = "none"
    }
   
})

//Checking phone number validity
phoneInput.addEventListener("input", () => {
    if(!phoneInput.validity.patternMismatch) {
        phoneError.style.display = "none"
    }else {
        phoneError.style.display = "inline"
    }
})

// show/hide toggle for form password
showButton.forEach((button) => {
  button.addEventListener("click", () => {
    const passwordInput = button.previousElementSibling;

    if (passwordInput.type === "password") {
      passwordInput.type ="text"
    } else {
      passwordInput.type = "password"
    }
  });
});



//Checking password strength
passwordInput.forEach((input) => {
    const passwordError = input.nextElementSibling.nextElementSibling

    input.addEventListener("input", () => {
        const password = input.value;
        
        if(password.length === 0){
            passwordError.textContent = ""
        }
        else if(password.length < 8){
            passwordError.textContent = "Password must be at least 8 charcters long"
        }
        else if(!/[A-Z]/.test(password)){
            passwordError.textContent = "Add at least one uppercase letter"
        }else if(!/[0-9]/.test(password)){
            passwordError.textContent = "Add at least one number"
        }else{
            passwordError.textContent = "Strong password"
            passwordError.classList.add('strong-password')
        }
    })
})

//check if passwords match
secondPasswordInput.addEventListener("input", () => {
    if(secondPasswordInput.value !== firstPasswordInput.value) {
        confirmPasswordError.textContent = "Passwords do not match"
    }
    else{
        confirmPasswordError.textContent = "Passwords match!"
         confirmPasswordError.style.color = "green"
    }
})