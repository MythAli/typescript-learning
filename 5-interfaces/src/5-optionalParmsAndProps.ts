interface Named2 {
  readonly name?: string; // This question marks here makes it optional
}

interface Greetable3 extends Named2 {
  greet(phrase?: string): void; // And here
}

class Person3 implements Greetable3 {
  age = 30;

  constructor(public readonly name?: string) {} // And here

  greet(phrase: string = 'Hi') {
    if (this.name) console.log(`${phrase} ${this.name}`);
    else console.log(phrase);
  }
}

const test = new Person3();
test.greet();
