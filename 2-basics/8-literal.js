// literal
/* For specific values */
/* For example */
var num2 = 4; // Here num2 is a number but also a specific non-changing number 4
function combine2(input1, input2, resultConvertion) {
    var result;
    if ((typeof input1 === 'number' && typeof input2 === 'number') ||
        resultConvertion === 'as-number') {
        result = +input1 + +input2;
    }
    else {
        result = input1.toString() + input2.toString();
    }
    if (resultConvertion === 'as-number') {
        return +result;
    }
    else {
        return result.toString();
    }
}
var combinedAges = combine2(30, 26, 'as-number');
console.log(combinedAges);
var combineStringAges = combine2('30', '26', 'as-number');
console.log(combineStringAges);
var combinedNames = combine2('Hey ', 'Yo', 'as-text');
console.log(combinedNames);
