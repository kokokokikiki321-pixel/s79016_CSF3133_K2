// Global variables
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];
let round = 0;
let gameStarted = false;
let playerName = "";

// Start the game after checking the player's name
function startGame() {
    playerName = document.getElementById("playerName").value.trim();

    if (playerName === "") {
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;
    document.getElementById("welcome").innerHTML = "Welcome, " + playerName + "!";
    document.getElementById("startTime").innerHTML = "Started on: " + new Date();
}

// Return a random computer choice
function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];
    let random = Math.floor(Math.random() * 3);
    return choices[random];
}

// Play one round and update the page
function playRound(playerChoice) {
    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();
    let result;

    if (playerChoice === computerChoice) {
        result = "Draw";
        draws++;
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        result = "Win";
        wins++;
    } else {
        result = "Lose";
        losses++;
    }

    // Change the images
    document.getElementById("playerImg").src = playerChoice + ".png";
    document.getElementById("computerImg").src = computerChoice + ".png";

    // Display the result and its colour
    let resultText = document.getElementById("result");
    resultText.innerHTML = playerName + " chose " + playerChoice +
        " and computer chose " + computerChoice + ". You " + result + "!";

    if (result === "Win") {
        resultText.style.color = "green";
    } else if (result === "Lose") {
        resultText.style.color = "red";
    } else {
        resultText.style.color = "grey";
    }

    // Update the scoreboard
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Store the result and add a history row
    results.push(result);
    round++;

    document.getElementById("history").innerHTML +=
        "<tr><td>" + round + "</td><td>" + playerChoice +
        "</td><td>" + computerChoice + "</td><td>" + result + "</td></tr>";
}

// Show the number of rounds and win percentage
function showSummary() {
    let totalRounds = results.length;
    let totalWins = 0;

    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            totalWins++;
        }
    }

    let percentage = 0;
    if (totalRounds > 0) {
        percentage = Math.round((totalWins / totalRounds) * 100);
    }

    document.getElementById("summary").innerHTML =
        "You played " + totalRounds + " rounds and won " + percentage + "%.";
}

// Reset all game information
function resetGame() {
    wins = 0;
    losses = 0;
    draws = 0;
    round = 0;
    results = [];
    gameStarted = false;
    playerName = "";

    document.getElementById("playerName").value = "";
    document.getElementById("welcome").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("summary").innerHTML = "";
    document.getElementById("startTime").innerHTML = "";

    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;

    document.getElementById("history").innerHTML =
        "<tr><th>Round</th><th>You</th><th>Computer</th><th>Result</th></tr>";

    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";
}
