var themeButtons = document.querySelectorAll("#themeButton");

for (var i = 0; i < themeButtons.length; i++) {
    themeButtons[i].addEventListener("click", function() {
        document.body.classList.toggle("dark-theme");
    });
}

var toggleButton = document.getElementById("toggleSkills");
var skillsSection = document.getElementById("skillsSection");

if (toggleButton) {
    toggleButton.addEventListener("click", function() {
        if (skillsSection.style.display === "none") {
            skillsSection.style.display = "block";
        } else {
            skillsSection.style.display = "none";
        }
    });
}

var timeButton = document.getElementById("timeButton");
var dateTime = document.getElementById("dateTime");

if (timeButton) {
    timeButton.addEventListener("click", function() {
        dateTime.innerHTML = new Date();
    });
}
