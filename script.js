const display = document.getElementById("display");
const drumPads = document.querySelectorAll(".drum-pad");

const soundLabels = {
  Q: "Heater 1",
  W: "Heater 2",
  E: "Heater 3",
  A: "Heater 4",
  S: "Clap",
  D: "Open-HH",
  Z: "Kick-n'-Hat",
  X: "Kick",
  C: "Closed-HH",
};

const triggerPad = (key) => {
  const normalizedKey = key.toUpperCase();
  const audio = document.getElementById(normalizedKey);

  if (!audio || !audio.classList.contains("clip")) {
    return;
  }

  const pad = audio.parentElement;

  audio.currentTime = 0;
  audio.play();

  display.innerText = soundLabels[normalizedKey] || pad.id;

  pad.classList.add("active");
  setTimeout(() => {
    pad.classList.remove("active");
  }, 120);
};

drumPads.forEach((pad) => {
  pad.addEventListener("click", () => {
    const key = pad.innerText.trim();
    triggerPad(key);
  });
});

document.addEventListener("keydown", (event) => {
  triggerPad(event.key);
});
