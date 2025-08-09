export { };

/*
Exemplo prático: Função merge
Vamos criar uma função genérica que recebe dois objetos de tipos diferentes e retorna a junção de ambos com todos os tipos preservados.
*/

function merge<T extends object, K extends object>(obj1: T, obj2: K): T & K { // uni o tipo T com K
  return { ...obj1, ...obj2 };
}
/*
  - T e K são tipo genéricos - podem ser qualquer tipo (objetos, por exemplo)
  - T extends object → garante que T seja um objeto.
  - K extends object → garante que K também seja um objeto.
  - T & K diz ao TypeScript que o retorno da função será um objeto que contém as propriedades de T e K juntas.
  - O retorno é o resultado de ...obj1 e ...obj2 - ou seja, a junção dos 2 objetos

 Testando a função:
*/

const person = { name: 'Kauan' };
const details = { age: 18, email: 'kauan@example.com' };

const merged = merge(person, details);

// O TypeScript agora entende que merged tem:
console.log(merged.name);  // OK
console.log(merged.age);   // OK
console.log(merged.email); // OK
