// Below the value of "storedData" will be 'DEFAULT'
const userInput = '';
const storedData = userInput || 'DEFAULT';

// When we use "??" instead, the value of "storedData" will be '', because "??" says only move forward if value is "null" or "undefined", not if it was and empty string or 0 or...
const userInput2 = '';
const storedData2 = userInput2 ?? 'DEFAULT';
