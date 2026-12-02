
function blowCandles() {
    document.getElementById("wish-message").textContent =
        "Your wish deserves to come true, Nanna! ❤️✨";
}

function showSurprise() {
    document.getElementById("secret-message").style.display = "block";
}

function toggleMemory(id) {
    document.getElementById(id).classList.toggle("show");
}

// Birthday song
const song = new Audio("birthday-song.mp3");
song.loop = true;

function toggleMusic() {
    const button = document.getElementById("music-button");

    if (song.paused) {
        song.play().then(() => {
            button.textContent = "⏸ Pause Music";
        }).catch(() => {
            alert("Please check that birthday-song.mp3 is uploaded correctly ❤️");
        });
    } else {
        song.pause();
        button.textContent = "🎵 Play Our Song";
    }
}

// Welcome screen
document.getElementById("enter-button").addEventListener("click", function () {
    document.getElementById("welcome-screen").style.display = "none";
});
