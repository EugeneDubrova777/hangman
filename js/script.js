let state = JSON.parse(window.localStorage.getItem('state'));

if(!state) {
  state = {
    topicIndex: null,
    wordIndex: null,
    errorScore: 0,
    successScore: 0
  }
}

let currentWord = null;
let wordLetters = [];
let errorScore = 0;
let successScore = 0;


const alphabet = 'abcdefghijklmnopqrstuvwxyz';
const topics = ["Cities", "Animals", "Music"];
const words = {
  "Cities": ["minsk", "paris", "garodnia", "london"],
  "Animals": ["dog", "cat", "elephant", "bear"],
  "Music": ["mdc", "doa", "discharge", "totalitar", "germs"]
}

const gameElements = {
  topic: document.querySelector('#game-topic'),
  word: document.querySelector('.word'),
  letters: document.querySelector('.letters'),
  hangman: [
    document.getElementById('kran'),
    document.getElementById('head'),
    document.getElementById('body'),
    document.getElementById('left-hand'),
    document.getElementById('right-hand'),
    document.getElementById('left-leg'),
    document.getElementById('right-leg')
  ]
}

// function localStor(key, value) [

// ]

function init() {
  let topicIndex = state.topicIndex !== null ? state.topicIndex : rand(0, topics.length - 1);
  let wordsSet = words[topics[topicIndex]];
  let wordIndex = state.wordIndex !== null ? state.wordIndex : rand(0, wordsSet.length - 1);

  currentWord = wordsSet[wordIndex];

  gameElements.topic.innerText = topics[topicIndex];

  for(let i = 0; i < currentWord.length; i++) {
    let span = document.createElement('span');
    span.classList.add('word-letter');
    gameElements.word.append(span);

    let wordLetter = {
      letter: currentWord[i],
      element: span
    }

    wordLetters.push(wordLetter);
  }

  for(let i = 0; i < alphabet.length; i++) {
    let button = document.createElement('button');
    button.classList.add('letter');
    button.innerText = alphabet[i];
    button.addEventListener('click', () => {
      checkLetter(alphabet[i]);
      button.classList.add('red');
      button.disabled = true;
    });
    gameElements.letters.append(button);
  }
}

function* showHangmanPartGenerator() {
  for (let i = 0; i < gameElements.hangman.length; i++) {
    gameElements.hangman[i].style.display = 'block';
    yield;
  }
}

let showHangmanPart = showHangmanPartGenerator();

function checkLetter(letter) {
  let pos = 0;
  let indexes = [];
  while(true) {
    let foundPos = currentWord.indexOf(letter, pos);
    if (foundPos == -1) break;
    
    indexes.push(foundPos);
    pos = foundPos + 1;
  }

  if (indexes.length > 0) {
    for (let index of indexes) {
      wordLetters[index].element.innerText = wordLetters[index].letter;
      successScore++;
    }


    if(successScore == currentWord.length) {
      gameOver2('You Win!');
    }
  } else {
    showHangmanPart.next();
    errorScore++;

    if(errorScore >= gameElements.hangman.length) {
      gameOver('Game Over');
    }
  }


}

function gameOver(message) {
  let gameOver = document.querySelector('.over-message');
  gameOver.innerText = message;
  gameOver.classList.add('active');

  setTimeout(() => {
    location.reload();
  }, 5000);
}

function gameOver2(message) {
  let gameOver = document.querySelector('.over-message');
  gameOver.innerText = message;
  gameOver.classList.add('active2');

  setTimeout(() => {
    location.reload();
  }, 5000);
}

function rand(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min);
}

init();