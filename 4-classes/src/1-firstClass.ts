class Department {
  name: string;

  constructor(n: string) {
    this.name = n;
  }

  describe(this: Department) {
    // Specify this is for Department, not for any other
    console.log('Department ' + this.name);
  }
}

const accounting = new Department('Accounting');
console.log(accounting);
accounting.describe();

console.log('//////////////////////');
