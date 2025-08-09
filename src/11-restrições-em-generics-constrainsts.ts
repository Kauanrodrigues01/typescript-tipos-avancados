export { };

/*
1. O problema: generics são abertos demais

Vimos que generics (<T>) permitem que uma função, interface ou type alias aceite qualquer tipo. Mas às vezes isso é muito genérico.

Por exemplo:
*/
function printName<T>(item: T) {
  // Erro: o typescript não sabe se T tem a propriedade name
  // console.log(item.name);
}
/*
Esse código não compila, porque o TypeScript não sabe se o tipo T possui a propriedade name.
*/

/*
2. Resolvendo com restrições: extends
Para garantir que o tipo T tenha a propriedade name, usamos restrições com extends
*/
function printName2<T extends { name: string; }>(item: T) {
  console.log(item.name);
}
// Agora a função só aceita tipos que tenham uma propriedade name do tipo string
printName({ name: "Kauan" }); // OK
printName({ name: "Maria", age: 25 }); // OK, mesmo com propriedades extras


/*
3. extends em generics não significa herança de classe
Em POO, extends é usado para herança entre classes.
Mas aqui em generics, extends é apenas uma forma de dizer que o tipo T deve ter pelo menos as propriedades do tipo base especificado.
*/

// Exemplo: Acessando propriedades de um objeto de forma genérica e segura

function getProperty<T, K extends keyof T>(obj: T, propertyName: K): T[K] {
  return obj[propertyName];
}

/*
Explicação:

- T representa o tipo do objeto (ex: { name: string, age: number, email: string }).
- K representa a chave (propriedade) que queremos acessar no objeto.
- K é restrito com "extends keyof T", ou seja:
  👉 Só pode ser um dos nomes das propriedades de T (ex: 'name', 'age', 'email'...).
- T[K] representa o tipo do valor da propriedade (ex: string, number...).

Essa função garante que:
✅ A propriedade acessada realmente existe no objeto.
✅ O retorno terá o tipo correto correspondente à chave.
✅ Erros de digitação ou chaves inexistentes são detectados em tempo de compilação.


Exemplos de restrições que podem ser aplicadas:
*/

// ===================== GENERICS COM EXTENDS ======================
// O `extends` em Generics permite impor restrições aos tipos aceitos pelo generic.

// 1. Restringir para objetos:
function merge<T extends object, K extends object>(obj1: T, obj2: K): T & K {
  return { ...obj1, ...obj2 };
}
// Aqui garantimos que T e K sejam obrigatoriamente objetos.

// 2. Restringir para tipos primitivos específicos:
function show<T extends string | number>(value: T) {
  console.log(value);
}
// T só pode ser `string` ou `number`

// 3. Restringir para propriedades de um objeto:
function getProperty2<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
// `K` deve ser uma chave existente no tipo `T`

// 4. Restringir para classes:
class Animal {
  name!: string;
}
class Dog extends Animal {
  bark() {
    console.log("woof");
  }
}
function printName3<T extends Animal>(animal: T) {
  console.log(animal.name);
}
// Aqui T deve herdar de Animal (classe base)

// 5. Restringir com interfaces personalizadas:
interface HasId {
  id: number;
}
function findById<T extends HasId>(items: T[], id: number): T | undefined {
  return items.find(item => item.id === id);
}
// Aqui T precisa ter pelo menos a propriedade `id: number`

// 6. Restringir com tipos utilitários (Partial, Pick, etc.):
function updateUser<T extends Partial<{ name: string; age: number }>>(data: T) {
  console.log(data);
}
// `T` precisa conter pelo menos parte do objeto especificado

// 7. Restringir com arrays:
function logArray<T extends any[]>(arr: T): void {
  arr.forEach(item => console.log(item));
}
// Aqui T deve ser um array

// 8. Restringir para funções:
function callFn<T extends (...args: any[]) => any>(fn: T): ReturnType<T> {
  return fn();
}
// Aqui T deve ser uma função com qualquer número de argumentos
