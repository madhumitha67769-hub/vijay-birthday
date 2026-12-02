
function blowCandles() {
  document.getElementById("wish-message").textContent =
    "Your wish deserves to come true, Nanna! ❤️✨";
}

function showSurprise() {
  document.getElementById("secret-message").style.display = "block";
}

const song = new Audio("assets/birthday-song.mp3");
song.loop = true;

function toggleMusic() {
  const button = document.getElementById("music-button");

  if (song.paused) {
    song.play().then(() => {
      button.textContent = "⏸ Pause Music";
    }).catch(() => {
      alert("Song will be added soon! ❤️");
    });
  } else {
    song.pause();
    button.textContent = "🎵 Play Music";
  }
}
