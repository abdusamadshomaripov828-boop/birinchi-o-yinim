const canvas = document.getElementById("mazeCanvas");
const ctx = canvas.getContext("2d");

const tileSize = 40; // har bir katak o'lchami
const rows = 10;
const cols = 10;

// 0 - bo'sh, 1 - devor
const maze = [
  [0,1,0,0,0,1,0,0,0,0],
  [0,1,0,1,0,1,0,1,1,0],
  [0,0,0,1,0,0,0,0,1,0],
  [1,1,0,1,1,1,1,0,1,0],
  [0,0,0,0,0,0,1,0,0,0],
  [0,1,1,1,1,0,1,1,1,0],
  [0,1,0,0,0,0,0,0,1,0],
  [0,1,0,1,1,1,1,0,1,0],
  [0,0,0,0,0,0,0,0,1,0],
  [0,1,1,1,1,1,1,0,0,0],
];

let player = { x: 0, y: 0 }; // boshlang'ich nuqta
const exit = { x: 9, y: 9 }; // chiqish nuqtasi

document.addEventListener("keydown", movePlayer);

function drawMaze() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for(let row=0; row<rows; row++){
        for(let col=0; col<cols; col++){
            if(maze[row][col] === 1){
                ctx.fillStyle = "#555"; // devor rangi
                ctx.fillRect(col*tileSize, row*tileSize, tileSize, tileSize);
            } else {
                ctx.fillStyle = "#111"; // bo'sh joy
                ctx.fillRect(col*tileSize, row*tileSize, tileSize, tileSize);
            }
        }
    }

    // chiqish
    ctx.fillStyle = "gold";
    ctx.fillRect(exit.x*tileSize, exit.y*tileSize, tileSize, tileSize);

    // o'yinchi
    ctx.fillStyle = "lime";
    ctx.fillRect(player.x*tileSize, player.y*tileSize, tileSize, tileSize);
}

function movePlayer(e) {
    let newX = player.x;
    let newY = player.y;

    if(e.key === "ArrowUp") newY--;
    else if(e.key === "ArrowDown") newY++;
    else if(e.key === "ArrowLeft") newX--;
    else if(e.key === "ArrowRight") newX++;

    // devorga tegmaslik va chegarani tekshirish
    if(newX >= 0 && newX < cols && newY >=0 && newY < rows && maze[newY][newX] === 0){
        player.x = newX;
        player.y = newY;
    }

    drawMaze();

    // g'oliblik tekshiruvi
    if(player.x === exit.x && player.y === exit.y){
        document.getElementById("message").innerText = "Tabrik! Siz labirintdan chiqdiz!";
        document.removeEventListener("keydown", movePlayer);
    }
}

// dastlabki chizish
drawMaze();
