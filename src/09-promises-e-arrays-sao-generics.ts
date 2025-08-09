export { };
/*
1. Arrays são generics

Em TypeScript, um array é uma coleção de elementos de um tipo específico. Para isso, o array é representado por um tipo genérico Array<T>, onde T é o tipo dos elementos do array.

Exemplo usando Array<T>
*/
const numbers: Array<number> = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const strings: Array<string> = ['a', 'b', 'c', 'd', 'e']
/*
Array<number> significa "array de números".
Array<string> significa "array de strings".

Equivalência com notação de colchetes:
*/
const numbers2: number[] = [10, 20, 30];
const strings2: string[] = ["x", "y", "z"];
// number[] é exatamente a mesma coisa que Array<number>.
// string[] é igual a Array<string>.


/*
2. Promises são generics

Assim como arrays, as Promises em TypeScript tembém são genéricas. A interface Promise<T> dfine que, quando a promise for resolvida (resolve), ela vai retornar um valor do tipo T

Exemplo:
*/
function getData(): Promise<string> {
  return Promise.resolve('Hello')
}
/*
Promise<string> indica que essa Promise, quando resolvida, retornará uma string.
O T genérico é usado para dizer qual tipo a Promise vai entregar.
*/
function getNumber(): Promise<number> {
  return Promise.resolve(42);
}


/*
3. O papel do tipo genérico T
Tanto em Array<T> quanto em Promise<T>, o tipo genérico T indica qual o tipo dos elementos (no caso do array) ou qual o tipo do valor resolvido (no caso da promise).

Isso trás muitos benefícios:
  - Segurança de tipo, evitando erros de acesso a dados errados.
  - Flexibilidade para trabalhar com qualquer tipo.
  - Autocompletar e documentação melhorada no editor
*/

