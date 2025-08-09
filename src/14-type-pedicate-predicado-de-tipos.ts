export { };

/*
O que é um Type Predicate?
Um type pedicate é uma função que permite que o TypeScript entender melhor o tipo de uma variável após uma verificação condicional.
*/
function isString(value: unknown): value is string{
  return typeof value === 'string';  
}
// essa função tem que retornar um boolean, mas informa ao compilador que, se retornar true, então "value" pode ser tratado como sendo do tipo string

// USO:
const value: unknown = "Hello TypeScript";

if (isString(value)) {
  // Aqui, o TypeScript sabe que value é string
  console.log(value.toUpperCase());
}

/*
Sem um type predicate, o TypeScript não saberia inferir o tipo após uma verificação com typeof, instanceof, etc., quando usado de forma genérica.
*/

/*
Com generics:
*/

function isArrayOfType<T>(
  array: unknown[],
  predicate: (item: unknown) => item is T
) {
  // A função `isArrayOfType` recebe um array de elementos desconhecidos (unknown[]) e uma função "predicate"
  // que diz se um item é do tipo T (usando Type Predicate: item is T).

  // O método `every` percorre todos os itens do array e verifica se todos satisfazem a condição definida pela função "predicate".
  // Ou seja, retorna true se TODOS os elementos forem do tipo T (segundo o predicate).

  return array.every(predicate);
}

const values: unknown[] = ['a', 'b', 'c'];
const result = isArrayOfType<string>(values, isString);
console.log(result); // true
