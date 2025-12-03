let currentWord = null;
let wordLetters = [];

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

function init() {
  let topicIndex = rand(0, topics.length - 1);
  let wordsSet = words[topics[topicIndex]];
  let wordIndex = rand(0, wordsSet.length - 1);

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
      checkLetter(alphabet[i])

    }) 
    gameElements.letters.append(button);
  }
}

function checkLetter(letter) {
  let pos = 0;
  let indexes = [];
  while(true) {
    let foundPos = currentWord.indexOf(letter, pos);
    if (foundPos == -1) break;
    
    indexes.push(foundPos);
    pos = foundPos + 1;
  }

  if (indexes) {
    
  } else {
    showHangmanPart();
  }
}

function showHangmanPart() {
  
}

function rand(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min);
}

init();