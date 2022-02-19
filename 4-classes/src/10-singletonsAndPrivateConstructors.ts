// Singleton classes are classes that can only be used once, only one instance.

class Department10 {
  protected employees: string[] = [];

  constructor(private readonly id: string, public name: string) {}

  describe(this: Department10) {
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

class ITDepartment6 extends Department10 {
  constructor(id: string, public admins: string[]) {
    super(id, 'IT');
  }
}

class AccountingDepartment6 extends Department10 {
  private static instance: AccountingDepartment6;

  private constructor(id: string, public reports: string[]) {
    super(id, 'Accounting');
  }
  // When making the constructor private, we can no longer call a new instance with the "new" keyword. Here we can write static methods, that can be used directly from the classs, not through creating a new instance.

  static getInstance() {
    if (this.instance) {
      return this.instance;
    }
    this.instance = new AccountingDepartment6('d2', []);
    return this.instance;
  }
}

const accounting10 = AccountingDepartment6.getInstance();
// Now this is how we create our new instance

const accounting11 = AccountingDepartment6.getInstance();
// This will be exactly the same as accounting10

const iT6 = new ITDepartment6('a1', ['Max']);
iT6.describe();
