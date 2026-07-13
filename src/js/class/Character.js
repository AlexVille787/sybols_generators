export class Character {
  constructor(name, type) {
    if (typeof name !== "string" || name.length < 2 || name.length > 10) {
      throw new Error("Имя должно быть строкой длиной от 2 до 10 символов");
    }
    const validTypes = [
      "Bowman",
      "Swordsman",
      "Magician",
      "Daemon",
      "Undead",
      "Zombie",
    ];
    if (!validTypes.includes(type)) {
      throw new Error(`Тип должен быть одним из: ${validTypes.join(", ")}`);
    }
    this.name = name;
    this.type = type;
    this.health = 100;
    this.level = 1;
    this.attack = undefined;
    this.defence = undefined;
  }

  levelUp() {
    if (this.health <= 0) {
      throw new Error("Здоровье персонажа < 0");
    }
    this.level += 1;
    this.attack += this.attack * 0.2;
    this.defence += this.defence * 0.2;
    this.health = 100;
  }

  damage(points) {
    if (this.health <= 0) {
      throw new Error("Здоровье персонажа < 0");
    }
    const newHealth = this.health - points * (1 - this.defence / 100);
    if (newHealth < 0) {
      this.health = 0;
    } else {
      this.health = newHealth;
    }
  }
}
