document.addEventListener("DOMContentLoaded", function () {
  const name = localStorage.getItem("juniorName") || "Junior";

  document.getElementById("personalMessage").textContent =
    `Hey ${name}, this is your official invitation. We can't wait to see you!`;
});