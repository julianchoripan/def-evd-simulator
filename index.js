// get random number
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// hp set
let hp = 5;

// attack and roll dice
const attack = () => getRandomNumber(1, 6);
const rollDice = () => getRandomNumber(1, 6);

// defend function
function defend(hp, attackValue, diceRoll) {
  let damage = attackValue - diceRoll;
  if (damage < 1) {
    damage = 1;
    console.log(
      "When defending, you always take minimum 1 damage even if your DEF roll >= ATK"
    );
  } else {
    console.log("Remember: DEF = ATK - your dice roll");
  }

  console.log("Damage taken: " + damage);
  return hp - damage;
}

// evade function
function evade(hp, attackValue, diceRoll) {
  let damage = 0;
  if (diceRoll <= attackValue) {
    damage = attackValue;
    console.log("You take all damage because your EVD roll <= ATK");
  } else {
    console.log("You avoid all damage because your EVD roll > ATK");
  }

  console.log("Damage taken: " + damage);
  return hp - damage;
}

// player action function
function playerAction(action, attackValue) {
  if (action === 1) {
    const diceRoll = rollDice();
    console.log("Action selected: DEF");
    console.log("ATK roll: " + attackValue);
    console.log("DEF roll: " + diceRoll);
    hp = defend(hp, attackValue, diceRoll);
  } else if (action === 2) {
    const diceRoll = rollDice();
    console.log("Action selected: EVD");
    console.log("ATK roll: " + attackValue);
    console.log("EVD roll: " + diceRoll);
    hp = evade(hp, attackValue, diceRoll);
  } else {
    console.log("Invalid action dumbass lol");
    hp = 0;
  }
}

// player status
function playerStatus(hp) {
  if (hp <= 0) {
    console.log("You died");
  } else {
    console.log("HP: " + hp);
  }
}

// instructions
console.log(
  "------------------------------------------------------------------------"
);
console.log("Welcome to the DEF/EVD simulator");
console.log("DEF: Reduces incoming damage based on the dice roll (minimum 1 damage)");
console.log("EVD: Avoids all damage if dice roll > attack. Otherwise, take all damage");
console.log("------------------------------------------------------------------------");
console.log("You start with " + hp + " hp");

// readline setup
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// gameplay
//loop function (readline,..,,.)
function gameplay() {
  if (hp <= 0) {
    console.log(":GG:");
    rl.close();
    return;
  }

//attacking phase
  const attackValue = attack();
  console.log("Opponent Attack: " + attackValue);
  console.log("------------------------------------------------------------------------");

//player action
  rl.question("Select your action (1: DEF | 2: EVD): ", (action) => {
    action = Number(action);
    console.log("------------------------------------------------------------------------");
    playerAction(action, attackValue);
    console.log("------------------------------------------------------------------------");
    playerStatus(hp);
    console.log("------------------------------------------------------------------------");
    gameplay();
  });
}

// ay sii
gameplay();

