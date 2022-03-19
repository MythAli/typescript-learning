function merge(objA: object, objB: object) {
  return Object.assign(objA, objB);
}
const mergedObj = merge({ name: 'Age' }, { age: 30 });
// mergedObj.name // We can't access name or age here, because TypeScript is lacking some information. It knows that the input of the function is 2 objects, and that the output is an object, but it doesn't know what is in the object. We can use "as" like below:
const mergedObj2 = merge({ name: 'Age' }, { age: 30 }) as {
  name: string;
  age: number;
};
/* But this approach can be really annoying, especially if we want to generate a lot of objects */
// So we can use generic functions instead: When we add two generic types, that we called here "T" & "U", we basically tell Typescript that these two objects will have different type data, and that this functions overall will return the intersection of that. So now typescript will go through the provided data, and will conclude what the result will look like. As for the example below, TypeScript will conclude this on its own:
// (const mergedObj3: {name: string;hobbies: string[];} & {age: number;})
// This helps is make it more dynamic, especially when we are don't know the specific type of data that will be inputed in this function everytime
function merge2<T, U>(objA: T, objB: U) {
  return Object.assign(objA, objB);
}
const mergedObj3 = merge2({ name: 'Age', hobbies: ['Sports'] }, { age: 30 });
/* If we hover on this here, we see that typescript now understands */
console.log(mergedObj3.name);

/*
- For different type of functions, this is how we can use generics:
*/

const mergeFun = function <T, U>(objA: T, objB: U) {
  return Object.assign(objA, objB);
};

const mergeArrow = <T, U>(objA: T, objB: U) => {
  return Object.assign(objA, objB);
};
