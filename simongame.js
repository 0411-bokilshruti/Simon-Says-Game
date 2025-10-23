let gameSeq = [];
let userSeq = [];

let btns = ["yellow","pink","purple","green"];

let started = false;
let level = 0;

let score = 0;
let highestScore = 0;


let h2= document.querySelector("h2");

document.addEventListener( "keypress" , function() {
    if(started == false){
        console.log("Game started.");
        started = true;

        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout( function() {
        btn.classList.remove("flash");
    } , 250);
};

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout( function() {
        btn.classList.remove("userflash");
    } , 250);
};

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randInx = Math.floor(Math.random()*3);
    let randColor = btns[randInx];
    let randBtn = document.querySelector(`.${randColor}`);
    //random button flash
    // console.log(randInx);
    // console.log(randColor);
    // console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
};

function checkAns(idx) {
    // console.log("Current level: ", level);
    // let idx = level -1;
    
    if(userSeq[idx] == gameSeq[idx]){
        if(userSeq.length == gameSeq.length) {
            setTimeout(levelUp , 1000);
        }
    }
    else {
        // highestScore();
        h2.innerHTML = `Game over! Your score is <b>${level}</b>. <br>Press any key to start.<br> `;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout( function() {
            document.querySelector("body").style.backgroundColor = "white";
        } ,150);
        reset();
    }
  

};

// function highestScore() {
//     if(score > highScore){
//         highScore = score;
//         score++ ;
//     };

// };

// let highestSc = document.querySelector("#high");
// function highestSc(highestSc) {
//     highestSc,innerHTML = `Highest Score is ${userSeq.length - 1}`;
// }

function btnPress(){
    let btn = this;
    // console.log(btn);
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length -1);
};

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click" , btnPress )
};

function reset() {
    started =false;
    gameSeq = [];
    userSeq = [];
    level = 0;
};




