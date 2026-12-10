const cells = document.querySelector('.cell');
const startButton = document.getElementById('startGame');
const restartButton = document.getElementById('restartGame');
const gameMessage = document.getElementById('gameMessage');
const scoreDisplay = document.getElementById('scoreDisplay');

const characterX = 'X';
const characterO = 'O';

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

const tboard = ['', '', '', '', '', '', '', '', ''];
const currentPlayer = characterX;
const gameActive = false;

let scores = {
  HighestScore: 0,
  Score: 0,
  Ties: 0

};

//to start the game
function startGame(){
  gameActive = true;
  gameMessage.innerHTML = "X's turn!";
}

//reset the game
function resetBoard(){
  tboard = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = characterX;
  gameActive = false;

  cells.forEach(cell => {
    cell.innerHTML = '';
    cell.remove('X', 'O');
  });
  gameMessage.innerHTML = "Click Start to play!";
}


//to switch player
function switchPlayer(){
  if (currentPlayer === characterX) {
       currentPlayer = characterO;
  } else {
    currentPlayer = characterX;
  }
}

//to check ties
function checkTie() {
}

//when a cell is clicked
function clickedCell(){
 
}