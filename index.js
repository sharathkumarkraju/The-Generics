
document.addEventListener("DOMContentLoaded", function () {

    // Use event delegation: listen for clicks on the document
    document.addEventListener("click", function (e) {

        if (e.target.classList.contains("tour-btn")) {
            e.target.classList.add("active-buy");
            e.target.disabled = true;
            e.target.innerText = "BOOKED ✓";

            const ticketUrl = e.target.dataset.url;
            if (ticketUrl) {
                window.open(ticketUrl, "_blank");
            }
            alert("Your ticket has been booked!");
        }
    });


    // document.getElementById("loginBtn").addEventListener("click", () => {
    //     window.location.href = "/Auth/auth.html";
    // });

    document.querySelectorAll(".tour-btn").forEach(btn =>{
        btn.addEventListener("click",()=>{
            window.location.href="/buyticket.html";
        });

    });


    //keyboardd events
    document.addEventListener("keydown", function (event) {
        const key = event.key.toLowerCase();

        if (event.target.tagName === "INPUT" || event.target.targetName === "TEXTAREA")
            return;

        if (key === "b") {
            const firstTourBtn = document.querySelector(".tour-btn:not(.active-buy");
            if (firstTourBtn) {
                firstTourBtn.click();
            }
        }


        else if (key === "a") {
            const tourDates = document.querySelectorAll(".tour-date");
            let datesList = [];
            tourDates.forEach(td => datesList.push(td.innerText));
            alert("Upcoming Tour Dates:" + datesList.join(","));
        }


        else if (key === "l") {
            const albumBtn = document.querySelector(".btn-latest-album");
            if (albumBtn) {
                albumBtn.click();
            }
        }


        else if (key === "r") {
            const bookedButtons = document.querySelectorAll(".tour-btn.active-buy");
            bookedButtons.forEach(btn => {
                btn.classList.remove("active-buy");
                btn.disabled = false;
                btn.innerText = "BUY TICKETS";
            });
            alert("All tickets have been reset!");
        }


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

});
