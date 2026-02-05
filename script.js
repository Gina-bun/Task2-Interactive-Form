const showButton = document.querySelectorAll(".show-btn");
const phoneInput = document.getElementById("phone")
const phoneError = document.querySelector(".phone-error")

// show/hide toggle for form password
showButton.forEach((button) => {
  button.addEventListener("click", () => {
    const passwordInput = button.previousElementSibling;

    if (passwordInput.type === "password") {
      passwordInput.type ="text";
    } else {
      passwordInput.type = "password";
    }
  });
});

//Checking phone number validity
phoneInput.addEventListener("input", () => {
    if(!phoneInput.validity.patternMismatch) {
        phoneError.style.display = "none"
    }else {
        phoneError.style.display = "inline"
    }
})
