// Registration popup: shows once per visitor, then stays closed.
(function () {
    var overlay = document.getElementById("imagePopup");
    var closeButton = document.getElementById("closePopupButton");
    if (!overlay || !closeButton) return;

    var KEY = "popupShown";

    // Some browsers block localStorage (private mode); fail quietly.
    function alreadySeen() {
        try { return localStorage.getItem(KEY) === "true"; } catch (e) { return false; }
    }

    function openPopup() {
        overlay.hidden = false;
        closeButton.focus();
    }

    function closePopup() {
        overlay.hidden = true;
        try { localStorage.setItem(KEY, "true"); } catch (e) {}
    }

    if (!alreadySeen()) openPopup();

    closeButton.addEventListener("click", closePopup);

    // Click outside the card to close
    overlay.addEventListener("click", function (event) {
        if (event.target === overlay) closePopup();
    });

    // Escape to close
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !overlay.hidden) closePopup();
    });
})();
