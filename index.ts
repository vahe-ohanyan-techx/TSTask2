// Task1
interface Person {
  name: string;
  age: number;
  email: string;
}
class Employee implements Person {
  name: string;
  email: string;
  age: number;
  constructor(name: string, age: number, email: string) {
    this.name = name;
    this.age = age;
    this.email = email;
  }
  displayInfo(): void {
    console.log(`${this.name}`);
    console.log(`${this.age}`);
    console.log(`${this.email}`);
  }
}
let x = new Employee("vahe", 21, "some@email");
console.log(x.displayInfo());

// TAsk2

const handleInput = (input: number | string): void => {
  if (typeof input === "number") {
    console.log(input);
  } else if (typeof input === "string") {
    console.log(input);
  }
};
handleInput("Hello Wolrd");
handleInput(42);

// task3
abstract class Shape {
  abstract calculateArea(): number;
}

class Circle extends Shape {
  rad = 0;
  constructor(rad: number) {
    super();
    this.rad = rad;
  }
  calculateArea(): number {
    return 3.1415 * this.rad ** 2;
  }
}

class Rectangle extends Shape {
  width = 0;
  height = 0;
  constructor(width: number, height: number) {
    super();
    this.width = width;
    this.height = height;
  }
  calculateArea(): number {
    return this.width * this.height;
  }
}

const circle = new Circle(5);
console.log(`Circle Area: ${circle.calculateArea()}`);

const rectangle = new Rectangle(10, 20);
console.log(`Rectangle Area: ${rectangle.calculateArea()}`);
