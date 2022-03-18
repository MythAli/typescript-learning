class Department6 {
  protected employees: string[] = [];
  // Similar to Private, but child classes can access it

  constructor(private readonly id: string, public name: string) {}

  describe(this: Department6) {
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

class ITDepartment2 extends Department6 {
  constructor(id: string, public admins: string[]) {
    super(id, 'IT');
  }
}

class AccountingDepartment2 extends Department6 {
  constructor(id: string, public reports: string[]) {
    super(id, 'Accounting');
  }

  addEmployee(name: string) {
    if (name === 'Max') {
      return;
    }
    this.employees.push(name); // We can access the protected prop here
  }

  addReport(text: string) {
    this.reports.push(text);
  }

  printReports() {
    console.log(this.reports);
  }
}

const iT2 = new ITDepartment2('a1', ['Max']);
iT2.describe();

const accounting6 = new AccountingDepartment2('b1', []);
accounting6.addReport('Something went wrong!');
accounting6.describe();
accounting6.printReports();

console.log('//////////////////////');
