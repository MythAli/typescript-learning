class Department8 {
  static myBirthDay = '04/14/1998'; // Static properties cannot be accessed with the this keyword unless in static methods. Static properties are detached from instances. To access them inside or outside the class, we use this syntax "Department8.myBirthDay". Static methods will not be on the prototype (check learningJavaScipt/udemyLearning/section14 >> 2-C)
  protected employees: string[] = [];

  constructor(private readonly id: string, public name: string) {}

  static createEmployee(name: string) {
    return { name }; // Now we can call this like "Department8.createEmployee('Max')", it is similar to Math.PI. Static is used for constant variables(Math.PI), or constant methods(Math.cos)
  }

  describe(this: Department8) {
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

console.log(Department8.myBirthDay);
const test = Department8.createEmployee('Max');
console.log(test);

class ITDepartment4 extends Department8 {
  constructor(id: string, public admins: string[]) {
    super(id, 'IT');
  }
}

class AccountingDepartment4 extends Department8 {
  constructor(id: string, public reports: string[]) {
    super(id, 'Accounting');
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

const iT4 = new ITDepartment4('a1', ['Max']);
iT4.describe();

const accounting8 = new AccountingDepartment4('b1', []);
accounting8.addReport('Something went wrong!');
accounting8.describe();
accounting8.printReports();

console.log('//////////////////////');
