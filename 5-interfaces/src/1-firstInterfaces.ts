// An interface describes the structure of an object like below. We can ask why not use "type" instead of "interface", well type would work on most cases, but interface is more specific for objects and classses, and would stand out like taht
interface Person {
  name: string;
  age: number;

  greet(phrase: string): void;
}

let user1: Person; // Now user1 should be of the above format

user1 = {
  name: 'Max',
  age: 30,
  greet(phrase) {
    console.log(`${phrase} ${this.name}`);
  },
};

user1.greet('Hi there - I am');
