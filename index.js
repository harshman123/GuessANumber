let randomNumber = parseInt(Math.random() * 100 + 1);

const submit = document.querySelector('#subt');
const userInput = document.querySelector('#guessfield');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastresult');
const lowOrHi = document.querySelector('.lowOrhi');
// match the class name used in the HTML (lowercase 'p')
const startOver = document.querySelector('.resultparas');

const p = document.createElement('p');

let previousGuesses = [];
let numGuesses = 1;
let playGame = true;

if (playGame) {
    submit.addEventListener('click', function (e) {
        e.preventDefault();
        const guess = parseInt(userInput.value);
        validateGuess(guess);
    });
}

function validateGuess(guess) {
    if(isNaN(guess)) {
        alert('Please enter a valid number');
    } else if(guess < 1) {
        alert('Please enter a number greater than 0');
    } else if(guess > 100) {
        alert('Please enter a number less than 100');
    } else {
        previousGuesses.push(guess);
        if(numGuesses === 11) {
            displayGuesses(guess);
            displayMessage(`Game Over! The number was ${randomNumber}`);
            endGame();
        }else{
            displayGuesses(guess);
            checkGuess(guess);
        }      
    }
}
function checkGuess(guess) {
    if(guess === randomNumber) {
        displayMessage(`Congratulations! You guessed the right number !`);
        endGame();
    } else if(guess < randomNumber) {
        displayMessage(`Your guess is too low!`);
    }  else  
    {
        displayMessage(`Your guess is too high!`);
    }
}    
function displayGuesses(guess) {
    userInput.value = '';
    guessSlot.innerHTML += `${guess}, `;
    numGuesses++;
    remaining.innerHTML = `${11 - numGuesses} Guesses Remaining`;
}
function displayMessage(message) {
    lowOrHi.innerHTML = `<h2>${message}</h2>`;
}
function endGame() {
    userInput.value = '';
    userInput.setAttribute('disabled', '');
    p.classList.add('button');
    p.innerHTML = `<h2 id="newGame">Start New Game</h2>`;
    // defensive: ensure container exists before appending
    if (startOver) {
        startOver.appendChild(p);
    } else {
        console.warn('Could not find .resultparas container; appending new game button to body');
        document.body.appendChild(p);
    }
    playGame = false;
    newGame();
}
function newGame() {
    const newGameButton = document.querySelector('#newGame');
    newGameButton.addEventListener('click', function(e) {
        randomNumber = parseInt(Math.random() * 100 + 1);
        previousGuesses = [];
        numGuesses = 1;
        guessSlot.innerHTML = '';
        remaining.innerHTML = `${11 - numGuesses} Guesses Remaining`;
        lowOrHi.innerHTML = '';
        startOver.removeChild(p);
        userInput.removeAttribute('disabled');
        playGame = true;
    });
}
