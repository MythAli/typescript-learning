// With objects & classes

type Admin = {
  name: string;
  privileges: string[];
}; // We also use interfaces

type Employee = {
  name: string;
  startDate: Date;
}; // We also use interfaces

type ElevatedEmployee = Admin & Employee;
// Or
// interface ElevatedEmployee extends Employee, Admin {}

const e1: ElevatedEmployee = {
  name: 'Max',
  privileges: ['create-server'],
  startDate: new Date(),
};

// With other types
type Combinable = string | number;
type Numeric = number | boolean;

type Universal = Combinable & Numeric;

// etc...
