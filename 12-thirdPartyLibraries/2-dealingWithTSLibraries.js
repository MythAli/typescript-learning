// Libraries that embrace TypeScript and TypeScript features, and give us a brand new way of writing code, that works because we are working with TypeScript.
/*
- Examples:
* class-transformer (works with both TS and JS): Let's create a "product.model.ts", and create a "Product" class in it with a "getInformation" method. Now let's import it in "app.ts", and use it. Say we have an array of products that we are receiving from some database, and we want to create instance for each product so that they have the "getInformation" method. Now we can do it using loops like in the "app.ts" file, but this could get quite cumbersome, especially with bigger projects, and that's were "class-transformer" comes in play. If we go to the github repo, we can see the instructions, so let's start by installing those two things "npm i class-transformer --save", and "npm i reflect-metadata --save". Then we have to import "reflect-metadata" and "plainToClass" in "app.ts" and use it like shown below.
*/

import 'reflect-metadata';
import { plainToClass } from 'class-transformer';

const products = [
  { title: 'A Carpet', price: 29.99 },
  { title: 'A Book', price: 10.99 },
];

const loadedProducts = plainToClass(Product, products);

for (const prod of loadedProducts) {
  console.log(prod.getInformation());
}

/*
* class-validator(works only with TS): Builds up on the concept of decorators, and gives us a new way of working with them. It helps us do what we did in the "dragAndDrop" project before, but in a much better way. So let's start by installing it "npm i class-validator --save". Let's import some of the utilities that "class-validator" offers in our "Product" file, and use them: "IsNotEmpty", "IsNumber", "IsPositive". We also need to import "validate" into "app.ts" and use it to validate that the validations we put on "Project".
*/
