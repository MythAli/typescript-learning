//1
import _ from 'lodash';
//1

//2
import 'reflect-metadata';
import { plainToClass } from 'class-transformer';
import Product from './product.model';
//2

//3
import { validate } from 'class-validator';
//3

//1
console.log(_.shuffle([1, 2, 3, 4, 5]));

declare const TEST: 'string';

console.log(TEST);
//1

//2
const products = [
  { title: 'A Carpet', price: 29.99 },
  { title: 'A Book', price: 10.99 },
];

const loadedProducts = plainToClass(Product, products);

for (const prod of loadedProducts) {
  console.log(prod.getInformation());
}
//2

//3
const newProd = new Product('', -5.99);
validate(newProd).then(errors => {
  if (errors.length > 0) {
    console.log('VALIDATION ERRORS!');
    console.log(errors);
  } else {
    console.log(newProd.getInformation());
  }
});
//3
