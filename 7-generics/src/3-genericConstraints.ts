function merge3<T, U>(objA: T, objB: U) {
  return Object.assign(objA, objB);
}
const mergedObj4 = merge3({ name: 'Age', hobbies: ['Sports'] }, 30);
console.log(mergedObj4.name);
// If we pass 30, like we did above, no merging will happen, because 30 is not an object, and therefor cannot be merged with an object. But we also don't get an error, which is a problem. We still want to tell Typescript that the data type inside the object can be whatever, but we also need to tell it that these parameters have to be an object:
function merge4<T extends object, U extends object>(objA: T, objB: U) {
  return Object.assign(objA, objB);
}

