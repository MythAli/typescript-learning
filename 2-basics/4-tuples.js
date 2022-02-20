//tuple
/* Tuples are fixed length, fixed type arrays */
/* Regular Array */
var role = [2, 'author']; // Here TypeScript will take this as a union type (string | number)
role[1] = 10; // We can do such changes in this array
/* Tuple */
/* Unfortunatly TypeScript wont capture pushing to tuple, but will capture attempting to chane the number to string, or viseversa. It will also capture reassigning to a different format */
var role2 = [2, 'author'];
// role2[0] = 'a'; // This will give an error
// role2 = [];     // This will give an error
// role2 = ['author', 2] // This will give an error
