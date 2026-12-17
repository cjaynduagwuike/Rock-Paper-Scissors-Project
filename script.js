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

// Get human choice from addEventListener
const buttons = document.querySelectorAll("button");
let btnId;
buttons.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    btnId = event.target.id;
    if (btnId === "rock") {
      playRound(Rock, getComputerChoice());
    } else if (btnId === "paper") {
      playRound(Paper, getComputerChoice());
    } else if (btnId === "scissors") {
      playRound(Scissors, getComputerChoice());
    }
  });
});

// Initialize humanScore, computerScore and roundsPlayed variables allowing them to be modified and accessed by all functions.
let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 1;

function playRound(humanChoice, computerChoice) {
  // This if block is run if the users choice beats the computer's
  let headingdiv;
  headingdiv = document.createElement("div");
  headingdiv.innerText = `\n ------- Round ${roundsPlayed} Results ------`;
  body.appendChild(headingdiv);

  // Counts the current round
  roundsPlayed += 1;

  if (humanChoice === Rock && computerChoice === Scissors) {
    humanScore = humanScore + 1;
    let div = document.createElement("div");
    div.innerText =
      "You win! You chose Rock while the computer chose Scissors.";
    body.appendChild(div);
  } else if (humanChoice === Paper && computerChoice === Rock) {
    humanScore = humanScore + 1;
    let div = document.createElement("div");
    div.innerText = "You win! You chose Paper while the computer chose Rock.";
    body.appendChild(div);
  } else if (humanChoice === Scissors && computerChoice === Paper) {
    humanScore = humanScore + 1;
    let div = document.createElement("div");
    div.innerText =
      "You win! You chose Scissors while the computer chose Paper.";
    body.appendChild(div);
  } else {
  }

  // This if block is run if the computer's choice beats the user's
  if (computerChoice === Rock && humanChoice === Scissors) {
    computerScore = computerScore + 1;
    let div = document.createElement("div");
    div.innerText =
      "You lost! The computer chose Rock while you chose Scissors.";
    body.appendChild(div);
  } else if (computerChoice === Paper && humanChoice === Rock) {
    let div = document.createElement("div");
    computerScore = computerScore + 1;
    div.innerText = "You lost! The computer chose Paper while you chose Rock.";
    body.appendChild(div);
  } else if (computerChoice === Scissors && humanChoice === Paper) {
    computerScore = computerScore + 1;
    let div = document.createElement("div");
    div.innerText =
      "You lost! The computer chose Scissors while you chose Paper.";
    body.appendChild(div);
  } else {
  }

  // This block is run if the user's choice is the same as the computer's
  if (computerChoice === Rock && humanChoice === Rock) {
    let div = document.createElement("div");
    div.innerText = "It's a tie! You and the computer both chose Rock!";
    body.appendChild(div);
  } else if (computerChoice === Paper && humanChoice === Paper) {
    let div = document.createElement("div");
    div.innerText = "It's a tie! You and the computer both chose Paper!";
    body.appendChild(div);
  } else if (computerChoice === Scissors && humanChoice === Scissors) {
    let div = document.createElement("div");
    div.innerText = "It's a tie! You and the computer both chose Scissors!";
    body.appendChild(div);
  } else {
  }

  // Logs the value of humanScore and computerScore to the DOM
  let div = document.createElement("div");
  div.innerText = `Your current Score: ${humanScore}`;
  body.appendChild(div);
  div = document.createElement("div");
  div.innerText = `Current Computer Score: ${computerScore}`;
  body.appendChild(div);

  // Disables all buttons
  const disableAllBtns = () => {
    buttons.forEach((btn) => {
      btn.disabled = true;
    });
  };

  // The if block here decides the winner of the game
  if (humanScore > computerScore && roundsPlayed === 6) {
    let div = document.createElement("div");
    div.innerText = `\n The final scores are: Your Score: ${humanScore} | Computer's Score: ${computerScore}`;
    div.innerText += `\n Congratulations!!! You won!! Reload the page to play again!!`;
    disableAllBtns();
    body.appendChild(div);
  } else if (computerScore > humanScore && roundsPlayed === 6) {
    let div = document.createElement("div");
    div.innerText = `\n The final scores are: Your Score: ${humanScore} | Computer's Score: ${computerScore}`;
    div.innerText += ` \n Unfortunately you've lost! Reload the page to try again`;
    disableAllBtns();
    body.appendChild(div);
  } else if (humanScore === computerScore && roundsPlayed === 6) {
    let div = document.createElement("div");
    div.innerText = "\n It's a tie!! Reload the page to try again";
    disableAllBtns();
    body.appendChild(div);
  }
}
