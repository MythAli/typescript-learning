class Department2 {
  name: string;
  private employees: string[] = []; // Meaning only methods can effect this, nothing external though, for example we can't do (accounting2.employees[2] = 'Mike')

  constructor(n: string) {
    this.name = n;
  }

  describe(this: Department2) {
    console.log('Department ' + this.name);
  }

  addEmployee(employee: string) {
    this.employees.push(employee);
  }

  printEmployeeInformation() {
    console.log(this.employees.length);
    console.log(this.employees);
  }
}

const accounting2 = new Department2('Accounting');

accounting2.addEmployee('Ali');
accounting2.addEmployee('Moe');

accounting2.describe();
accounting2.printEmployeeInformation();

console.log('//////////////////////');
