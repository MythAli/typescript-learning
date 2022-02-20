interface Greetable {
  readonly name: string;
  greet(phrase: string): void;
}
// We can also use readonly inside interfaces

class Person implements Greetable {
  name: string;
  age = 30;

  constructor(n: string) {
    this.name = n;
  }

  greet(phrase: string) {
    console.log(`${phrase} ${this.name}`);
  }
}

let user2: Greetable;

user2 = new Person('Max');
user2.greet('Hi there - I am');
// user2.name = 'Test' // Won't work because its readonly
