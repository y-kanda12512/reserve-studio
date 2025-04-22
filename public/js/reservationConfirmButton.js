const privacyInput = document.querySelector(".reservation-privacy__input");
const submitButton = document.querySelector(".res-info-form__submit");

console.log(privacyInput, submitButton);

privacyInput.addEventListener("change", function () {
    if (this.checked) {
        submitButton.classList.remove("inactive");
    } else {
        submitButton.classList.add("inactive");
    }
});
