document.getElementById("nameForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const nameInput = document.getElementById("username");
    const name = nameInput.value.trim();

    if (name === "") {
        alert("Please enter your name!");
        nameInput.focus();
        return;
    }

    // Save junior's name
    localStorage.setItem("juniorName", name);

    // Redirect to Page 2
    window.location.href = "page2.html";

});