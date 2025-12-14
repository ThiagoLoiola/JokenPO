const result = document.querySelector(".result");
const myScore = document.querySelector(".human-score")
const machineScore = document.querySelector(".machine-score")

let humanscoreNumber = 0
let machinescoreNumber = 0

const playHuman = (humanChoice) => {
  playTheGame(humanChoice, playMachine());
};

const playMachine = () => {
  const choices = [GAME_OPTIONS.STONE, GAME_OPTIONS.PAPER, GAME_OPTIONS.SCISSORS];
  const randomNumber = Math.floor(Math.random() * 3);

  return choices[randomNumber];
};

const GAME_OPTIONS = {
STONE: 'stone',
PAPER: 'paper',
SCISSORS: 'scissors'
}

const playTheGame = (human, machine) => {
  console.log("Humano:" + human + "Maquina:" + machine);

  if (human == machine) {
    result.innerHTML = "Deu Empate";
  } else if (
    (human === GAME_OPTIONS.PAPER && machine === GAME_OPTIONS.STONE) ||
    (human === GAME_OPTIONS.STONE && machine === GAME_OPTIONS.SCISSORS) ||
    (human === GAME_OPTIONS.SCISSORS && machine === GAME_OPTIONS.PAPER)
  ) {
    humanscoreNumber++
    myScore.innerHTML = humanscoreNumber
    result.innerHTML = "Voce Ganhou!";
  } else {
    machinescoreNumber++
    machineScore.innerHTML = machinescoreNumber
    result.innerHTML = " A Maquina Ganhou ";
  }
};
