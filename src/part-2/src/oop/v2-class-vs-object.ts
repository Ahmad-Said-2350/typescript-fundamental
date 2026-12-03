class Employee {
name: string;
baseSalary: number;

constructor(  name: string, baseSalary: number) {
    this.name = name;
    this.baseSalary = baseSalary;
}
}



const employee = new Employee("Mir", 22000);
const employee2 = new Employee("Mizan", 24000);
const employee3 = new Employee("said",2350)

console.log(employee instanceof Employee);
console.log(employee2 instanceof Employee);
console.log(employee3 instanceof Employee);

