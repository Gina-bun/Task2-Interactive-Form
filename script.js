const showButton = document.querySelectorAll(".show-btn")
const emailInput = document.querySelector(".email-input")
const emailError = document.querySelector(".email-error")
const phoneInput = document.getElementById("phone")
const phoneError = document.querySelector(".phone-error")
const passwordInputBox = document.querySelectorAll(".password-input-item")
const passwordInput = document.querySelectorAll(".password-input")
const firstpasswordInputBox = passwordInputBox[0]
const secondpasswordInputBox = passwordInputBox[1]
const confirmPasswordError = secondpasswordInputBox.nextElementSibling

console.log(passwordInputBox)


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
    const passwordInputBox = button.previousElementSibling;

    if (passwordInputBox.type === "password") {
      passwordInputBox.type ="text"
      button.textContent = "hide"
    } else {
      passwordInputBox.type = "password"
      button.textContent = "show"
    }
  });
});



//Checking password strength
passwordInputBox.forEach((input) => {
    const passwordError = input.nextElementSibling

    input.addEventListener("input", () => {
        const password = passwordInput.value;

        //reset the classes
        input.classList.remove("weak-password-input")
        input.classList.remove("strong-password-input")
        passwordError.classList.remove("strong-password")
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
secondpasswordInputBox.addEventListener("input", () => {
    const firstValue = firstpasswordInputBox.value
    const secondValue = secondpasswordInputBox.value
    
    //reset classes
    secondpasswordInputBox.classList.remove('passwords-unmatched')
    secondpasswordInputBox.classList.remove('passwords-matched')
    confirmPasswordError.textContent = ""

    //if input is empty
    if (secondValue.length === 0){
        return
    }

    if(secondValue !== firstValue) {
        confirmPasswordError.textContent = "Passwords do not match"
        confirmPasswordError.style.color = "red"
        secondpasswordInputBox.classList.add('passwords-unmatched')
    }
    else{
        confirmPasswordError.textContent = "Passwords match!"
         confirmPasswordError.style.color = "green"
         secondpasswordInputBox.classList.add('passwords-matched')
    }
})