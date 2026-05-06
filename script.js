let scores = {
  red: 0,
  blue: 0,
  green: 0,
  yellow: 0
};

let highJumpCallback = null;

// Utility log function
function log(msg) {
  document.getElementById("log").innerHTML += msg + "<br>";
}

// Update scoreboard
function updateBoard() {
  let board = document.getElementById("scoreboard");
  board.innerHTML = "";

  for (let color in scores) {
    board.innerHTML += `<div class="score">${color.toUpperCase()} : ${scores[color]}</div>`;
  }
}

// Start event
function startEvent() {
  OpeningCeremony(Race100M);
}

// Opening Ceremony
function OpeningCeremony(callback) {
  log("Opening Ceremony Started");

  let count = 0;
  let interval = setInterval(() => {
    log("Sports Day is starting...");
    count++;

    if (count === 3) {
      clearInterval(interval);
      log("Opening Ceremony Ended");
      callback(scores, LongJump);
    }
  }, 1000);
}

// Race 100M
function Race100M(score, callback) {
  log(" Race 100M Started");

  setTimeout(() => {
    let times = {
      red: Math.random() * 10 + 10,
      blue: Math.random() * 10 + 10,
      green: Math.random() * 10 + 10,
      yellow: Math.random() * 10 + 10
    };

    log("Race Times: " + JSON.stringify(times));

    let sorted = Object.entries(times).sort((a, b) => a[1] - b[1]);

    score[sorted[0][0]] += 50;
    score[sorted[1][0]] += 25;

    updateBoard();
    log("Race Completed");

    callback(score, HighJump);
  }, 3000);
}

// Long Jump
function LongJump(score, callback) {
  log(" Long Jump Started");

  setTimeout(() => {
    let colors = ["red", "blue", "green", "yellow"];
    let winner = colors[Math.floor(Math.random() * colors.length)];

    log("Winner: " + winner);

    score[winner] += 150;

    updateBoard();
    log("Long Jump Completed");

    callback(score, AwardCeremony);
  }, 2000);
}

// High Jump (UI based)
function HighJump(score, callback) {
  log("High Jump Started");
  log("Select a color below");

  highJumpCallback = () => {
    callback(score);
  };
}

// Button click for High Jump
function selectColor(color) {
  if (!highJumpCallback) return;

  log("Selected: " + color);
  scores[color] += 100;

  updateBoard();
  log("High Jump Completed");

  let cb = highJumpCallback;
  highJumpCallback = null;
  cb();
}

// Award Ceremony
function AwardCeremony(score) {
  log("Award Ceremony");

  let sorted = Object.entries(score).sort((a, b) => b[1] - a[1]);

  log("1st: " + sorted[0][0]);
  log("2nd: " + sorted[1][0]);
  log("3rd: " + sorted[2][0]);
}