let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  const guess = parseInt(document.getElementById('guessInput').value);
  const message = document.getElementById('message');
  attempts++;

  if (isNaN(guess) || guess < 1 || guess > 100) {
    message.textContent = '⚠️ 1부터 100 사이의 숫자를 입력하세요.';
    return;
  }

  if (guess === secretNumber) {
    message.textContent = `🎉 정답입니다! ${attempts}번 만에 맞췄어요!`;
  } else if (guess < secretNumber) {
    message.textContent = '📉 더 큰 숫자입니다.';
  } else {
    message.textContent = '📈 더 작은 숫자입니다.';
  }
}

function resetGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById('guessInput').value = '';
  document.getElementById('message').textContent = '';
}
