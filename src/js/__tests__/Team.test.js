import { Team } from "../class/Team";
import { Character } from "../class/Character";

describe("Team", () => {
  let team;
  let character1;
  let character2;
  let character3;

  beforeEach(() => {
    team = new Team();
    character1 = new Character("John", "Bowman");
    character2 = new Character("Jane", "Swordsman");
    character3 = new Character("Bob", "Magician");
  });

  describe("add method", () => {
    test("adds character to team", () => {
      team.add(character1);
      expect(team.members.has(character1)).toBe(true);
    });

    test("throws error when adding duplicate character", () => {
      team.add(character1);
      expect(() => team.add(character1)).toThrow("персонаж уже в команде");
    });

    test("allows adding different characters", () => {
      team.add(character1);
      team.add(character2);
      expect(team.members.size).toBe(2);
    });
  });

  describe("addAll method", () => {
    test("adds multiple characters to team", () => {
      team.addAll(character1, character2, character3);
      expect(team.members.size).toBe(3);
    });

    test("handles duplicate characters without error", () => {
      team.addAll(character1, character1, character2);
      expect(team.members.size).toBe(2);
    });

    test("works with empty arguments", () => {
      team.addAll();
      expect(team.members.size).toBe(0);
    });
  });

  describe("toArray method", () => {
    test("returns empty array when team is empty", () => {
      expect(team.toArray()).toEqual([]);
    });

    test("returns array with one character", () => {
      team.add(character1);
      expect(team.toArray()).toEqual([character1]);
    });

    test("returns array with multiple characters", () => {
      team.addAll(character1, character2, character3);
      expect(team.toArray()).toEqual([character1, character2, character3]);
    });
  });
  describe("итератор", () => {
    test("должен перебирать всех персонажей через for...of", () => {
      const characters = [character1, character2, character3];
      team.addAll(...characters);

      const result = [];
      // eslint-disable-next-line no-restricted-syntax
      for (const character of team) {
        result.push(character);
      }

      expect(result).toEqual(characters);
    });

    test("должен возвращать пустой массив при итерации по пустой команде", () => {
      const result = [];
      // eslint-disable-next-line no-restricted-syntax
      for (const character of team) {
        result.push(character);
      }
      expect(result).toEqual([]);
    });

    test("должен последовательно выдавать персонажей в правильном порядке", () => {
      const characters = [character1, character2, character3];
      team.addAll(...characters);

      const iterator = team[Symbol.iterator]();
      expect(iterator.next()).toEqual({ value: character1, done: false });
      expect(iterator.next()).toEqual({ value: character2, done: false });
      expect(iterator.next()).toEqual({ value: character3, done: false });
      expect(iterator.next()).toEqual({ value: undefined, done: true });
    });
  });
});
