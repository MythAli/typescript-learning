// Example 1: string
type Combinable2 = string | number;
type Numeric2 = number | boolean;

type Universal2 = Combinable2 & Numeric2;

function add(a: Combinable2, b: Combinable2) {
  // This if statement is called a type guard
  if (typeof a === 'string' || typeof b === 'string') {
    return a.toString() + b.toString();
  }
  return a + b;
}

// Example 2: objects
type Admin2 = {
  name: string;
  privileges: string[];
};

type Employee2 = {
  name: string;
  startDate: Date;
};

type ElevatedEmployee2 = Admin2 & Employee2;

type UnknownEmployee = Employee2 | Admin2;

function printEmployeeInform(emp: UnknownEmployee) {
  console.log('Name: ' + emp.name);
  if ('privileges' in emp) console.log('Privileges: ' + emp.privileges);
  if ('startDate' in emp) console.log('Start Date: ' + emp.startDate);
  // Since we're not sure if privileges will exist, we use the above type guard
}
printEmployeeInform({
  name: 'Ali',
  privileges: ['Boss', 'Master'],
});

printEmployeeInform({
  name: 'Moe',
  startDate: new Date(),
});

// Example 3: classes
class Car {
  drive() {
    console.log('Driving...');
  }
}

class Truck {
  drive() {
    console.log('Driving a truck...');
  }

  loadCargo(amount: number) {
    console.log('Loading Cargo ...' + amount);
  }
}

type Vehicle = Car | Truck;

const v1 = new Car();
const v2 = new Truck();

function useVehicle(vehicle: Vehicle) {
  vehicle.drive();
  // if ('loadCargo' in vehicle) vehicle.loadCargo(1000); // Type guard
  if (vehicle instanceof Truck) vehicle.loadCargo(1000); // Better Type guard
}

useVehicle(v1);
useVehicle(v2);
