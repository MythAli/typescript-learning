// Two ways of specifying:
/* 1 */
const userInputElement = <HTMLInputElement>document.getElementById('user-input')!;
/* 2 */
const userInputElement2 = document.getElementById('user-input')! as HTMLInputElement;
/* This second way is helpful with React, so we don't bump into any problems */

userInputElement.value = 'Hi there!';
// When we get element through id, typescript be default won't know what the element is, but would just label it as "HTML Element". So since it doesn't know it's an input element, it would give us an error when we try to access value. So we specify "HTMLInputElement" in this case



// If were not sure whether the element will be null or not, we shouldn't use "!" or "HTMLInputElement" when declaring it, because both of these say that we are sure. Instead we do this:
const userInputElement3 = document.getElementById('user-input');

if (userInputElement3) {
    (userInputElement3 as HTMLInputElement).value = 'Hi there!';
}
