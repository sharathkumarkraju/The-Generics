
const artistCards = document.querySelectorAll('.artist-card');
artistCards.forEach(card => {
    card.addEventListener('click', () => {
        selectCard(card);
    });
});

function selectCard(card) {
    artistCards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
}

    document.addEventListener("keydown", function (event) {
        const key = event.key.toLowerCase();

        if (event.target.tagName === "INPUT" || event.target.targetName === "TEXTAREA")
            return;

        switch (key) {
            case "h":
                window.location.href = "/index.html";
                break;

            case "s":
                window.location.href = "/store.html";
                break;
            case "o":
                window.location.href = "/about.html";
                break;

            case "y":
                window.open("https://www.youtube.com", "_blank");
                break;
            case "f":
                window.open("https://www.facebook.com", "_blank");
                break;

            case "p":
                window.open("https://www.spotify.com", "_blank");
                break;
            default:
                break;
        }
    });

// BUY TICKETS


