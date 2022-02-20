// Lets say we are fetching an object from a server, and we are not sure of the type of a prop, or if it's actually set or not.
const fetchedUserData = {
  id: 'u1',
  name: 'Max',
  job: { title: 'CEO', description: 'My own company' },
};
// So we use optional chaining below: The question mark will basically say if this exists, then move to the next prop. So below: if "fetchedUserData" exists >> move to reading "job", and if "job" exists, move to reading "title"
console.log(fetchedUserData?.job?.title);
