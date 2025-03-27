const privacyInput = document.querySelector(".reservation-privacy__input");
const submitButton = document.querySelector(".res-info-form__submit");

console.log(privacyInput, submitButton);

privacyInput.addEventListener("change", function () {
    if (this.checked) {
        // チェックが入った場合、inactiveクラスを削除
        submitButton.classList.remove("inactive");
    } else {
        // チェックが外れた場合、inactiveクラスを追加（必要なら）
        submitButton.classList.add("inactive");
    }
});
