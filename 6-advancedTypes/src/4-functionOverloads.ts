type Combinable3 = string | number;
type Numeric3 = number | boolean;

type Universal3 = Combinable3 & Numeric3;

// TypeScript here doesn't know whether the result is a string or a number, but it will matter for us because for example if we input two strings and get a string output, TypeScript will give us an error if we try to use string methods like split(). We can add (as string), but that's not really manageable.
// So we use the below overloads, we don't need to define all four, if we don't need all the use cases

function add2(a: number, b: number): number;
function add2(a: string, b: string): string;
function add2(a: number, b: string): string;
function add2(a: string, b: number): string;
function add2(a: Combinable3, b: Combinable3) {
  // This if statement is called a type guard
  if (typeof a === 'string' || typeof b === 'string') {
    return a.toString() + b.toString();
  }
  return a + b;
}

console.log(add2('Hello ', 'Ali').split(' '));
