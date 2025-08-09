export { };
  
/*
1. O que são Type Guards?

Type Guards são expressões usadas em TypeScript para refinar o tipo de uma variável dentro de um bloco condicional. Ou seja, você diz ao compilador "dentro desse if, essa váriavel tem um tipo mais específico do que o tipo original". Isso é útil para evitar erros e permitor acesso seguro a propriedades e métodos que só existem em determinados tipos.

2. Por que user Type Guards?

Imagine que você tem uma variável que pode ser mais de um tipo (union type), como "let value: string | number;". Se você tentar acessar uma propriedade ou método que existe só em um tipo, o TypeScript reclama: "value.length". Mas se você "guard" o tipo, o TypeScript entende que dentro daquele bloco, o tipo é só string, e permite acessar propriedades específicas.

3. Tipos de Type Guards em TypeScript
  - typeof: É usado para tipos primitivos (string, number, boolean, symbol, bigint, undefined e function).
  - instanceof: Usado para verificar se um objeto é instância de uma classe ou construtor.
  - in operator: Verifica se uma propriedade existe em um objeto.
  - User-defined Type Guards (Funções de guarda personalizadas)
*/


// typeof
function printValue(value: string | number) {
  if (typeof value === "string") {
    console.log("String length:", value.length);  // Aqui TS sabe que é string
  } else {
    console.log("Number value:", value.toFixed(2)); // Aqui TS sabe que é number
  }
}


// instanceof
class Dog {
  bark() {
    console.log("Woof!");
  }
}
class Cat {
  meow() {
    console.log("Meow!");
  }
}
function makeSound(animal: Dog | Cat) {
  if (animal instanceof Dog) animal.bark();
  else animal.meow();
}

// in operator
interface Car {
  drive(): void;
  wheels: number;
}
interface Boat {
  sail(): void;
  propellers: number;
}
function move(vehicle: Car | Boat) {
  if ('wheels' in vehicle) {
    vehicle.drive();
  } else {
    vehicle.sail();
  }
}


// User-defined Type Guards
function isString(value: any): value is string {
  return typeof value === 'string';
}
function isDog(animal: Dog | Cat): animal is Dog {
  return (animal as Dog).bark !== undefined;
}

interface User { name: string;}
interface Admin extends User { adminLevel: number; }
function isAdmin(user: User | Admin): user is Admin { // "user is Admin" indica ao TypeScript que se a função retornar true, então o tipo de user é garantidamente Admin.
  return (user as Admin).adminLevel !== undefined;
}