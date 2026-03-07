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
let resultDisplay = document.createElement('div');

function playRound(humanChoice, computerChoice){
    
    if (humanChoice === computerChoice) {
        resultDisplay.textContent = "It's a tie";
    }

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore += 1;
        resultDisplay.textContent = `Player wins this round! Your score is ${humanScore} and computer score = ${computerScore}`;
    } else {
        computerScore += 1;
        resultDisplay.textContent = `Computer wins this round! Your score is ${humanScore} and computer score = ${computerScore}`;
    }
    if(humanScore == 5 || computerScore == 5){
        if(humanScore > computerScore){
            resultDisplay.textContent = 'You Won!! 🙌🎉';
        }else if(humanScore < computerScore){
            resultDisplay.textContent = 'You lost, Computer Won!!';
        }else{
            resultDisplay.textContent = "It's a tie";
        }
        humanScore = 0;
        computerScore = 0;
    }
}

let container = document.createElement('div');
let button1 = document.createElement('button');
let button2 = document.createElement('button');
let button3 = document.createElement('button');

button1.textContent = 'rock';
button2.textContent = 'paper';
button3.textContent = 'scissors';
button1.setAttribute('style', 'width: 100px; height: 40px; background-color: black; color: white;');
button1.addEventListener('click', (e) => {
    playRound('rock', getComputerChoice());
    
});
button2.addEventListener('click', (e) => {
    playRound('paper', getComputerChoice());
    
});
button3.addEventListener('click', (e) => {
    playRound('scissors', getComputerChoice());
    
});
button2.setAttribute('style', 'width: 100px; height: 40px; background-color: black; color: white;');
button2.addEventListener('click', (e) => 'paper');
button3.setAttribute('style', 'width: 100px; height: 40px; background-color: black; color: white;');
button3.addEventListener('click', (e) => 'scissors');

document.body.appendChild(container);

container.appendChild(button1);
container.appendChild(button2);
container.appendChild(button3);
container.setAttribute('style', 'display: flex; justify-content: space-evenly;');

document.body.appendChild(resultDisplay);
