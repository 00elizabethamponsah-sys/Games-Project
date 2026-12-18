const highestScoreDisplay = document.getElementById('highestScore');
const score = document.getElementById('score');
const gameCell = document.querySelectorAll('.scell');
const startGame = document.getElementById('startGame');
const restartGame = document.getElementById('restartGame');
const gameboard = document.querySelector('.sgameboard');

//draw snake
let snake = [
    {x: 4, y: 2},
    {x: 3, y: 2},
    {x: 2, y: 2},
];

function drawSnake(){
 } 
drawSnake();

//create snake food
function createFood(){
  let randomPosition;

  do {
    randomPosition = Math.floor(Math.random() * snakeCells.length);
  } while (snake.includes(randomPosition));
  
  food = randomPosition;
  snakeCells[food].classList.add('food');
}
createFood();

