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
emailInput.addEventListener("focus", () => {
    const value = emailInput.value.trim();

    if(value === ""){
        emailError.textContent = "Email is required"
    }
})

emailInput.addEventListener("input", () => {
    const value = emailInput.value.trim();

    if(value === ""){
        emailError.textContent = "Email is required"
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
      button.textContent = "hide"
    } else {
      passwordInput.type = "password"
      button.textContent = "show"
    }
  });
});



//Checking password strength
passwordInput.forEach((input) => {
    const passwordError = input.nextElementSibling.nextElementSibling

    input.addEventListener("input", () => {
        const password = input.value;

        //reset the classes
        input.classList.remove("weak-password-input")
        input.classList.remove("strong-password-input")
        passwordError.classList.remove("strong-password-input")
        passwordError.textContent = ""

        if(password.length === 0){
           return
        }

        if(password.length < 8){
            passwordError.textContent = "Password must be at least 8 charcters long"
            input.classList.add('weak-password-input')
            return
        }
        
        if(!/[A-Z]/.test(password)){
            passwordError.textContent = "Add at least one uppercase letter"
            input.classList.add('weak-password-input')
            return
        }
        
        if(!/[0-9]/.test(password)){
            passwordError.textContent = "Add at least one number"
            input.classList.add('weak-password-input')
            return
        }

        //strong password
        passwordError.textContent = "Strong password"
        passwordError.classList.add('strong-password')
        input.classList.add('strong-password-input')
        
    })
})

//check if passwords match
secondPasswordInput.addEventListener("input", () => {
    //reset classes
    secondPasswordInput.classList.remove('passwords-unmatched')
    secondPasswordInput.classList.remove('passwords-matched')
    confirmPasswordError.textContent = ""

    const firstValue = firstPasswordInput.value
    const secondValue = secondPasswordInput.value

    //if input is empty
    if (secondValue.length === 0){
        return
    }

    if(secondValue !== firstValue) {
        confirmPasswordError.textContent = "Passwords do not match"
        confirmPasswordError.style.color = "red"
        secondPasswordInput.classList.add('passwords-unmatched')
    }
    else{
        confirmPasswordError.textContent = "Passwords match!"
         confirmPasswordError.style.color = "green"
         secondPasswordInput.classList.add('passwords-matched')
    }
})