abstract class Department9 {
  protected employees: string[] = [];

  constructor(protected readonly id: string, public name: string) {}

  abstract describe(this: Department9): void;
  // abstract methods are methods that have to be defined by child classes, so that each class will have its own version of the method. For this to work, we have to set "abstract" before defining the class. We can also add abstract properties. Classes that are abstract cannot be instantiated, only their child classes can be instantiated.

  addEmployee(employee: string) {
    this.employees.push(employee);
  }

  printEmployeeInformation() {
    console.log(this.employees.length);
    console.log(this.employees);
  }
}

class ITDepartment5 extends Department9 {
  constructor(id: string, public admins: string[]) {
    super(id, 'IT');
  }

  describe(this: ITDepartment5): void {
    console.log(
      `I am logging from ITDepartment >> Department (${this.id}): ${this.name}`,
    );
  }
}

class AccountingDepartment5 extends Department9 {
  constructor(id: string, public reports: string[]) {
    super(id, 'Accounting');
  }

  describe(this: AccountingDepartment5): void {
    console.log(
      `I am logging from AccountingDepartment >> Department (${this.id}): ${this.name}`,
    );
  }

  addEmployee(name: string) {
    if (name === 'Max') {
      return;
    }
    this.employees.push(name);
  }

  addReport(text: string) {
    this.reports.push(text);
  }

  printReports() {
    console.log(this.reports);
  }
}

const iT5 = new ITDepartment5('a1', ['Max']);
iT5.describe();

const accounting9Department9 = new AccountingDepartment5('b1', []);
accounting9Department9.addReport('Something went wrong!');
accounting9Department9.describe();
accounting9Department9.printReports();

console.log('//////////////////////');
