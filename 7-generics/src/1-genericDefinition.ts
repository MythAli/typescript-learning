// A generic type is a type which is kinda connected with another type, and is flexible with what exactly that type is, see the below link for better explanation
// Definition: https://www.typescriptlang.org/docs/handbook/2/generics.html

// ARRAYS:
// const arr: Array = [];
// The Array in TypeScript does not really care about knowing what you store in it, whether it is strings, numbers, objects,or a mixture of them, it does however want to know at least some sort of information, like "any[]" instead of just "Array"
const arra: any[] = [];
/* or */
const arrb: Array<any> = [];

// Example 2:
const arr2a: number[] = [];
/* or */
const arr2b: Array<number> = [];

// Example 3:
const arr3a: (string | number)[] = [];
/* or */
const arr3b: Array<string | number> = [];

// PROMISES:
/* Initially TypeScript will have "unkown" for the result, so we add <string> here */
const promise: Promise<string> = new Promise((resolve) => {
  setTimeout(() => {
    resolve('This is Done');
  }, 2000);
});
