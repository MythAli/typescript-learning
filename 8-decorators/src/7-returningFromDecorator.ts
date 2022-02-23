// Returned values from decorators have support on Classes, Accessors, and Methods
function withTemplate3(template: string, hookId: string) {
  return function <T extends { new (...args: any[]): { name: string } }>(
    originalConstructor: T,
  ) {
    // Here we are returning a class
    return class extends originalConstructor {
      constructor(..._: any[]) {
        super(); // Execute the old logic in the class
        const hookEl = document.getElementById(hookId);
        if (hookEl) {
          hookEl.innerHTML = template;
          hookEl.querySelector('h2')!.textContent = this.name;
        }
      }
    };
  };
}

@withTemplate3('<h2></h2>', 'app2')
class Person5 {
  name = 'Max';

  constructor() {
    console.log('Creating person object...');
  }
}

const pers5 = new Person5();

console.log(pers5);
