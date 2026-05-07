let squareItems = document.getElementsByClassName("square");
let boardArray = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
let gameFinished = false;
let currentTurn = "x";

for (let item of squareItems) {
  item.addEventListener("click", function () {
    if (gameFinished === true) {
      return;
    }

    let value = this.getAttribute("value");
    let index = value - 1;

    if (boardArray[index] === "x" || boardArray[index] === "o") {
      return;
    }

    let squareContent = document.querySelector(
      `.square[value='${value}'] .square_content`,
    );
    squareContent.innerHTML = currentTurn;

    boardArray[index] = currentTurn;

    if (currentTurn === "x") {
      currentTurn = "o";
    } else {
      currentTurn = "x";
    }
    document.getElementById("instruction").textContent =
      `${currentTurn.toUpperCase()} turn`;

    evaluateBoard();
  });
}

function evaluateBoard() {
  if (
    (boardArray[0] === boardArray[1] && boardArray[1] === boardArray[2]) ||
    (boardArray[3] === boardArray[4] && boardArray[4] === boardArray[5]) ||
    (boardArray[6] === boardArray[7] && boardArray[7] === boardArray[8]) ||
    (boardArray[0] === boardArray[3] && boardArray[3] === boardArray[6]) ||
    (boardArray[1] === boardArray[4] && boardArray[4] === boardArray[7]) ||
    (boardArray[2] === boardArray[5] && boardArray[5] === boardArray[8]) ||
    (boardArray[2] === boardArray[4] && boardArray[4] === boardArray[6]) ||
    (boardArray[0] === boardArray[4] && boardArray[4] === boardArray[8])
  ) {
    var winner = currentTurn == "o" ? "x" : "o";
    alertify.alert(`${winner} Won`);
    gameFinished = true;
    return;
  }
  let isDraw = true;
  for (let item of boardArray) {
    if (item != "x" && item != "o") {
      isDraw = false;
    }
  }
  if (isDraw) {
    window.alert("draw");
  }
}

document.querySelector("button").addEventListener("click", function () {
  reset();
});

function reset() {
  for (let item of squreItems) {
    let squareContent = item.querySelector(".square_content");
    squareContent.innerHTML = "";
  }
  boardArray = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
  gameFinished = false;
  currentTurn = "x";
  document.getElementById("instruction").textContent = `${currentTurn} Turn`;
}
