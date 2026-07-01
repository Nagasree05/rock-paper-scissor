
let choices=document.querySelectorAll("button");
let msg=document.querySelector("#msg");
let compWins=document.querySelector("#compScore");
let userWins=document.querySelector("#userScore");
//let compScore=0;

const gencompChoice=()=>{
    const options=["rock","paper","scissor"];
    const randInx=Math.floor(Math.random()*3);
    return options[randInx];
}
const gameDraw=()=>{
    msg.innerText="DRAW";
    msg.style.backgroundColor='green';
}
let countUser=0;
let countComp=0;
const compScore=()=>{
    
        countComp++;
        compWins.innerText=countComp;
    
}   
const userScore=()=>{
        
        countUser++;
        userWins.innerText=countUser;
    
}

const showWinner=(userWin, userChoice, compChoice)=>{
    if(userWin){
        msg.innerText= `You Won !!! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor='green';
        userScore();
    }else{
        msg.innerText=`You Lose.  ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor='red';
       compScore();
    }
    
}
const playGame=(userChoice)=>{
   const compChoice=gencompChoice();
   if(userChoice===compChoice){
    gameDraw();
   }
   else{
    let userWin=true;
    if(userChoice==="rock"){
        userWin=compChoice==="paper"?false:true;
    }
    else if(userChoice==="paper"){
        userWin=compChoice==="scissor"?false:true;
    }else{
        userWin=compChoice==="rock"?false:true;
    }
    showWinner(userWin,userChoice,compChoice);
   
}
}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
     const userChoice=choice.getAttribute("id");
     playGame(userChoice);
    })
})


