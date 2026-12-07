document.addEventListener("DOMContentLoaded", function () {

    // Get junior's name
    const name = localStorage.getItem("juniorName") || "Junior";

    // Personalized greeting
    document.getElementById("welcome").textContent =
        `Hey, ${name}!`;

    const options = document.querySelectorAll(".option");
    const revealBtn = document.getElementById("revealBtn");

    let selectedAnswer = "";

    // Handle answer selection
    options.forEach(function (option) {

        option.addEventListener("click", function () {

            options.forEach(function (btn) {
                btn.classList.remove("selected");
            });

            this.classList.add("selected");

            selectedAnswer = this.dataset.answer;

            revealBtn.disabled = false;

        });

    });

    // Reveal invitation
    revealBtn.addEventListener("click", function () {

        if (!selectedAnswer) return;

        localStorage.setItem("finalAnswer", selectedAnswer);

        window.location.href = "page5.html";

    });

});