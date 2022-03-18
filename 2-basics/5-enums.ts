//enum
/* An enum is a list of numbers that have a label associated with them */

/* For example */
const ADMIN = 0;
const READ_ONLY = 1;
const AUTHOR = 2;

const person1 = {
  name: 'Ali',
  age: 23,
  hobbies: ['Sports', 'Cooking'],
  role: ADMIN,
};

if (person1.role === ADMIN) {
  console.log('He is and Admin');
}

/* TypeScript Enum */
enum Role {
  ADMIN,
  READ_ONLY,
  AUTHOR,
}

/*
enum Role {
    ADMIN = 5,  // 5, 6, 7, here instead of 0, 1, 2
    READ_ONLY,
    AUTHOR,
  }
*/

const person2 = {
  name: 'Moe',
  age: 25,
  hobbies: ['Sports', 'Cooking'],
  role: Role.AUTHOR,
};

if (person2.role === Role.AUTHOR) {
  console.log('Is Author');
}
