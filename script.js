const Rock = "Rock";
const Paper = "Paper";
const Scissors = "Scissors";

function getComputerChoice(min = 1, max = 3) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  const randomInt = Math.floor(
    Math.random() * (maxFloored - minCeiled + 1) + minCeiled,
  );

  if (randomInt === 1) {
    return Rock;
  } else if (randomInt === 2) {
    return Paper;
  } else {
    return Scissors;
  }
}

// Query the body element and create a new child div
const body = document.querySelector("body");

// Initialize Human and Computer Selections
let humanSelection;
let computerSelection;

// Get human choice from addEventListener
const btn = document.querySelectorAll("button");
let btnId;
btn.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    btnId = event.target.id;
    if (btnId === "rock") {
      playRound(Rock, getComputerChoice());
      humanSelection = Rock;
    } else if (btnId === "paper") {
      playRound(Paper, getComputerChoice());
      humanSelection = Paper;
    } else if (btnId === "scissors") {
      playRound(Scissors, getComputerChoice());
      humanSelection = Scissors;
    } else {
      div.innerText = "Error?";
    }
  });
});

// Initialize humanScore, computerScore and roundsPlayed variables allowing them to be modified and accessed by all functions.
let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 0;

function playRound(humanChoice, computerChoice) {
  // This if block is run if the users choice beats the computer's
  if (humanChoice === Rock && computerChoice === Scissors) {
    humanScore = humanScore + 1;
    let div = document.createElement("div");
    div.innerText =
      "You win! You chose Rock while the computer chose Scissors.";
    body.appendChild(div);
    roundsPlayed += 1;
  } else if (humanChoice === Paper && computerChoice === Rock) {
    humanScore = humanScore + 1;
    let div = document.createElement("div");
    div.innerText = "You win! You chose Paper while the computer chose Rock.";
    body.appendChild(div);
    roundsPlayed += 1;
  } else if (humanChoice === Scissors && computerChoice === Paper) {
    humanScore = humanScore + 1;
    let div = document.createElement("div");
    div.innerText =
      "You win! You chose Scissors while the computer chose Paper.";
    body.appendChild(div);
    roundsPlayed += 1;
  } else {
  }

  // This if block is run if the computer's choice beats the user's
  if (computerChoice === Rock && humanChoice === Scissors) {
    computerScore = computerScore + 1;
    let div = document.createElement("div");
    div.innerText =
      "You lost! The computer chose Rock while you chose Scissors.";
    body.appendChild(div);
    roundsPlayed += 1;
  } else if (computerChoice === Paper && humanChoice === Rock) {
    let div = document.createElement("div");
    computerScore = computerScore + 1;
    div.innerText = "You lost! The computer chose Paper while you chose Rock.";
    body.appendChild(div);
    roundsPlayed += 1;
  } else if (computerChoice === Scissors && humanChoice === Paper) {
    computerScore = computerScore + 1;
    let div = document.createElement("div");
    div.innerText =
      "You lost! The computer chose Scissors while you chose Paper.";
    body.appendChild(div);
    roundsPlayed += 1;
  } else {
  }

  // This block is run if the user's choice is the same as the computer's
  if (computerChoice === Rock && humanChoice === Rock) {
    let div = document.createElement("div");
    div.innerText = "It's a tie! You and the computer both chose Rock!";
    body.appendChild(div);
    roundsPlayed += 1;
  } else if (computerChoice === Paper && humanChoice === Paper) {
    let div = document.createElement("div");
    div.innerText = "It's a tie! You and the computer both chose Paper!";
    body.appendChild(div);
    roundsPlayed += 1;
  } else if (computerChoice === Scissors && humanChoice === Scissors) {
    let div = document.createElement("div");
    div.innerText = "It's a tie! You and the computer both chose Scissors!";
    roundsPlayed += 1;
    body.appendChild(div);
  } else {
  }

  // This code renders the games current count

  let div = document.createElement("div");
  // Logs the Computer and User choices to the DOM in the current round
  div.innerText = `In this round Computer chose: ${computerSelection}`;
  div.innerText = `In this round You chose: ${humanSelection}`;

  // Logs the value of humanScore and computerScore to the DOM
  div.innerText = `Your current Score: ${humanScore}`;
  div.innerText = `Current Computer Score: ${computerScore}`;
}
let div = document.createElement("div");
// The if block here decides the winner of the game
if (humanScore > computerScore && roundsPlayed === 5) {
  div.innerText = `The final scores are: Your Score: ${humanScore} | Computer's Score: ${computerScore}`;
  div.innerText = `Congratulations!!! You won!!`;
} else if (computerScore > humanScore && roundsPlayed === 5) {
  div.innerText = `The final scores are: Your Score: ${humanScore} | Computer's Score: ${computerScore}`;
  div.innerText = `Unfortunately you've lost!`;
} else if (humanScore === computerScore && roundsPlayed === 5) {
  div.innerText = "It's a tie!!";
}
