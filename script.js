
// Find the theme button
const themeButton = document.getElementById("theme-toggle");

// Get the saved theme from browser storage
let savedTheme = localStorage.getItem("theme");

// Use light mode if no preference has been saved
if (savedTheme === null) {
    savedTheme = "light";
}

// Apply the saved theme
document.documentElement.dataset.theme = savedTheme;


// Update the button text
function updateButton() {

    if (savedTheme === "light") {
        themeButton.textContent = "☾ DARK";
    } else {
        themeButton.textContent = "☀ LIGHT";
    }

}

// Display the correct button text
updateButton();


// Listen for button clicks
themeButton.addEventListener("click", function() {

    // Switch between light and dark
    if (savedTheme === "light") {
        savedTheme = "dark";
    } else {
        savedTheme = "light";
    }

    // Apply the selected theme
    document.documentElement.dataset.theme = savedTheme;

    // Remember the selection
    localStorage.setItem("theme", savedTheme);

    // Update the button
    updateButton();

});
