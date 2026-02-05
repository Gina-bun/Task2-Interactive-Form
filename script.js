const showButton = document.querySelectorAll(".show-btn");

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
