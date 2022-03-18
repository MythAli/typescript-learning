class Department4 {
  private employees: string[] = [];

  constructor(private readonly id: string, public name: string) {}
  // Here id cannot be changed, its readonly

  describe(this: Department4) {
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

const accounting4 = new Department4('1', 'Accounting');

accounting4.addEmployee('Mahdi');
accounting4.addEmployee('Ali');

accounting4.describe();
accounting4.printEmployeeInformation();

console.log('//////////////////////');
