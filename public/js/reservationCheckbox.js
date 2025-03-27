document.querySelectorAll(".res-info-form__option-checkbox-label").forEach((label) => {
    label.addEventListener("click", (e) => {
        const checkbox = label.querySelector(".res-info-form__option-checkbox-input");
        if (checkbox) {
            checkbox.checked = !checkbox.checked;

            e.preventDefault();
        }
    });
});
