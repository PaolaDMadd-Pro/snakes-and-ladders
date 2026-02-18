const board = {
  1 : "1",
  2 : "38",
  3 : "3",
  4 : "4",
  5 : "5",
  6 : "6",
  7 : "14",
  8 : "31",
  9 : "9",
  10 : "10",
  11 : "11",
  12 : "12",
  13 : "13",
  14: "14",
  15 : "26",
  16 : "6",
  17 : "17",
  18 : "18",
  19 : "19",
  20 : "20",
  21 : "42",
  22 : "22",
  23 : "23",
  24 : "24",
  25 : "25",
  26 : "26",
  27 : "27",
  28 : "84",
  29 : "29",
  30 : "30",
  31 : "31",
  32 : "32",
  33 : "33",
  34 : "34",
  35 : "35",
  36 : "44",
  37 : "37",
  38 : "38",
  39 : "39",
  40 : "40",
  41 : "41",
  42 : "42",
  43 : "43",
  44 : "44",
  45 : "45",
  46 : "25",
  47 : "47",
  48 : "48",
  49 : "11",
  50 : "50",
  51 : "67",
  52 : "52",
  53 : "53",
  54 : "54",
  55 : "55",
  56 : "56",
  57 : "57",
  58 : "58",
  59 : "59",
  60 : "60",
  61 : "61",
  62 : "19",
  63 : "63",
  64 : "60",
  65 : "65",
  66 : "66",
  67 : "67",
  68 : "68",
  69 : "69",
  70 : "70",
  71 : "91",
  72 : "72",
  73 : "53",
  74 : "53",
  75 : "75",
  76 : "76",
  77 : "77",
  78 : "98",
  79 : "79",
  80 : "80",
  81 : "81",
  82 : "82",
  83 : "83",
  84 : "84",
  85 : "85",
  86 : "86",
  87 : "94",
  88 : "88",
  89 : "68",
  90 : "90",
  91 : "91",
  92 : "88",
  93 : "93",
  94 : "94",
  95 : "75",
  96 : "96",
  97 : "97",
  98 : "98",
  99 : "80",
  100 : "100"
} 

class SnakesLadders {
    player1Position = 1;
    player2Position = 1;
    gameEnded = false;

    constructor() {
        this.board = board;
        this.currentPlayer = 1;
        this.player1Position = 0;
        this.player2Position = 0;
    }

    play(diece1, diece2) {
        let isDoubleRoll = diece1 === diece2;
        let moveSpaces = diece1 + diece2;
        console.log(`dice: ${diece1} and ${diece2}, move spaces: ${moveSpaces}, is double roll: ${isDoubleRoll}`);
        if(this.gameEnded) {
            return "Game over!";
        }

        // this only works for 2 players, but meets requirements
        //  if want to extend to multiple players, maybe array of player object more appropriate
        if(this.currentPlayer === 1) {
            this.player1Position = calculateNewPosition(this.player1Position, moveSpaces);
        } else {
            this.player2Position = calculateNewPosition(this.player2Position, moveSpaces);
        }
        if(this.someoneHasWon()) {
            const result = this.findWinner();
            this.gameEnded = true;
            return result;
        }
        // Now player current position has been updated and dealt with end game situation
        // not in end game situation, continue to calculate move

        let newPositionMessage = `Player ${this.currentPlayer} is on square ${this.currentPlayer === 1 ? this.player1Position : this.player2Position}`;

        // if it was a double roll (eg 3+3) same player rolls again, so we don't toggle player
        if(!isDoubleRoll) {
            this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
        }

        return newPositionMessage;
    }

    someoneHasWon() {
        return this.player1Position === 100 || this.player2Position === 100;
    }

    findWinner() {
        if(player1Position.currentPosition === 100) {
            return "Player 1 Wins!";
        } else if(player2Position.currentPosition === 100) {
            return "Player 2 Wins!";
        }
    }
}

//helpers:

/**
 * moves the player and returns the new position after navigating a snake or ladder
 * @returns {number} the new player position
 */
function  calculateNewPosition(currentPosition, spacesToMove) {

    // find what would be new position ignoring ladders/snakes
    let targetPosition = Number(currentPosition) + Number(spacesToMove);

    // if new position > 100, calculate how far back to bounce and return appropriate position
    if(targetPosition > 100) {
        const bounceBack = targetPosition - 100;
        targetPosition = 100 - bounceBack;
    }

    // if new position <= 100, return that calculated position
    return board[targetPosition];
}

module.exports = SnakesLadders;
