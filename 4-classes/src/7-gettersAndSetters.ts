class Department7 {
  protected employees: string[] = [];

  constructor(private readonly id: string, public name: string) {}

  describe(this: Department7) {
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

class ITDepartment3 extends Department7 {
  constructor(id: string, public admins: string[]) {
    super(id, 'IT');
  }
}

class AccountingDepartment3 extends Department7 {
  private lastReport: string;

  get mostRecentReport() {
    if (this.lastReport) {
      return this.lastReport;
    }
    throw new Error('No report found');
  }

  set mostRecentReport(value: string) {
    if (!value) {
      throw new Error('Please pass in a valid value!');
    }
    this.addReport(value);
  }

  constructor(id: string, public reports: string[]) {
    super(id, 'Accounting');
    this.lastReport = reports[0];
  }

  addEmployee(name: string) {
    if (name === 'Max') {
      return;
    }
    this.employees.push(name);
  }

  addReport(text: string) {
    this.reports.push(text);
    this.lastReport = text;
  }

  printReports() {
    console.log(this.reports);
  }
}

const iT3 = new ITDepartment3('a1', ['Max']);
iT3.describe();

const accounting7 = new AccountingDepartment3('b1', []);
accounting7.addReport('Something went wrong!');
accounting7.mostRecentReport = 'Year End Report';
console.log(accounting7.mostRecentReport);
accounting7.describe();
accounting7.printReports();

console.log('//////////////////////');
