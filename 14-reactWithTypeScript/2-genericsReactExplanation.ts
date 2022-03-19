// Explaining Generics:

// 1
/*
- In this basic example we are using "<>" to create our own generic functions, that has this generic type parameter if we want to call it that. Using "T" here, made TypeScript infer what the type is going to be when we use that function below. We can specify what T is if we want, but here that's not necessary.
*/

const insertAtBeginning = <T>(array: T[], value: T) => {
  const newArray = [value, ...array];
  return newArray;
};

const demoArray = [1, 2, 3];

const updatedArray = insertAtBeginning(demoArray, -1);

/* If we need to specify the type (Here we actually don't) */

const updatedArray2 = insertAtBeginning<number>(demoArray, -1);

// 2
/*
- Let's say we want to create a type, and make it generic, so it can be used by different objects differently. We call this a generic function. Here we gave "T" a default value "string", which we don't have to give, but its helpful for this example. If we just use IAmGeneric, without passing anything between "<>", then "T" will take its default value "string". If we do however pass something between "<>", like "number" for example, "T" will now be number.
- NOTE: We can do the same thing we did here with "type", but with an "interface" if we want
*/

type IAmGeneric<T = string> = {
  anArray: T[];
  somethingElse: T;
};

const stringObject: IAmGeneric = {
  anArray: ['Test'],
  somethingElse: 'Test',
};

const numberObject: IAmGeneric<number> = {
  anArray: [1, 2, 3],
  somethingElse: 0,
};

// 3
/*
- Now let's take these examples to understand an example from React. If we look in our "TodoList.tsx" file, we notice that we use "React.FC". "React.FC" here is what we call a generic function, and it is actually a "type" similar to the "IAmGeneric" type we used above (We can see what in it, if we hold cntrl and precc on "FC"). By just using it, we tell TypeScript that this is a "Functional Component". Telling TypeScript that this is a "Functional Component" actually means, telling TypeScript what this function takes and what it returns. Using "React.FC" tells TypeScript we have to return jsx code, and similar to the "type" example above it tells TypeScript that by default "React.FC" will take an object, that we commonly refer to as "props", and it gives this "props" a default value of :
{
    children?: React.ReactNode;
}
We then can add more properties to "props", by using "<>" and passing in extra values. For example:
"React.FC<{ text: string }>"
*/
