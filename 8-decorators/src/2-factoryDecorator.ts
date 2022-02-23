// This is the more dynamic way so that we can customize the values that a decorator would use
const Logger2 = (logString: string) => {
  return function (constructor: Function) {
    console.log(logString);
    console.log(constructor);
  };
};

@Logger2('LOGGING - PERSON2') // We only invoke the parent function not the decorator
class Person2 {
  name = 'Max';

  constructor() {
    console.log('Creating person object...');
  }
}

const pers2 = new Person2();

console.log(pers2);
