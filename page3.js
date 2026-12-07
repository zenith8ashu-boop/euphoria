document.addEventListener("DOMContentLoaded", function () {

    // Get junior's name
    const name = localStorage.getItem("juniorName") || "Junior";

    // Personalized welcome
    document.getElementById("welcome").textContent =
        `Hey, ${name}!`;

    const options = document.querySelectorAll(".option");
    const continueBtn = document.getElementById("continueBtn");

    let selectedAnswer = "";

    // Select personality
    options.forEach(function (option) {

        option.addEventListener("click", function () {

            // Remove previous selection
            options.forEach(function (btn) {
                btn.classList.remove("selected");
            });

            // Highlight selected option
            this.classList.add("selected");

            // Save selected personality
            selectedAnswer = this.dataset.answer;

            // Enable continue button
            continueBtn.disabled = false;

        });

    });

    // Continue to Page 4
    continueBtn.addEventListener("click", function () {

        if (!selectedAnswer) return;

        localStorage.setItem("partyPersonality", selectedAnswer);

        window.location.href = "page4.html";

    });

});