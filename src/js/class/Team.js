export class Team {
  constructor() {
    this.members = new Set();
  }

  add(character) {
    if (this.members.has(character)) {
      throw new Error("персонаж уже в команде");
    }
    this.members.add(character);
  }

  addAll(...characters) {
    characters.forEach((character) => {
      this.members.add(character);
    });
  }

  toArray() {
    return [...this.members];
  }

  * [Symbol.iterator]() {
    // eslint-disable-next-line no-restricted-syntax
    for (const character of this.members) {
      yield character;
    }
  }
}
