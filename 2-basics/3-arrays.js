//array
/* There are more specific types of arrays in TypeScript */
var hobbies = ['Sports', 'Cooking']; // If we hover here we get (string[])
var hobbiesTwo; // To define string array
hobbiesTwo = ['Sports', 'Cooking'];
var hobbiesThree; // To define number array
hobbiesThree = [1, 2, 3];
var hobbiesFour;
hobbiesFour = [1, 2, 'Hey'];
for (var _i = 0, hobbiesTwo_1 = hobbiesTwo; _i < hobbiesTwo_1.length; _i++) {
    var hobby = hobbiesTwo_1[_i];
    // Here TypeScript knows hobby is of type string
    console.log(hobby);
}
