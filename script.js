document.addEventListener("DOMContentLoaded", function() {
    const overlay = document.getElementById("imageOverlay");
    const closeButton = document.getElementById("closePopupbutton");

    // check if user has already seen popup
    if (!localStorage.getItem("popupShown")) {
        overlay.style.display = "flex";

    }

    closeButton.addEventListener("click", function() {
        overlay.style.display = "none";

        //ensure popup wont happen again
        localStorage.setItem("popupShown", "true");
    });
});