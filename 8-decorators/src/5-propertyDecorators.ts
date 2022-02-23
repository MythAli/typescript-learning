function Log(target: any, propertyName: string | Symbol) {
  console.log('Property decorator!');
  console.log(target, propertyName);
}

class Product {
  @Log
  title: string;
  constructor(t: string, private _price: number) {
    this.title = t;
  }

  set price(val: number) {
    if (val > 0) this._price = val;
    else throw Error('Invalid Price, should be positive');
  }

  getPriceWithTax(tax: number) {
    return this._price * (1 + tax);
  }
}
