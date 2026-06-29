let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let newbtn = document.querySelector(".new");
let msgCon = document.querySelector(".msg-con");
let winmsg = document.querySelector(".win");

let turnO = true; //playerX playerO

const winPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("h");
        if (turnO) {
            box.innerText = "0";
            turnO = false;
        }
        else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    });
});

const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled =true;
    }
};

const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled =false;
        box.innerText = "";
    }
};


const showWinner = (winner) => {
    winmsg.innerText = `congratulations, Winner is ${winner}`;
    msgCon.classList.remove("hide");
    disabledBoxes();
};

const checkWinner = () => {
    for (let pattern of winPattern) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {
                console.log("winner", pos1);
                showWinner(pos1);
            }
        }
    }
};

const resetGame = () => {
    turnO =true;
  enableBoxes();
    msgCon.classList.add("hide");   
};

newbtn.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);

