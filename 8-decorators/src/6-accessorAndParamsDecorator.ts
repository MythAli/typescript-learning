// Accessor
function Log2(target: any, name: string, descriptor: PropertyDescriptor) {
  console.log('Access decorator!');
  console.log(target);
  console.log(name);
  console.log(descriptor);
}

// Method
function Log3(
  target: any,
  name: string | Symbol,
  descriptor: PropertyDescriptor,
) {
  console.log('Method decorator!');
  console.log(target);
  console.log(name);
  console.log(descriptor);
}

// Parameter
function Log4(target: any, name: string | Symbol, position: number) {
  console.log('Parameter decorator!');
  console.log(target);
  console.log(name);
  console.log(position);
}

class Product2 {
  constructor(public title: string, private _price: number) {}

  @Log2
  set price(val: number) {
    if (val > 0) this._price = val;
    else throw Error('Invalid Price, should be positive');
  }

  @Log3
  getPriceWithTax(@Log4 tax: number) {
    return this._price * (1 + tax);
  }
}
