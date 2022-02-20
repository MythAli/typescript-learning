/* Return Type */
/* Here we are telling TypeScript the return value will be a string */
/* It is normally better to let TypeScript infer the type on its own, we should only set the return type when there is a good reason */
function add3(n1: number, n2: number): number {
  return n1 + n2;
}
