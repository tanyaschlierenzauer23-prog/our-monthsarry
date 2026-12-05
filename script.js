/*
  PERSONALIZE THIS FILE:
  1. Change girlfriendName and relationshipStart below.
  2. Edit the surprise message if you want.
  3. Add your own music file to assets/ and set musicFile.
*/
const girlfriendName = "Lovey";
const relationshipStart = "2025-06-06T00:00:00"; // YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss
const musicFile = "assets\our-song.mp3"; // Add an MP3 file with this exact name

const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

music.src = "./assets/our-song.mp3";
music.load();

musicToggle.addEventListener("click", async function () {
    try {
        if (music.paused) {
            await music.play();
            musicLabel.textContent = "pause song";
        } else {
            music.pause();
            musicLabel.textContent = "our song";
        }
    } catch (error) {
        console.error("Music problem:", error);
        alert("Unable to play music. Please check your MP3 file.");
    }
});

music.addEventListener("error", function () {
    console.error("Music file failed to load:", music.error);
});

document.title = `For ${girlfriendName} ♡`;
document.querySelector(".hero h1").innerHTML = `Happy Monthsarry<br><em>18th.</em>`;
document.querySelector(".hero-sub").textContent =
  `I made this for you (technically "just edited it"), ${girlfriendName}, filled with pieces of us and all the things I want to say.`;

function updateCounter() {
  const start = new Date(relationshipStart);
  const now = new Date();
  if (Number.isNaN(start.getTime())) return;
  if (start > now) {
    document.querySelector(".counter-intro").textContent = "Your special date is still in the future. The countdown will begin when it arrives. ♡";
    return;
  }

  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  const monthAnchor = new Date(start);
  monthAnchor.setMonth(monthAnchor.getMonth() + months);
  if (monthAnchor > now) months--;
  const lastMonth = new Date(start);
  lastMonth.setMonth(lastMonth.getMonth() + months);
  const elapsed = now - lastMonth;
  const days = Math.floor(elapsed / 86400000);
  const hours = Math.floor((elapsed % 86400000) / 3600000);
  const minutes = Math.floor((elapsed % 3600000) / 60000);
  const seconds = Math.floor((elapsed % 60000) / 1000);

  document.getElementById("months").textContent = months;
  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
  document.getElementById("startDateLabel").textContent =
    start.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
}
updateCounter();
setInterval(updateCounter, 1000);

document.getElementById("surpriseButton").addEventListener("click", () => {
  const message = document.getElementById("surpriseMessage");
  message.classList.toggle("show");
  document.getElementById("surpriseButton").querySelector("span:last-child").textContent =
    message.classList.contains("show") ? "close surprise" : "tap to open";
});
