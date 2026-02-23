let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
let uScore = document.querySelector("#user-score");
let cScore =  document.querySelector("#comp-score");

const  genCompChoice = ()  => {
    const  options = ["rock", "paper" , "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}
// const  genCompChoice = ()  => {
    
// }
const  drawGame = ()  => {
    console.log("game was draw");
    msg.innerText = "GAME WAS DRAW ! Play again.";
    msg.style.backgroundColor = "yellow";
    msg.style.color = "grey";
    
}

const  showWinner = (userWin,userChoice,compChoice)  => {
    if(userWin){
        userScore++;
        uScore.innerText = userScore;
        
        msg.innerText = `YOU WIN ! Y0ur ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        msg.style.color = "white";
       
    }else{
        compScore++;
        cScore.innerText = compScore;
        
        msg.innerText = `YOU lOSE !   ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor = "red";
        msg.style.color = "white";
        
    }
}

const playGame = (userChoice) => {
    console.log("user choice = ", userChoice);
    //Generate computer choice  -> modular
    const compChoice = genCompChoice();
     console.log("comp choice = ",compChoice);

     if(userChoice === compChoice){
        //Draw Game
        drawGame();
     }
     else{
        let userWin = true;
        if(userChoice === "rock"){
            // paper, scissor
            userWin = compChoice === "paper" ? false : true;
        }
         if(userChoice === "paper"){
            //  rock, scissor
            userWin = compChoice === "Scissors" ? false : true;
        }
         if(userChoice === "scissors"){
            // paper, rock
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin , userChoice , compChoice);
     }
}

choices.forEach((choice) => {
    //console.log(choice);
    choice.addEventListener("click" , () => {
        const userChoice = choice.getAttribute("id");
        //console.log("choice was clicked", userChoice);
        playGame(userChoice);
    });
}


);