computerScore = 0;
humanScore = 0;

function getComputerChoice(){
    let random = Math.ceil(Math.random() * 3);
    if(random == 1){
        return 'rock';
    }else if(random == 2){
        return 'paper';
    }else if(random == 3){
        return "scissors";
    }else{
        return 'Something went wrong!!';
    }
}
function getHumanChoice(){
    let humanChoice = prompt("rock,paper, scissors?");
    if(humanChoice == null){
        return null;
    }
    humanChoice = humanChoice.toLowerCase();
    if(humanChoice == 'rock'){
        return 'rock';
    }else if(humanChoice == 'paper'){
        return 'paper';
    }else if(humanChoice == 'scissors'){
        return 'scissors';
    }else {
        console.log('invalid input');
        while(humanChoice != 'rock' && humanChoice != 'paper' && humanChoice != 'scissors'){
            humanChoice = prompt('try again!');
            if(humanChoice == null){
                return null;
            }
            humanChoice = humanChoice.toLowerCase();
        }
        return humanChoice;
    }
    
    
}
function playRound(humanChoice, computerChoice){

    if (humanChoice === computerChoice) {
        return "It's a tie!";
    }

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore += 1;
        return "Player wins this round!";
    } else {
        computerScore += 1;
        return "Computer wins this round!";
    }
}
function playGame(){
    let num = 0;
    while(num <= 5){
        let humanSelection = getHumanChoice();
        if(humanSelection == null){
            break;
        }
        let computerSelection = getComputerChoice();
        console.log(playRound(humanSelection, computerSelection));
        
        num++;
        
    }
    
    if(computerScore > humanScore){
        return ("Computer Wins!!");
    }else if(humanScore > computerScore){
        return ("Human Wins!!")
    }else{
        return("Game cancelled!!")
    }
}
console.log(playGame())
