import {test, describe} from "mocha";
import assert from "assert";
import SnakesLadders from "./snakeLadders.js";

describe("Tests", () => {
    it("test", () => {
        let game = new SnakesLadders();
        assert.strictEqual(game.play(1, 1), "Player 1 is on square 38");
        assert.strictEqual(game.play(1, 5), "Player 1 is on square 44");
    });
});