const emojis = [
  "🐶",
  "🐱",
  "🐰",
  "🦊",
  "🐶",
  "🐱",
  "🐰",
  "🦊",
  "🦁",
  "🐯",
  "🦁",
  "🐯",
];

const board = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restartBtn");

let firstCard = null;
let secondCard = null;

let matchedPairs = 0;
const totalPairs = emojis.length / 2;

const winPopup = document.getElementById("winPopup");
const playAgainBtn = document.getElementById("playAgain");

// 🎮 CREATE GAME
function startGame() {
  board.innerHTML = ""; // clear board
  matchedPairs = 0;

  winPopup.classList.add("hidden");

  let shuffled = [...emojis].sort(() => 0.5 - Math.random());

  firstCard = null;
  secondCard = null;

  shuffled.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = emoji;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">💖</div>
        <div class="card-back">${emoji}</div>
      </div>
    `;

    card.addEventListener("click", () => {
      if (card.classList.contains("flip") || secondCard) return;

      card.classList.add("flip");

      if (!firstCard) {
        firstCard = card;
      } else {
        secondCard = card;

        if (firstCard.dataset.value === secondCard.dataset.value) {
          matchedPairs++;

          firstCard = null;
          secondCard = null;

          // 🎉 check win
          if (matchedPairs === totalPairs) {
            setTimeout(() => {
              winPopup.classList.remove("hidden");
            }, 500);
          }
        } else {
          setTimeout(() => {
            firstCard.classList.remove("flip");
            secondCard.classList.remove("flip");
            firstCard = null;
            secondCard = null;
          }, 800);
        }
      }
    });

    board.appendChild(card);
  });
}

if (restartBtn) {
  restartBtn.addEventListener("click", startGame);
}

if (playAgainBtn) {
  playAgainBtn.addEventListener("click", () => {
    console.log("clicked");
    winPopup.classList.add("hidden");
    startGame();
  });
}

startGame();
