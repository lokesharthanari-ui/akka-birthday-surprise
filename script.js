const PASSWORD = "0812";
let enteredPass = "";
let poppedCount = 0;
let cakeBlown = false;
let discoveredRoses = [];
let giftOpened = false;

const audio = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicToggle");

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateDots() {
  document.getElementById("dots").textContent =
    ("● ".repeat(enteredPass.length) + "○ ".repeat(4 - enteredPass.length)).trim();
}
function pressKey(number) {
  if (enteredPass.length < 4) {
    enteredPass += number;
    updateDots();
  }
}
function clearPass() {
  enteredPass = "";
  updateDots();
  document.getElementById("passwordMessage").textContent = "";
}
function checkPass() {
  const message = document.getElementById("passwordMessage");
  if (enteredPass === PASSWORD) {
    message.textContent = "Unlocked! Welcome, Akka! 💙";
    setTimeout(() => showScreen("welcomeScreen"), 450);
  } else {
    message.textContent = "Oops! Try the birthday date again. 💙";
    enteredPass = "";
    updateDots();
  }
}
function sayYes() {
  document.getElementById("answerMessage").textContent =
    "Yayyyy! You deserve the biggest surprise, Akka! 🥳💙";
  document.getElementById("beginButton").classList.remove("hidden");
}
function sayNo() {
  document.getElementById("answerMessage").textContent =
    "Awww! Just one little surprise? Please say YES! 🥺💕";
}
async function startSurprise() {
  // Audio starts only after this user click, as browsers require user interaction.
  try {
    await audio.play();
    musicButton.textContent = "🔊 Pause Music";
  } catch (error) {
    musicButton.textContent = "🎵 Play Music";
    document.getElementById("answerMessage").textContent =
      "Surprise started! Tap Play Music if the song didn't start. 💙";
  }
  showScreen("balloonScreen");
}
async function toggleMusic() {
  if (audio.paused) {
    try {
      await audio.play();
      musicButton.textContent = "🔊 Pause Music";
    } catch (error) {
      musicButton.textContent = "⚠️ Try Again";
    }
  } else {
    audio.pause();
    musicButton.textContent = "🎵 Play Music";
  }
}
audio.addEventListener("ended", () => {
  musicButton.textContent = "🎵 Play Music";
});
function popBalloon(button) {
  if (button.classList.contains("popped")) return;
  button.classList.add("popped");
  poppedCount++;
  document.getElementById("balloonScore").textContent = `${poppedCount} / 4 popped`;
  document.getElementById("balloonMessage").textContent =
    poppedCount === 4 ? "All popped! Super Akka! 🎉" : "Super Akka! Keep going! 💙";
  if (poppedCount === 4) {
    document.getElementById("balloonComplete").classList.remove("hidden");
    launchConfetti();
  }
}
function blowCandles() {
  if (cakeBlown) return;
  cakeBlown = true;
  document.querySelectorAll(".flame").forEach(flame => flame.classList.add("off"));
  document.getElementById("cakeMessage").textContent =
    "Your wishes are on their way, Akka! ✨";
  document.getElementById("blowButton").classList.add("hidden");
  document.getElementById("cakeComplete").classList.remove("hidden");
  launchConfetti();
}
const roseMessages = [
  "Akka, un smile dhaan romba beautiful! 😊💙",
  "Nee eppovume happy-ah irukkanum! 🥰",
  "Un dreams ellame nijamaaganum! ✨",
  "Namma chinna chinna sandaigal kooda special dhaan! 😂",
  "Lokii & Charmito always love you, Akka! 🫂💙"
];
function revealRose(index) {
  if (discoveredRoses.includes(index)) return;
  discoveredRoses.push(index);
  document.querySelectorAll(".rose")[index].classList.add("discovered");
  document.getElementById("roseMessage").textContent = roseMessages[index];
  document.getElementById("roseScore").textContent = `${discoveredRoses.length} / 5 flowers discovered`;
  if (discoveredRoses.length === 5) {
    document.getElementById("roseComplete").classList.remove("hidden");
    document.getElementById("roseMessage").textContent = "You discovered all our little wishes! 💙";
    launchConfetti();
  }
}
function openLetter() {
  document.getElementById("openLetterButton").classList.add("hidden");
  document.getElementById("letterContent").classList.remove("hidden");
}
function openGift() {
  if (giftOpened) return;
  giftOpened = true;
  document.getElementById("giftBox").classList.add("opened");
  setTimeout(() => {
    document.getElementById("finalMessage").classList.remove("hidden");
    launchConfetti();
  }, 850);
}
function launchConfetti() {
  const emojis = ["🎉", "💙", "✨", "🎊", "💖"];
  for (let i = 0; i < 32; i++) {
    const piece = document.createElement("span");
    piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    piece.style.cssText = `position:fixed;left:${Math.random()*100}vw;top:-30px;font-size:24px;pointer-events:none;z-index:20`;
    document.body.appendChild(piece);
    const animation = piece.animate(
      [{ transform: "translateY(0) rotate(0)", opacity: 1 },
       { transform: `translateY(${window.innerHeight + 80}px) rotate(600deg)`, opacity: 0 }],
      { duration: 2400 + Math.random() * 1500, easing: "ease-in" }
    );
    animation.onfinish = () => piece.remove();
  }
}
function createFloatingDecoration() {
  const area = document.getElementById("floatingDecor");
  if (!area) return;
  const item = document.createElement("span");
  const decorations = ["💙", "✨", "🤍", "⭐"];
  item.className = "float-item";
  item.textContent = decorations[Math.floor(Math.random() * decorations.length)];
  item.style.left = Math.random() * 100 + "vw";
  item.style.fontSize = (14 + Math.random() * 16) + "px";
  const duration = 6 + Math.random() * 5;
  item.style.animationDuration = duration + "s";
  area.appendChild(item);
  setTimeout(() => item.remove(), duration * 1000);
}
setInterval(createFloatingDecoration, 850);

function replayBirthday() {
  // Stop music and reset the entire experience.
  audio.pause();
  audio.currentTime = 0;
  musicButton.textContent = "🎵 Play Music";
  enteredPass = "";
  updateDots();

  poppedCount = 0;
  document.querySelectorAll(".balloon").forEach(balloon => balloon.classList.remove("popped"));
  document.getElementById("balloonScore").textContent = "0 / 4 popped";
  document.getElementById("balloonMessage").textContent = "Come on Akka! You can do it! 💙";
  document.getElementById("balloonComplete").classList.add("hidden");

  cakeBlown = false;
  document.querySelectorAll(".flame").forEach(flame => flame.classList.remove("off"));
  document.getElementById("blowButton").classList.remove("hidden");
  document.getElementById("cakeComplete").classList.add("hidden");
  document.getElementById("cakeMessage").textContent = "Your birthday wish is waiting! ✨";

  discoveredRoses = [];
  document.querySelectorAll(".rose").forEach(rose => rose.classList.remove("discovered"));
  document.getElementById("roseScore").textContent = "0 / 5 flowers discovered";
  document.getElementById("roseMessage").textContent = "Tap a rose to reveal a message! 💙";
  document.getElementById("roseComplete").classList.add("hidden");

  document.getElementById("openLetterButton").classList.remove("hidden");
  document.getElementById("letterContent").classList.add("hidden");

  giftOpened = false;
  document.getElementById("giftBox").classList.remove("opened");
  document.getElementById("finalMessage").classList.add("hidden");

  document.getElementById("answerMessage").textContent = "";
  document.getElementById("beginButton").classList.add("hidden");
  showScreen("lockScreen");
}
