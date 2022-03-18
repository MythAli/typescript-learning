//enum
/* An enum is a list of numbers that have a label associated with them */
/* For example */
var ADMIN = 0;
var READ_ONLY = 1;
var AUTHOR = 2;
var person1 = {
    name: 'Ali',
    age: 23,
    hobbies: ['Sports', 'Cooking'],
    role: ADMIN
};
if (person1.role === ADMIN) {
    console.log('He is and Admin');
}
/* TypeScript Enum */
var Role;
(function (Role) {
    Role[Role["ADMIN"] = 0] = "ADMIN";
    Role[Role["READ_ONLY"] = 1] = "READ_ONLY";
    Role[Role["AUTHOR"] = 2] = "AUTHOR";
})(Role || (Role = {}));
/*
enum Role {
    ADMIN = 5,  // 5, 6, 7, here instead of 0, 1, 2
    READ_ONLY,
    AUTHOR,
  }
*/
var person2 = {
    name: 'Moe',
    age: 25,
    hobbies: ['Sports', 'Cooking'],
    role: Role.AUTHOR
};
if (person2.role === Role.AUTHOR) {
    console.log('Is Author');
}
