interface ErrorContainer {
  id: string; // If prop type is string, this also has to be a string, and so on
  [prop: string]: string; // Property name is a string, and the value is a string
}

const errorBag: ErrorContainer = {
  id: 'a1',
  email: 'Not a valid email!',
};
