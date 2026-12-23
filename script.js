const audio = document.getElementById("my-audio");
const playButton = document.getElementById("play-button");
const progressBar = document.getElementById("progress-bar");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

playButton.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
});

audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressBar.value = progress;
        currentTime.textContent = formatTime(audio.currentTime);
    }
});

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

audio.addEventListener("play", () => {
    playButton.textContent = "Ⅱ";
});

audio.addEventListener("pause", () => {
    playButton.textContent = "▶";
});

progressBar.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime = (progressBar.value / 100) * audio.duration;
    }
});

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${minutes}:${String(secs).padStart(2, "0")}`;
}

const squirrel = document.getElementById("squirrel-trigger");
const secretMessage = document.getElementById("secret-message");

squirrel.addEventListener("click", () => {
    secretMessage.hidden = !secretMessage.hidden;
});

const envelopeTrigger = document.getElementById("envelope-trigger");
const envelope = document.querySelector(".envelope");

if (envelopeTrigger && envelope) {
    envelopeTrigger.addEventListener("click", () => {
        if (!envelope.classList.contains("open")) {
            envelope.classList.add("open");
        }
    });
}