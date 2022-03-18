//tuple
/* Tuples are fixed length, fixed type arrays */

/* Regular Array */
const role = [2, 'author']; // Here TypeScript will take this as a union type (string | number)
role[1] = 10; // We can do such changes in this array

/* Tuple */
/* Unfortunatly TypeScript wont capture pushing to tuple, but will capture attempting to change the number to string, or viseversa. It will also capture reassigning to a different format */
let role2: [number, string] = [2, 'author'];
// role2[0] = 'a'; // This will give an error
// role2 = [];     // This will give an error
// role2 = ['author', 2] // This will give an error


