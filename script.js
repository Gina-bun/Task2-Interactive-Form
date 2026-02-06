const showButton = document.querySelectorAll(".show-btn");
const emailInput = document.querySelector(".email-input");
const emailError = document.querySelector(".email-error");
const phoneInput = document.getElementById("phone");
const phoneError = document.querySelector(".phone-error");
const passwordArea = document.querySelectorAll(".password-container");
const passwordInputBox = document.querySelectorAll(".password-input-item");
const passwordInput = document.querySelectorAll(".password-input");
const passwordError = document.querySelectorAll(".password-error");
const firstPasswordError = passwordError[0];
const confirmPasswordError = passwordArea[1];

//validation for email
emailInput.addEventListener("focus", () => {
  const value = emailInput.value.trim();

  if (value === "") {
    emailError.textContent = "Email is required";
  }
});

emailInput.addEventListener("input", () => {
  const value = emailInput.value.trim();

  if (value === "") {
    emailError.textContent = "Email is required";
  } else if (!emailInput.validity.valid) {
    emailError.textContent = "Enter a valid email";
  } else if (emailInput.validity.valid) {
    emailError.style.display = "none";
  }
});

//Checking phone number validity
phoneInput.addEventListener("input", () => {
  if (!phoneInput.validity.patternMismatch) {
    phoneError.style.display = "none";
  } else {
    phoneError.style.display = "inline";
  }
});

// show/hide toggle for form password
showButton.forEach((button) => {
  button.addEventListener("click", () => {
    const passwordInput = button.previousElementSibling;

    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      button.textContent = "hide";
    } else {
      passwordInput.type = "password";
      button.textContent = "show";
    }
  });
});

//Checking password strength
passwordInput.forEach((input) => {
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
    else if(!/[^a-zA-Z0-9)]/.test(value)){
        errorMessage.textContent = "Add a symbol to strengthen password";
        inputContainer.classList.add("weak-password-input")
    }
    else{
        errorMessage.textContent = "strong password!";
        errorMessage.classList.add("strong-password")
        inputContainer.classList.add("strong-password-input")
    }

  });
});
