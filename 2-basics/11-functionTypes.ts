function add4(n1: number, n2: number): number {
  return n1 + n2;
}

// let combinedValues: Function;    // This alone will only specify that its a function, but it does not specify that it should have two number params, or that it should return a number

let combinedValues: (a: number, b: number) => number;

combinedValues = add4;

console.log(combinedValues(8, 8));
