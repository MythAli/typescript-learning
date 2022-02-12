// To Compile TypeScript into Javascript: In the command line type: "tsc fileName"

const button = document.querySelector("button");

// We add a "!" to the end to tell TypeScript that we are sure that the below lines will work, and that they won't return null/
// We add "as HTMLInputElement", to tell TypeScript that this is an element, and what type of element this is
const input1 = document.getElementById("num1")! as HTMLInputElement;

const input2 = document.getElementById("num2")! as HTMLInputElement;

// The "number" we added below will tell TypeScript that these fields will be numbers
function add(num1: number, num2: number) {
  return num1 + num2;
}

// We convert the below strings to numbers so that TypeScipt wont give us any errors, becuase the expected type is number
button.addEventListener("click", function() {
  console.log(add(+input1.value, +input2.value));
});