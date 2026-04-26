let boxs=document.querySelectorAll(".box");
let reset=document.getElementById("rest");
let mess=document.querySelector(".mess");
let newmes=document.getElementById("mes");

let playerOInput=document.getElementById("playerO");
let playerXInput=document.getElementById("playerX");

let scoreOText=document.getElementById("scoreO");
let scoreXText=document.getElementById("scoreX");

let intro=document.getElementById("intro");
let main=document.getElementById("main");

let turnO=true;
let gameOver=false;

let scoreO=0;
let scoreX=0;

setTimeout(()=>{
intro.style.display="none";
main.classList.remove("hide");
},2000);

const win=[
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

boxs.forEach((box)=>{
box.addEventListener("click",()=>{
if(box.textContent!==""||gameOver)return;

if(turnO){
box.textContent="O";
turnO=false;
}else{
box.textContent="X";
turnO=true;
}

box.disabled=true;
checkWinner();
});
});

let showwinner=(winner)=>{
let playerOName=playerOInput.value||"Player O";
let playerXName=playerXInput.value||"Player X";

let winnerName=winner==="O"?playerOName:playerXName;

mess.classList.remove("hide");
newmes.innerText=`${winnerName} wins! 🎉`;

if(winner==="O"){
scoreO++;
scoreOText.innerText=`${playerOName}: ${scoreO}`;
}else{
scoreX++;
scoreXText.innerText=`${playerXName}: ${scoreX}`;
}

gameOver=true;

setTimeout(()=>{
resetGame();
},2000);
};

const checkWinner=()=>{
for(let pattern of win){
let pos1=boxs[pattern[0]].textContent;
let pos2=boxs[pattern[1]].textContent;
let pos3=boxs[pattern[2]].textContent;

if(pos1!==""&&pos2!==""&&pos3!==""){
if(pos1===pos2&&pos2===pos3){
showwinner(pos1);
return;
}
}
}

let allFilled=true;
boxs.forEach((box)=>{
if(box.textContent===""){
allFilled=false;
}
});

if(allFilled&&!gameOver){
mess.classList.remove("hide");
newmes.innerText="It's a Draw!";
gameOver=true;

setTimeout(()=>{
resetGame();
},2000);
}
};

const resetGame=()=>{
turnO=true;
gameOver=false;
mess.classList.add("hide");

boxs.forEach((box)=>{
box.textContent="";
box.disabled=false;
});
};

reset.addEventListener("click",resetGame);