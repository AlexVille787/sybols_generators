import { Character } from "../class/Character";

describe("Character class", () => {
  test("Правильно создаётся объект с корректным именем и типом", () => {
    const character = new Character("Hero", "Bowman");
    expect(character.name).toBe("Hero");
  });

  test("Выбрасывает ошибку при имени короче 2 символов", () => {
    expect(() => new Character("A", "Bowman")).toThrow(
      "Имя должно быть строкой длиной от 2 до 10 символов",
    );
  });

  test("Выбрасывает ошибку при имени длиннее 10 символов", () => {
    expect(() => new Character("VeryLongName", "Bowman")).toThrow(
      "Имя должно быть строкой длиной от 2 до 10 символов",
    );
  });

  test("Выбрасывает ошибку при некорректном типе", () => {
    expect(() => new Character("Hero", "InvalidType")).toThrow(
      "Тип должен быть одним из: Bowman, Swordsman, Magician, Daemon, Undead, Zombie",
    );
  });

  test("Правильно повышает уровень живого персонажа", () => {
    const character = new Character("Hero", "Bowman");
    character.levelUp();
    expect(character.level).toBe(2);
  });

  test("Выбрасывает ошибку при повышении уровня мёртвого персонажа", () => {
    const character = new Character("Hero", "Bowman");
    character.health = 0;
    expect(() => character.levelUp()).toThrow("Здоровье персонажа < 0");
  });

  test("Правильно рассчитывает урон по персонажу", () => {
    const character = new Character("Hero", "Bowman");
    character.defence = 50;
    character.damage(100);
    expect(character.health).toBe(50);
  });

  test("Здоровье не становится меньше 0 после получения урона", () => {
    const character = new Character("Hero", "Bowman");
    character.defence = 0;
    character.damage(200);
    expect(character.health).toBe(0);
  });

  test("Выбрасывает ошибку при нанесении урона мёртвому персонажу", () => {
    const character = new Character("Hero", "Bowman");
    character.health = 0;
    expect(() => character.damage(50)).toThrow("Здоровье персонажа < 0");
  });
});
