/* IMPORTANT: Make sure these changes are made in tsconfig so that we can use decorators:
    - "target": "es6"
    - "experimentalDecorators": true
*/
// A decorator in the end is just a function that we apply to something, like a class, in a certain way

const Logger = (constructor: Function) => {
  // The Param doesn't have to be called constructor
  console.log('Logging...');
  console.log(constructor);
};

@Logger // We dont not invoke
class Person {
  name = 'Max';

  constructor() {
    console.log('Creating person object...');
  }
}

const pers = new Person();

console.log(pers);
