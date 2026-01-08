const board = document.querySelector('.board');
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startGame = document.querySelector(".start-game");
const gameOver = document.querySelector(".game-over");
const restartButton = document.querySelector(".btn-restart");

const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");


const blockHeight = 50;
const blockWidth = 50;


let highScore = localStorage.getItem("highscore") || 0
let score = 0
let time = `00-00`

highScoreElement.innerText = highScore


const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let setIntervalId = null;
let timerIntervalId = null;
food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }

const blocks = {};
let snake = [
    {
        x: 1, y: 3
    }
]


let direction = "right"
for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {

        const block = document.createElement('div');
        block.classList.add("block");
        board.appendChild(block);
        blocks[`${row}-${col}`] = block
    }

}

function render() {
    let head = null
    blocks[`${food.x}-${food.y}`].classList.add("food")

    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    } else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    }
    else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y }
    } else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y }

    }


    // wall collision logic
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(intervalId)

        modal.style.display = "flex"
        startGame.style.display = "none"
        gameOver.style.display = "flex"

    }


    // food consume logic
    if (head.x == food.x && head.y == food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove("food")
        food =
        {
            x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)

        }
        blocks[`${food.x}-${food.y}`].classList.add("food")
        snake.unshift(head)

        score +=10
        scoreElement.innerText = score

        if(score > highScore){
            highScore = score
            localStorage.setItem("highscore", highScore.toString())
        }
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
    })

    snake.unshift(head)
    snake.pop()



    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill")
    })
}


// intervalId = setInterval(() => {
//     render()
// }, 300)


startButton.addEventListener("click", () => {
    modal.style.display = "none"
    intervalId = setInterval(() => { render() }, 500)


  time = `00-00`
    timerIntervalId = setInterval(()=>{
        let [ minutes,seconds ] = time.split("-").map(Number)

        if(seconds == 60 ){
            minutes +=1
            seconds = 0
        }else{
            seconds += 1
        }

        time = `${minutes}-${seconds}`

        timeElement.innerText = time
        console.log(time)
    },1000)
})


restartButton.addEventListener("click",restartGame)

function restartGame() {
    // remove food
            blocks[`${food.x}-${food.y}`].classList.remove("food")

            score = 0
            time = `00-00`

            scoreElement.innerText = score
            timeElement.innerText = time
            highScoreElement.innerText = highScore


    // modal reset
    modal.style.display = "none"

    // snake position change
     snake = [
    {
        x: 1, y: 3
    }
]
direction ="down"
// food position
food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
// start interval
    intervalId = setInterval(() => { render() }, 300)

}




addEventListener("keydown", (event) => {
    if (event.key == "ArrowUp") {
        direction = "up"
    } else if (event.key == "ArrowRight") {
        direction = "right"
    } else if (event.key == "ArrowLeft") {
        direction = "left"
    } else if (event.key == "ArrowDown") {
        direction = "down"
    }
})

