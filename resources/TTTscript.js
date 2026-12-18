 const cells = document.querySelectorAll(".cell");
 const startButton = document.getElementById("startGame");
 const restartButton = document.getElementById("restartGame");
 const gameMessage = document.getElementById("gameMessage");
 const scoreDisplay = document.getElementById("scoreDisplay");

 let board = ["", "", "", "", "", "", "", "", ""];
 let currentPlayer = "X";
 let gameActive = false;
 let scores = {
    X: 0,
    O: 0,
    Ties: 0
 };

 let winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 6],
    [2, 4, 6]
 ];

function startGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    gameMessage.innerHTML = "Player X's turn";

    cells.forEach(cell => 
        {
        cell.innerHTML = "";
        cell.classList.remove("x", "o", "Winner");
    });
}

function checkWinner () {
    for (const line of winningCombinations) {
        const first = line[0];
        const second = line[1];
        const third = line[2];

        if (board[first] !== "" && board[first] === board[second] && borad[second] === board[third]) {
            cells[first].classList.add("winner");
            cells[second].classList.add("winner");
            cells[third].classList.add("winner");

            return true;
        }
    }
 
    return false;
}

function checkTie() {
    for (const position of board) {
        if (position === "") {
            return false;
        }
    }
    return true;
}

function updateScores() {
    scoreDisplay.innerHTML = "X: " + scores.X +
    " | O: " + scores.O +
    " | Ties: " + scores.Ties ;
}

function clickedCell() {

  cells.forEach(cell => {
    cell.innerHTML = '';
    cell.remove('X', 'O');
  });
  gameMessage.innerHTML = "Click Start to play!";
}
clickedCell();

function switchPlayer(){
  if (currentPlayer === characterX) {
       currentPlayer = characterO;
  } else {
    currentPlayer = characterX;
  }
            return true;
        }


function finishGame(scores) {
    gameActive = false;
    updateScores();
    gameMessage.innerHTML = 'Player ' + scores + ' wins';
}
finishGame(scores);

startGame.addEventListener("click", startGame);
restartGame.addEventListener("click", startGame);
