interface ErrorContainer {
  id: string;
  [prop: string]: string; // Property name is a string, and the value is a string
}

const errorBag: ErrorContainer = {
  id: 'a1',
  email: 'Not a valid email!',
};
