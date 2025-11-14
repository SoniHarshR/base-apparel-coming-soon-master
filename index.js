const requiredError = document.querySelector(".required_field");
const invalidEmailError = document.querySelector(".invalid_email");
const errorIconElement = document.querySelector(".error-icon");

const submitBtn = document.getElementById("submit_form");
submitBtn.addEventListener("click", () => {
    const userEmail = document.getElementById("email").value;
    if (!userEmail) {
        requiredError.classList.add("active");
        invalidEmailError.classList.remove("active");
        errorIconElement.classList.add("active");
    } else if (!userEmail.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)) {
        invalidEmailError.classList.add("active");
        requiredError.classList.remove("active");
        errorIconElement.classList.add("active");
    } else {
        requiredError.classList.remove("active");
        invalidEmailError.classList.remove("active");
        errorIconElement.classList.remove("active");
    }
});

