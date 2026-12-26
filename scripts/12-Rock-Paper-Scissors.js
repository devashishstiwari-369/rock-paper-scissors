let score = JSON.parse(localStorage.getItem('score')) || {
  Wins: 0,
  Losses: 0, 
  Ties: 0
}
document.body.addEventListener('keydown', (event) => {
  if(event.key === 'r') {
    playGame('Rock');
  } else if(event.key === 'p') {
    playGame('Paper');
  } else if(event.key === 's') {
    playGame('Scissors');
  } 
}) 
updateScoreElement();
function computer() {
  let computerMove = '';
  const randomNumber = Math.random();
  if(randomNumber >= 0 && randomNumber < 1/3) {
    computerMove = 'Rock';
  } else if(randomNumber >= 1/3 && randomNumber < 2/3) {
    computerMove = 'Paper';
  } else if(randomNumber >= 2/3 && randomNumber < 1) {
    computerMove = 'Scissors';
  }
  return computerMove;
}
document.querySelector('.rock-button')
  .addEventListener('click', () => {
    playGame('Rock');
});
document.querySelector('.paper-button')
  .addEventListener('click', () => {
    playGame('Paper');
});
document.querySelector('.scissors-button')
  .addEventListener('click', () => {
    playGame('Scissors');
});
function playGame(playerMove) {
  let result = '';
  const computerMove = computer();
  if(playerMove === 'Rock') {
    if(computerMove === 'Rock') {
      result = 'Tie.';
    } else if(computerMove === 'Paper') {
      result = 'You Loss.';
    } else if(computerMove === 'Scissors') {
      result = 'You Win.';
    }
  } else if(playerMove === 'Paper') {
    if(computerMove === 'Rock') {
      result = 'You Win.';
    } else if(computerMove === 'Paper') {
      result = 'Tie.';
    } else if(computerMove === 'Scissors') {
      result = 'You Loss.';
    }
  } else if(playerMove === 'Scissors') {
    if(computerMove === 'Rock') {
      result = 'You Loss.';
    } else if(computerMove === 'Paper') {
      result = 'You Win.';
    } else if(computerMove === 'Scissors') {
      result = 'Tie.';
    }
  }
  if(result === 'You Win.') {
    score.Wins += 1;
  } else if(result === 'You Loss.') {
    score.Losses += 1;
  } else if(result === 'Tie.') {
    score.Ties += 1;
  }
  localStorage.setItem('score',JSON.stringify(score));
  updateScoreElement();
  document.querySelector('.js-result-display').innerHTML = `${result}`;
  document.querySelector('.js-moves-display').innerHTML = `You <img src="images/${playerMove}-emoji.png" class="move-icon">  <img src="images/${computerMove}-emoji.png" class="move-icon"> Computer`;
}
function updateScoreElement() {
  document.querySelector('.js-score-display').innerHTML = `Wins: ${score.Wins}, Losses: ${score.Losses}, Ties: ${score.Ties}`;
}
let isAutoPlaying = false;
let intervalId;
function autoPlayButton() {

  if(document.querySelector('.js-auto-play-button').innerHTML === 'Auto Play' && isAutoPlaying === false) {
    document.querySelector('.js-auto-play-button').innerHTML = 'Stop Play';
  intervalId = setInterval(() => {
  const move = computer();
  playGame(move);
  },1000);
  isAutoPlaying = true;
  } else{
    document.querySelector('.js-auto-play-button').innerHTML = 'Auto Play';
    clearInterval(intervalId);
    isAutoPlaying = false;
}
}