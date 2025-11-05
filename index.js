let playerOneActive = true
let playerTwoActive = false

let playerOneScore = 0
let playerTwoScore = 0

let playerOneCard = document.getElementById("player-1-card")
let playerTwoCard = document.getElementById("player-2-card")

let playerOneScoreDisplay = document.getElementById("player-1-score")
let playerTwoScoreDisplay = document.getElementById("player-2-score")

let playerOneActiveBadge = document.getElementById("player-1-active")
let playerTwoActiveBadge = document.getElementById("player-2-active")

let playerOneTurns = document.getElementById("player-1-turns")
let playerTwoTurns = document.getElementById("player-2-turns")

let playerOneTurnCount = 0
let playerTwoTurnCount = 0

let playerOneButtons = document.getElementById("player-one-buttons")
let playerTwoButtons = document.getElementById("player-two-buttons")

let dieOne = null
let dieTwo = null

let dieOneDigit = document.getElementById("die-one")
let dieTwoDigit = document.getElementById("die-two")

let rollDiceButton = document.getElementById("roll-dice-button")
let newGameButton = document.getElementById("new-game-button")

let turnIndicator = document.getElementById("turn-indicator")
let turnText = document.getElementById("turn-text")
let turnIcon = document.getElementById("turn-icon")


let diceResult = 0

let rollHistory = []

function newGame() {
    rollDiceButton.style.visibility = "visible"
    playerTwoActiveBadge.style.display = "none"
    playerOneCard.style.boxShadow = "0 4px 8px 4px hsla(221, 97%, 54%, .2), 0 -4px 8px 4px hsla(221, 97%, 54%, .2)"
    turnText.textContent = "Player 1 starts!"
    newGameButton.style.visibility = "hidden"
    playerOneScore = 0
    playerTwoScore = 0
    playerOneScoreDisplay.textContent = playerOneScore
    playerTwoScoreDisplay.textContent = playerTwoScore
    playerOneTurnCount = 0
    playerTwoTurnCount = 0
    playerOneTurns.textContent = playerOneTurnCount
    playerTwoTurns.textContent = playerTwoTurnCount
    playerOneCard.style.boxShadow = "0 4px 8px 4px hsla(221, 97%, 54%, .2), 0 -4px 8px 4px hsla(221, 97%, 54%, .2)"
    playerTwoCard.style.boxShadow = "none"
    playerOneButtons.style.visibility = "hidden"
    playerTwoButtons.style.visibility = "hidden"
    playerOneActive = true
    turnIndicator.classList.remove("win")
    turnText.classList.remove("win")
    turnIcon.classList.remove("win")
}

newGame()

function strike() {
    rollDiceButton.style.visibility = "visible"
    if (playerOneActive === true) {
        if (playerTwoScore < 10) {
            playerTwoScore = 0
            playerTwoScoreDisplay.textContent = playerTwoScore
        } else { 
            playerTwoScore += -10 
            playerTwoScoreDisplay.textContent = playerTwoScore
        }
        playerOneButtons.style.visibility = "hidden"
        playerOneTurnCount += 1
        playerOneTurns.textContent = playerOneTurnCount
        playerOneActive = false
        playerTwoActive = true
        playerOneActiveBadge.style.display = "none"
        playerTwoActiveBadge.style.display = "flex"
        playerTwoCard.style.boxShadow = "0 4px 8px 4px hsla(221, 97%, 54%, .2), 0 -4px 8px 4px hsla(221, 97%, 54%, .2)"
        playerOneCard.style.boxShadow = "none"
        turnText.textContent = "It is Player 2's turn!"
        addToHistory("Player 1 strikes player 2 for", "-1" + diceResult + " points", dieOne, dieTwo)
        displayHistory()
    } else {
        if (playerOneScore < 10) {
            playerOneScore = 0
            playerOneScoreDisplay.textContent = playerOneScore
        } else { 
            playerOneScore += -10 
            playerOneScoreDisplay.textContent = playerOneScore
        }
        playerTwoButtons.style.visibility = "hidden"
        playerTwoTurnCount += 1
        playerTwoTurns.textContent = playerTwoTurnCount
        playerTwoActive = false
        playerOneActive = true
        playerTwoActiveBadge.style.display = "none"
        playerOneActiveBadge.style.display = "flex"
        playerOneCard.style.boxShadow = "0 4px 8px 4px hsla(221, 97%, 54%, .2), 0 -4px 8px 4px hsla(221, 97%, 54%, .2)"
        playerTwoCard.style.boxShadow = "none"
        turnText.textContent = "It is Player 1's turn!"
        addToHistory("Player 2 strikes player 1 for", "-1" + diceResult + " points", dieOne, dieTwo)
        displayHistory()
    }
}

