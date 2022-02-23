const Logger3 = (logString: string) => {
  console.log('LOGGER ACTIVITY'); //1

  return function (constructor: Function) {
    console.log(logString); //4
    console.log(constructor);
  };
};
function withTemplate2(template: string, hookId: string) {
  console.log('TEMPLATE ACTIVITY'); //2
  return function (constructor: any) {
    console.log('Rendering template'); //3
    const hookEl = document.getElementById(hookId);
    const p = new constructor();
    if (hookEl) {
      hookEl.innerHTML = template;
      hookEl.querySelector('h1')!.textContent = p.name;
    }
  };
}

// Decorators start running from the bottom up, so withTemplate2 >> Logger3. What is outside the decorator functions will run in javascript order, but the decorator functions will run from the bottom up. Check numbering (//num)
@Logger3('Logging')
@withTemplate2('<h1></h1>', 'app')
class Person4 {
  name = 'Max';

  constructor() {
    console.log('Creating person object...');
  }
}

const pers4 = new Person4();

console.log(pers4);
