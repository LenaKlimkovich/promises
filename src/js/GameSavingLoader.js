import read from "./reader.js";
import json from "./parser.js";
import GameSaving from "./GameSaving.js";

export default class GameSavingLoader {
  static load() {
    return read()
      .then((data) => json(data))
      .then((result) => {
        const object = JSON.parse(result);
        return new GameSaving(object);
      });
  }
}
