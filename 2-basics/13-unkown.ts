// unknown
let userInput: unknown;
let userName: string;

userInput = 5;
userInput = 'Max';

// userName = userInput; // Here we get an error, because userInput is unknown, meaning it could be anything, so TypeScript won't allow a string to be assigned to that
if (typeof userInput === 'string') {
  userName = userInput; // TypeScript will catch that we are checking first
}

// If userInput was of type any, we won't get any error either way, that's pretty much the difference between any and unknown
