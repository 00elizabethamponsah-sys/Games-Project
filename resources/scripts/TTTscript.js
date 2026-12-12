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

    cells.forEach(cell => {
        cell.innerHTML = "";
        cell.classList.remove("X", "O", "Winner");
    });
}
startGame();

function clickedCell() {

}
clickedCell();

function checkWinner () {
    for (const line of winningCombinations) {
        const first = line[0];
        const second = line[1];
        const third = line[2];

        if (board[first] !== "" && board[first] === board[second] && borad[second] === board[third]) {
            cells[first].classList.add("winner");
            cells[second].classList.add("Winner");
            cells[third].classList.add("Winner");

            return true;
        }
    }
 
    return false;
}
checkWinner();

function checkTie() {
    for (const position of board) {
        if (position === "") {
            return false;
        }
    }
    return true;
}
checkWinner();

function updateScores() {
    scoreDisplay.innerHTML = "X: " + scores.X +
    " | O: " + scores.O +
    " | Ties: " + scores.Ties +;
}
updateScores();