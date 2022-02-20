// Types:
/* number, string, boolean */
function add(n1, n2, showResult, phrase) {
    var result = n1 + n2;
    if (showResult) {
        console.log(phrase + result);
    }
    return result;
}
var number1 = 5; // If we try to assign any of those to a type that does't match the type they got initialized by, TypeScript will use its Type Inference to find that error
var number2 = 2.8;
var printResult = true;
var resultPhrase = 'Result is: ';
add(number1, number2, printResult, resultPhrase);
var num = 5;
// let num: number = 5;  // We can write it this way, but its redundant because Typescript can identify the type with variables itself. However it could make sense in the example below
// let num: number;
