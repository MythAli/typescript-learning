//object
/* There are more specific types of objects in TypeScript */
/*
const person = {
  name: 'Ali',  // TypeScript here will only allow future string values for name
  age: 30,  // TypeScript here will only allow future number values for name
};
*/

//We should specify a different type of object if we want TypeScript here to work differently
const person: {
  name: string;
  age: number;
} = {
  name: 'Ali',
  age: 30,
};

console.log(person);
// console.log(person.nickname); //Here it will give us an error because nickname is not a prop
