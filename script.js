const showButton = document.querySelectorAll(".show-btn");
const emailInput = document.querySelector(".email-input");
const emailError = document.querySelector(".email-error");
const phoneInput = document.getElementById("phone");
const phoneError = document.querySelector(".phone-error");
const passwordArea = document.querySelectorAll(".password-container");
const passwordInputBox = document.querySelectorAll(".password-input-item");
const passwordInputs = document.querySelectorAll(".password-input");
const firstPasswordInput = passwordInputs[0]
const secondPasswordInput = passwordInputs[1]
const passwordError = document.querySelectorAll(".password-error");
const firstPasswordError = passwordError[0];
const confirmPasswordError = passwordError[1]
const confirmPasswordInput = passwordInputs[1]


console.log(confirmPasswordError)

//validation for email
emailInput.addEventListener("input", () => {
  const value = emailInput.value.trim();

  if (value === "") {
    emailError.textContent = "Email is required";
  } else if (!emailInput.validity.valid) {
    emailError.textContent = "Enter a valid email";
  } else if (emailInput.validity.valid) {
    emailError.textContent = ""
    emailError.style.display = "none";
  }
});

emailInput.addEventListener("focus", () => {
  const value = emailInput.value.trim();

  if (value === "") {
    emailError.textContent = "Email is required";
  }
});

//email field on blur
emailInput.addEventListener("blur", () => {
    emailError.textContent = "";
    emailError.style.display = "none"
})

//Checking phone number validity
phoneInput.addEventListener("input", () => {
  if (!phoneInput.validity.patternMismatch) {
    phoneError.style.display = "none";
    phoneError.textContent = ""
    phoneInput.style.border = "2px solid #2a231f"
  } else {
    phoneError.style.display = "inline";
    phoneError.textContent = "Enter valid phone number"
    phoneInput.style.border = "2px solid #2a231f"
  }
});

//phone field input border to turn black on focus
phoneInput.addEventListener("focus", () => {
    phoneInput.style.border = "2px solid #2a231f"
    phoneError.style.display = "none"
})

//phone number field on blur
phoneInput.addEventListener("blur", () => {
    phoneError.textContent = ""
    passwordError.style.display = "none"
})

// show/hide toggle for form password
showButton.forEach((button) => {
  button.addEventListener("click", () => {
    const passwordInput = button.previousElementSibling;
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
       button.textContent = "🙉";
    } else {
      passwordInput.type = "password";
      button.textContent = "🙈";
    }
  });
});

//Checking password strength
passwordInputs.forEach((input) => {
  const errorMessage = input.parentElement.nextElementSibling;

  input.addEventListener("input", () => {
    const value = input.value;
    const inputContainer = input.parentElement

    //reset classes
    errorMessage.classList.remove("strong-password")
    inputContainer.classList.remove("weak-password-input", "strong-password-input")

    if (value.length === 0) {
       errorMessage.textContent = "Password must be at least 8 characters long";
       inputContainer.classList.add("weak-password-input")
    }
    else if(value.length < 8) {
        errorMessage.textContent = "Password must be at least 8 characters long";
        inputContainer.classList.add("weak-password-input")
    }
   else if(!/[A-Z]/.test(value)){
        errorMessage.textContent = "Add an uppercase character to strengthen password";
        inputContainer.classList.add("weak-password-input")
    }
    else if(!/[0-9]/.test(value)){
        errorMessage.textContent = "Add a number to strengthen password";
        inputContainer.classList.add("weak-password-input")
    }
    else if(!/[^a-zA-Z0-9]/.test(value)){
        errorMessage.textContent = "Add a symbol to strengthen password";
        inputContainer.classList.add("weak-password-input")
    }
    else{
        errorMessage.textContent = "strong password!";
        errorMessage.classList.add("strong-password");
        inputContainer.classList.add("strong-password-input");
    }

  });
});

//password field on blur
passwordInputs.forEach((input, index) => {
    const errorMessage = passwordError[index];

    input.addEventListener("blur", () => {
        errorMessage.textContent = "";
        input.parentElement.classList.remove("weak-password-input", "strong-password-input");
        errorMessage.classList.remove("strong-password")
    })
})

//Confirm password logic
confirmPasswordInput.addEventListener('input', () => {
    const firstValue = firstPasswordInput.value;
    const confirmValue = confirmPasswordInput.value;
    const confirmInputBox = passwordInputBox[1]

    confirmPasswordError.classList.remove("passwords-unmatch-msg")
    confirmInputBox.classList.remove("passwords-unmatch-border")
    confirmPasswordError.classList.remove("passwords-match-msg")
    confirmInputBox.classList.remove("passwords-match")

    if(confirmValue !== firstValue){
        confirmPasswordError.textContent = "Passwords don't match"
        confirmPasswordError.classList.add("passwords-unmatch-msg")
        confirmInputBox.classList.add("passwords-unmatch-border")
    }else{
        confirmPasswordError.textContent = "Passwords match!"
        confirmPasswordError.classList.add("passwords-match-msg")
        confirmInputBox.classList.add("passwords-match-border")
    }

})
