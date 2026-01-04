let radno = parseInt(Math.random()*100+1);

const submit = document.querySelector('#subt');
const userIn = document.querySelector('#guessField');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const startOver = document.querySelector('.resultParas');

const p = document.createElement('p');

let prevGuess = [];
let numGuess = 1;

let playGame = true;

if(playGame){
    submit.addEventListener('click', function(e){
        e.preventDefault();
        const guess = parseInt(userIn.value)
        console.log(guess)
        validGuess(guess);
    })
}

function validGuess(guess){
    if(isNaN(guess)){
        alert('Enter a valid number..');
    }
    else if(guess < 1){
        alert('Enter a number greater than 1..');
    }
    else if(guess > 100){
        alert('Enter a number less than 100..');
    }
    else{
        prevGuess.push(guess)
        if(numGuess===11){
            displayGuess(guess)
            displayMessage(`Game Over. Random number was ${radno}`)
            endGame()
        } else{
            displayGuess(guess)
            checkGuess(guess)
        }
    }
}

function checkGuess(guess){
    if(guess === radno){
        displayMessage('You guessed it right !');
        endGame();
    }
    else if(guess < radno){
        displayMessage('Number is too small..');
    }
    else if(guess > radno){
        displayMessage('Number is too large..');
    }
}

function displayGuess(guess){
    userIn.value = ''
    guessSlot.innerHTML += `${guess} `
    numGuess++;
    remaining.innerHTML = `${11 - numGuess}`
}

function displayMessage(message){
    lowOrHi.innerHTML = `<h1>${message}</h1>`
}

function endGame(){
    userIn.value = ''
    userIn.setAttribute('disabled', '')
    p.classList.add('button')
    p.innerHTML = `<h2 id="newGame">Start new Game</h2>`;
    startOver.appendChild(p);
    playGame = false;
    newGame();
}

function newGame(){
    const newGameBtn = document.querySelector('#newGame');
    newGameBtn.addEventListener('click', function(e){
        radno = parseInt(Math.random()*100+1);
        prevGuess = [];
        numGuess = 1;
        guessSlot.innerHTML = ''
        remaining.innerHTML = `${11 - numGuess} `;
        userIn.removeAttribute('disabled');
        startOver.removeChild(p);

        playGame = true;
    })
}