// =====================
// DOOR SYSTEM
// =====================

const door = document.getElementById("door");
const loginSwitchBtn = document.getElementById("showLogin");
const signupSwitchBtn = document.getElementById("showSignup");

const loginPanel = document.querySelector(".login-panel");
const signupPanel = document.querySelector(".signup-panel");

if (signupPanel) {
    signupPanel.style.opacity = "0";
    signupPanel.style.pointerEvents = "none";
}

if (loginSwitchBtn) {
    loginSwitchBtn.addEventListener("click", () => {

        if (door) door.style.left = "68%";

        if (loginPanel) {
            loginPanel.style.opacity = "1";
            loginPanel.style.pointerEvents = "auto";
        }

        if (signupPanel) {
            signupPanel.style.opacity = "0";
            signupPanel.style.pointerEvents = "none";
        }
    });
}

if (signupSwitchBtn) {
    signupSwitchBtn.addEventListener("click", () => {

        if (door) door.style.left = "32%";

        if (signupPanel) {
            signupPanel.style.opacity = "1";
            signupPanel.style.pointerEvents = "auto";
        }

        if (loginPanel) {
            loginPanel.style.opacity = "0";
            loginPanel.style.pointerEvents = "none";
        }
    });
}

// =====================
// TIC TAC TOE
// =====================

const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");
const playerScoreEl = document.getElementById("playerScore");
const aiScoreEl = document.getElementById("aiScore");
const roundEl = document.getElementById("round");
const resetBtn = document.getElementById("resetMatch");

let board = ["","","","","","","","",""];

const player = "X";
const ai = "O";

let playerScore = 0;
let aiScore = 0;
let currentRound = 1;

let gameOver = false;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function checkWinner(symbol){
    return winPatterns.some(([a,b,c]) =>
        board[a] === symbol &&
        board[b] === symbol &&
        board[c] === symbol
    );
}

function checkWinnerForBoard(boardState, symbol){
    return winPatterns.some(([a,b,c]) =>
        boardState[a] === symbol &&
        boardState[b] === symbol &&
        boardState[c] === symbol
    );
}

function isDraw(){
    return board.every(cell => cell !== "");
}

function resetBoard(){

    board = ["","","","","","","","",""];

    cells.forEach(cell=>{
        cell.textContent = "";
    });

    gameOver = false;

    if(statusText){
        statusText.textContent = "Your Turn (X)";
    }
}

function endRound(winner){

    gameOver = true;

    if(winner === "player"){
        playerScore++;
        if(playerScoreEl) playerScoreEl.textContent = playerScore;
        if(statusText) statusText.textContent = "🏆 You Win Round!";
    }

    if(winner === "ai"){
        aiScore++;
        if(aiScoreEl) aiScoreEl.textContent = aiScore;
        if(statusText) statusText.textContent = "🤖 AI Wins Round!";
    }

    if(winner === "draw"){
        if(statusText) statusText.textContent = "🤝 Draw!";
    }

    setTimeout(()=>{

        currentRound++;

        if(currentRound > 5){

            if(playerScore > aiScore){
                alert("🏆 You Won The Match!");
            }
            else if(aiScore > playerScore){
                alert("🤖 AI Won The Match!");
            }
            else{
                alert("🤝 Match Draw!");
            }

            playerScore = 0;
            aiScore = 0;
            currentRound = 1;

            if(playerScoreEl) playerScoreEl.textContent = "0";
            if(aiScoreEl) aiScoreEl.textContent = "0";
        }

        if(roundEl){
            roundEl.textContent = currentRound;
        }

        resetBoard();

    },1500);
}

// =====================
// HARD AI (MINIMAX)
// =====================

function minimax(newBoard, currentPlayer){

    const emptySpots = newBoard
        .map((v,i)=> v === "" ? i : null)
        .filter(v => v !== null);

    if(checkWinnerForBoard(newBoard,"X")){
        return {score:-10};
    }

    if(checkWinnerForBoard(newBoard,"O")){
        return {score:10};
    }

    if(emptySpots.length === 0){
        return {score:0};
    }

    let moves = [];

    for(let i=0;i<emptySpots.length;i++){

        let move = {};

        move.index = emptySpots[i];

        newBoard[emptySpots[i]] = currentPlayer;

        if(currentPlayer === "O"){
            move.score = minimax(newBoard,"X").score;
        }else{
            move.score = minimax(newBoard,"O").score;
        }

        newBoard[emptySpots[i]] = "";

        moves.push(move);
    }

    let bestMove;

    if(currentPlayer === "O"){

        let bestScore = -Infinity;

        for(let i=0;i<moves.length;i++){
            if(moves[i].score > bestScore){
                bestScore = moves[i].score;
                bestMove = i;
            }
        }

    }else{

        let bestScore = Infinity;

        for(let i=0;i<moves.length;i++){
            if(moves[i].score < bestScore){
                bestScore = moves[i].score;
                bestMove = i;
            }
        }
    }

    return moves[bestMove];
}

function aiMove(){

    if(gameOver) return;

    const bestMove = minimax([...board],"O");

    if(!bestMove) return;

    board[bestMove.index] = ai;

    cells[bestMove.index].textContent = ai;

    if(checkWinner(ai)){
        endRound("ai");
        return;
    }

    if(isDraw()){
        endRound("draw");
        return;
    }

    if(statusText){
        statusText.textContent = "Your Turn (X)";
    }
}

// =====================
// PLAYER MOVE
// =====================

cells.forEach((cell,index)=>{

    cell.addEventListener("click",()=>{

        if(board[index] !== "" || gameOver){
            return;
        }

        board[index] = player;

        cell.textContent = player;

        if(checkWinner(player)){
            endRound("player");
            return;
        }

        if(isDraw()){
            endRound("draw");
            return;
        }

        if(statusText){
            statusText.textContent = "AI Thinking...";
        }

        setTimeout(aiMove,500);

    });

});

// =====================
// RESET MATCH
// =====================

if(resetBtn){

    resetBtn.addEventListener("click",()=>{

        playerScore = 0;
        aiScore = 0;
        currentRound = 1;

        if(playerScoreEl) playerScoreEl.textContent = "0";
        if(aiScoreEl) aiScoreEl.textContent = "0";
        if(roundEl) roundEl.textContent = "1";

        resetBoard();
    });

}