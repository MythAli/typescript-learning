// Alias
/* To store Unions, we can name them whatever we want */
type Combinable = number | string;
type ConversionDescriptor = 'as-number' | 'as-text';

function combine2(
  input1: Combinable,
  input2: Combinable,
  resultConvertion: ConversionDescriptor, // Only except either of these strings
) {
  let result;
  if (
    (typeof input1 === 'number' && typeof input2 === 'number') ||
    resultConvertion === 'as-number'
  ) {
    result = +input1 + +input2;
  } else {
    result = input1.toString() + input2.toString();
  }

  if (resultConvertion === 'as-number') {
    return +result;
  } else {
    return result.toString();
  }
}

const combinedAges = combine2(30, 26, 'as-number');
console.log(combinedAges);

const combineStringAges = combine2('30', '26', 'as-number');
console.log(combineStringAges);

const combinedNames = combine2('Hey ', 'Yo', 'as-text');
console.log(combinedNames);

// Another Example:
type User = { name: string; age: number };
const u1: User = { name: 'Max', age: 30 }; // this works!

// Another Example:
type User2 = { name: string } | string;
let u2: User2 = { name: 'Max' };
u2 = 'Michael'; // this works!