function rollDice() {
    rollDiceButton.style.visibility = "visible"
    playerOneButtons.style.visibility = "hidden"
    playerTwoButtons.style.visibility = "hidden"
    dieOne = Math.floor(Math.random()* 6)+1
    dieTwo = Math.floor(Math.random()* 6)+1
    dieOneDigit.textContent = dieOne
    dieTwoDigit.textContent = dieTwo
    if (playerOneActive === true) {
        calculatePoints(dieOne, dieTwo)
            if (diceResult === 0) {
                playerOneButtons.style.visibility = "visible"
                rollDiceButton.style.visibility = "hidden"
                return
            } else if (diceResult === 15) {
                playerOneScore += diceResult
                playerOneScoreDisplay.textContent = playerOneScore
                playerOneTurnCount += 1
                playerOneTurns.textContent = playerOneTurnCount
                playerOneActive = true
                playerTwoActive = false
                addToHistory("Player 1", "+ " + diceResult + " points", dieOne, dieTwo)
                displayHistory()
            } else {
                playerOneScore += diceResult
                playerOneScoreDisplay.textContent = playerOneScore
                playerOneTurnCount += 1
                playerOneTurns.textContent = playerOneTurnCount
                playerOneActive = false
                playerTwoActive = true
                playerOneActiveBadge.style.display = "none"
                playerTwoActiveBadge.style.display = "flex"
                playerTwoCard.style.boxShadow = "0 4px 8px 4px hsla(221, 97%, 54%, .2), 0 -4px 8px 4px hsla(221, 97%, 54%, .2)"
                playerOneCard.style.boxShadow = "none"
                turnText.textContent = "It is Player 2's turn!"
                addToHistory("Player 1", "+ " + diceResult + " points", dieOne, dieTwo)
                displayHistory()
            }
    } else {
        calculatePoints(dieOne, dieTwo)
            if (diceResult === 0) {
                playerTwoButtons.style.visibility = "visible"
                rollDiceButton.style.visibility = "hidden"
                return
            } else if (diceResult === 15) {
                playerTwoScore += diceResult
                playerTwoScoreDisplay.textContent = playerTwoScore
                playerTwoTurnCount += 1
                playerTwoTurns.textContent = playerTwoTurnCount
                playerOneActive = false
                playerTwoActive = true
                addToHistory("Player 2", "+ " + diceResult + " points", dieOne, dieTwo)
                displayHistory()
            } else {
                playerTwoScore += diceResult
                playerTwoScoreDisplay.textContent = playerTwoScore
                playerTwoTurnCount += 1
                playerTwoTurns.textContent = playerTwoTurnCount
                playerOneActive = true
                playerTwoActive = false
                playerOneActiveBadge.style.display = "flex"
                playerTwoActiveBadge.style.display = "none"
                playerOneCard.style.boxShadow = "0 4px 8px 4px hsla(221, 97%, 54%, .2), 0 -4px 8px 4px hsla(221, 97%, 54%, .2)"
                playerTwoCard.style.boxShadow = "none"
                turnText.textContent = "It is Player 1's turn!"
                addToHistory("Player 2", "+ " + diceResult + " points", dieOne, dieTwo)
                displayHistory()
            }
    }
    checkForWinner()
}

function addToHistory(player, result, die1, die2) {
    let historyItem = {
        player: player,
        result: result,
        die1: die1,
        die2: die2,
    }
    rollHistory.push(historyItem)
}

function checkForWinner() {
    if (playerOneScore >= 50) {
        turnText.textContent = "Player 1 wins!"
        newGameButton.style.visibility = "visible"
        rollDiceButton.style.visibility = "hidden"
        turnIndicator.classList.add("win")
        turnText.classList.add("win")
        turnIcon.classList.add("win")
    } else if (playerTwoScore >= 50) {
        turnText.textContent = "Player 2 wins!"
        newGameButton.style.visibility = "visible"
        rollDiceButton.style.visibility = "hidden"
        turnIndicator.classList.add("win")
        turnText.classList.add("win")
        turnIcon.classList.add("win")
    }
}

function displayHistory() {
    let recentRollsContainer = document.getElementById("recent-rolls-container")
    recentRollsContainer.innerHTML = ""
    recentRollsContainer.classList.remove("empty")
    let historyHTML = ""
    for (let i = 0; i<rollHistory.length; i++) {
        let roll = rollHistory[i]
        let rollItemHTML = `<div class="roll-item"> 
                                <div class="roll-info"> 
                                    <p class="roll-player">${roll.player}</p> 
                                    <p class="roll-result"> ${roll.result}</p>
                                </div>
                                <div class="roll-badge">
                                    <p class="die-results"> Dice: ${roll.die1} & ${roll.die2}</p>
                                </div>
                            </div>`
        historyHTML += rollItemHTML
    }
    recentRollsContainer.innerHTML = historyHTML
}

function calculatePoints(dieOne, dieTwo) {
    if (dieOne === dieTwo && dieOne % 2 === 1) {
        diceResult = 0
    } else if (dieOne === dieTwo) {
        diceResult = (dieOne+dieTwo)*3
    } else if (dieOne + dieTwo === 7) {
        diceResult = 15
    }else {
        diceResult = dieOne+dieTwo
    }
}


