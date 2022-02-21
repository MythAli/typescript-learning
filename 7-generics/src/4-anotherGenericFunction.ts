interface Lengthy {
  length: number; // This will say, that if the element does not have a "length" property like a string or array would, than it is not allowed.
}
function countAndDescribe<T extends Lengthy>(element: T): [T, string] {
  let descriptionText = 'Go no value.';
  if (element.length === 1) descriptionText = 'Got 1 element';
  if (element.length > 1)
    descriptionText = 'Got ' + element.length + ' elements.';
  return [element, descriptionText];
}
console.log(countAndDescribe('Hello There!'));
