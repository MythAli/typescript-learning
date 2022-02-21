// These are some built in generic types, than provide us with some utilities

// Partial
// If we want to temporarly make some fields inside this interface optional, like below, we needed to make them optional when we declared "courseGoal", so we can add them later on without TypeScript complaining
interface CourseGoal {
  title: string;
  description: string;
  completeUntil: Date;
}

const createCourseGoal = (
  title: string,
  description: string,
  date: Date,
): CourseGoal => {
  let courseGoal: Partial<CourseGoal> = {};
  courseGoal.title = title;
  courseGoal.description = description;
  courseGoal.completeUntil = date;
  return courseGoal as CourseGoal;
};

// Readonly
const names: Readonly<string[]> = ['Max', 'Anna'];
// names.push('Ali'); We cant push, or remove.

// For more: https://www.typescriptlang.org/docs/handbook/utility-types.html
/*
-Partial<Type>
-Required<Type>
-Readonly<Type>
-Record<Keys, Type>
-Pick<Type, Keys>
-Omit<Type, Keys>
-Exclude<UnionType, ExcludedMembers>
-Extract<Type, Union>
-NonNullable<Type>
-Parameters<Type>
-ConstructorParameters<Type>
-ReturnType<Type>
-InstanceType<Type>
-ThisParameterType<Type>
-OmitThisParameter<Type>
-ThisType<Type>
-Template Literal Types (Intrinsic String Manipulation Types):
    (https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html#uppercasestringtype)
    -String Unions in Types
    -Inference with Template Literals
    -Intrinsic String Manipulation Types
    -Uppercase<StringType>
    -Lowercase<StringType>
    -Capitalize<StringType>
    -Uncapitalize<StringType>
-Uppercase<StringType>
-Lowercase<StringType>
-Capitalize<StringType>
-Uncapitalize<StringType>
*/
