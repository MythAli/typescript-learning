interface Named {
  readonly name: string;
} // So maybe we want some objects or classes to only implement this interface, and others to implement more with the new interface below

interface Greetable2 extends Named {
  greet(phrase: string): void;
}

// We can also add multiple interfaces below sperated with commas Named, Greetable2.
class Person2 implements Greetable2 {
  age = 30;

  constructor(public readonly name: string) {}

  greet(phrase: string) {
    console.log(`${phrase} ${this.name}`);
  }
}

let user3: Greetable2;
