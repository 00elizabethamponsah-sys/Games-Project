const snakeCells = document.querySelectorAll(".scell");
const startButton = document.getElementById("SstartGame");
const restartButton = document.getElementById("SrestartGame");
const highestScoreDisplay = document.getElementById("highestScore");
const currentScoreDisplay = document.getElementById("currentScore");

let snake = [52, 53, 54];

//draw snake
function drawSnake(){
  snakeCells.forEach(cell => {
    cell.classList.remove("snake", "snake-head");
  });
  snake.forEach(position => {
    snakeCells[position].classList.add("snake");
  });
  snakeCells[snake[0]].classList.add("snake-head");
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

