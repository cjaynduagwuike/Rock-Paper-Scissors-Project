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
const div = document.createElement("div");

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
      div.innerText("Error?");
    }
  });
});

// Initialize humanScore and computerScore variables allowing them to be modified and accessed by all functions.
let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  // This if block is run if the users choice beats the computer's
  if (humanChoice === Rock && computerChoice === Scissors) {
    humanScore = humanScore + 1;
    div.innerText("You win! You chose Rock while the computer chose Scissors.");
    body.appendChild(div);
  } else if (humanChoice === Paper && computerChoice === Rock) {
    humanScore = humanScore + 1;
    // STOPPED HERE LAST ERROR WAS "div.innerText is not a function"
    div.innerText("You win! You chose Paper while the computer chose Rock.");
    body.appendChild(div);
  } else if (humanChoice === Scissors && computerChoice === Paper) {
    humanScore = humanScore + 1;
    div.innerText(
      "You win! You chose Scissors while the computer chose Paper.",
    );
    body.appendChild(div);
  } else {
  }

  // This if block is run if the computer's choice beats the user's
  if (computerChoice === Rock && humanChoice === Scissors) {
    computerScore = computerScore + 1;
    console.log("You lost! The computer chose Rock while you chose Scissors.");
  } else if (computerChoice === Paper && humanChoice === Rock) {
    computerScore = computerScore + 1;
    console.log("You lost! The computer chose Paper while you chose Rock.");
  } else if (computerChoice === Scissors && humanChoice === Paper) {
    computerScore = computerScore + 1;
    console.log("You lost! The computer chose Scissors while you chose Paper.");
  } else {
  }

  // This block is run if the user's choice is the same as the computer's
  if (computerChoice === Rock && humanChoice === Rock) {
    console.log("It's a tie! You and the computer both chose Rock!");
  } else if (computerChoice === Paper && humanChoice === Paper) {
    console.log("It's a tie! You and the computer both chose Paper!");
  } else if (computerChoice === Scissors && humanChoice === Scissors) {
    console.log("It's a tie! You and the computer both chose Scissors!");
  } else {
  }
}

// Logs the Computer and User choices to the console in the current round
console.log(`In this round Computer chose: ${computerSelection}`);
console.log(`In this round You chose: ${humanSelection}`);

// Calls playRound() function and starts a round
const startplayRound = playRound(humanSelection, computerSelection);

// Logs the value of humanScore and computerScore to the console
console.log(`Your current Score: ${humanScore}`);
console.log(`Current Computer Score: ${computerScore}`);

// The if block here decides the winner of the game
if (humanScore > computerScore) {
  console.log(
    `The final scores are: Your Score: ${humanScore} | Computer's Score: ${computerScore}`,
  );
  console.log(`Congratulations!!! You won!!`);
} else if (computerScore > humanScore) {
  console.log(
    `The final scores are: Your Score: ${humanScore} | Computer's Score: ${computerScore}`,
  );
  console.log(`Unfortunately you've lost!`);
} else if (humanScore === computerScore) {
  console.log("It's a tie!!");
} else if (humanSelection === "Hmm Something went wrong") {
  console.log("Oh? appears you....cancelled?");
}
