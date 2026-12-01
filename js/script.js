function enterWorld() {

    document.getElementById("countdown")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// Birthday Countdown

const birthday = new Date(
    "December 24, 2026 00:00:00"
).getTime();


function updateCountdown() {

    const now = new Date().getTime();

    const difference = birthday - now;

    if (difference <= 0) {

        document.querySelector(".timer").innerHTML =
            "HAPPY BIRTHDAY KAVYA! ♡";

        return;

    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );


    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent = hours;

    document.getElementById("minutes").textContent = minutes;

    document.getElementById("seconds").textContent = seconds;

}


updateCountdown();

setInterval(updateCountdown, 1000);
// LITTLE MUSIC PLAYER

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicToggle");

if (music && musicButton) {

    musicButton.addEventListener("click", function () {

        if (music.paused) {

            music.play()
                .then(() => {
                    musicButton.textContent = "Ⅱ";
                    musicButton.setAttribute(
                        "aria-label",
                        "Pause background music"
                    );
                })
                .catch(() => {
                    alert("Please check that the music file is in the correct folder.");
                });

        } else {

            music.pause();
            musicButton.textContent = "▶";
            musicButton.setAttribute(
                "aria-label",
                "Play background music"
            );

        }

    });

}