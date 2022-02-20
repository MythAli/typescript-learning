// literal
/* For specific values */

/* For example */
const num2 = 4; // Here num2 is a number but also a specific non-changing number 4

function combine2(
  input1: number | string,
  input2: number | string,
  resultConvertion: 'as-number' | 'as-text', // Only except either of these strings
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
