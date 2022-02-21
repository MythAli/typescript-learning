function extractAndConvert<T extends object, U extends keyof T>(obj: T, key: U) {
  return obj[key];
}
// Here we specify that U has to be a key or a prop of the objet T
console.log(extractAndConvert({name: 'Ali'}, 'name'));

