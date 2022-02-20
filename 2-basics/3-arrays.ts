//array
/* There are more specific types of arrays in TypeScript */
const hobbies = ['Sports', 'Cooking']; // If we hover here we get (string[])

let hobbiesTwo: string[]; // To define string array
hobbiesTwo = ['Sports', 'Cooking'];

let hobbiesThree: number[]; // To define number array
hobbiesThree = [1, 2, 3];

let hobbiesFour: any[];
hobbiesFour = [1, 2, 'Hey'];

for (const hobby of hobbiesTwo) {
  // Here TypeScript knows hobby is of type string
  console.log(hobby);
}
