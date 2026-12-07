document.addEventListener("DOMContentLoaded", function () {

  const name = localStorage.getItem("juniorName") || "Junior";

  document.getElementById("welcome").textContent = `Hey, ${name}!`;

  const options = document.querySelectorAll(".option");
  const continueBtn = document.getElementById("continueBtn");

  let selectedAnswer = "";

  options.forEach(option => {
    option.addEventListener("click", function () {

      options.forEach(btn => btn.classList.remove("selected"));

      this.classList.add("selected");

      selectedAnswer = this.dataset.answer;

      continueBtn.disabled = false;
    });
  });

  continueBtn.addEventListener("click", function () {

    if (!selectedAnswer) return;

    localStorage.setItem("partyExcitement", selectedAnswer);

    if (selectedAnswer === "0%") {
      window.location.href = "error.html";
    } else {
      window.location.href = "page3.html";
    }

  });

});