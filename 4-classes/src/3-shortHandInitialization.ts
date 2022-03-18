class Department3 {
  //name: string;
  private employees: string[] = [];

  constructor(private id: string, public name: string) {
    // We can use this Shorthand Initialization method with TS, these will work the same.
    //this.name = n;
  }

  describe(this: Department3) {
    console.log(`Department (${this.id}): ${this.name}`);
  }

  addEmployee(employee: string) {
    this.employees.push(employee);
  }

  printEmployeeInformation() {
    console.log(this.employees.length);
    console.log(this.employees);
  }
}

const accounting3 = new Department3('1', 'Accounting');

accounting3.addEmployee('Jalal');
accounting3.addEmployee('Batool');

accounting3.describe();
accounting3.printEmployeeInformation();

console.log('//////////////////////');
