class Department5 {
  private employees: string[] = [];

  constructor(private readonly id: string, public name: string) {}

  describe(this: Department5) {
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

class ITDepartment extends Department5 {
  constructor(id: string, public admins: string[]) {
    super(id, 'IT');
  }
}

class AccountingDepartment extends Department5 {
  constructor(id: string, public reports: string[]) {
    super(id, 'Accounting');
  }

  addReport(text: string) {
    this.reports.push(text);
  }

  printReports() {
    console.log(this.reports);
  }
}

const iT = new ITDepartment('a1', ['Max']);
iT.describe();

const accounting5 = new AccountingDepartment('b1', []);
accounting5.addReport('Something went wrong!');
accounting5.describe();
accounting5.printReports();

console.log('//////////////////////');
