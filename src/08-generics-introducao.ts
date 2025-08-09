export { };

/*
1. Problema da repetição de código para tipos diferentes
Imagine que você precisa criar funções que recebem um valor e retornam esse mesmo valor,
mas para tipos diferentes, por exemplo, para number e para string.

Sem generics, você faria assim:
*/
function identityNumber(value: number): number {
  return value;
}

function identityString(value: string): string {
  return value;
}
/*
O problema aqui é a repetição de código: a lógica é exatamente a mesma, só muda o tipo.
Se precisar para outros tipos, teria que criar novas funções para cada um.

Nesse caso específico poderia ser resolvido com overload de funções, mas existem casos que não dá,
então vamos aprender Generics.
*/

/*
2. O que são Generics?

Generics são uma forma de criar funções, classes ou tipos que funcionam para qualquer tipo,
permitindo escrever código que pode ser reutilizado para vários tipos diferentes,
mantendo a segurança da tipagem.

Em TypeScript, isso é feito usando um tipo genérico que é um parâmetro,
normalmente chamado de T (mas pode ser qualquer letra ou nome).
*/

/*
3. Função genérica usando o tipo T

Veja um exemplo simples de função genérica que recebe um parâmetro do tipo T
e retorna um valor do mesmo tipo T:
*/

function identity<T>(value: T): T {
  return value;
}
/*
  - <T> declara que a função usa um tipo genérico chamado T.
  - value: T significa que o parâmetro value é do tipo T.
  - A função retorna um valor do tipo T.

Isso significa que a função identity pode ser usada com qualquer tipo que quisermos.
*/

/*
4. Como chamar a função genérica?

O TypeScript pode inferir o tipo automaticamente baseado no valor que passamos,
ou podemos informar explicitamente o tipo.
*/

// Inferência automática de tipos
const num = identity(123);    // T inferido como literal type 123, passe o mouse por cima da variável e da função para ver
const str = identity('hello'); // T inferido como literal type "hello"
const bool = identity(true);    // T inferido como literal type true

// Tipo explícito informado pelo programador
const num2 = identity<number>(123);     // num2 é do tipo number, passe o mouse por cima da variável e da função para ver
const str2 = identity<string>("hello"); // str2 é do tipo string
const bool2 = identity<boolean>(true);  // bool2 é do tipo boolean

/*
5. Vantagens dos Generics

- Reutilização de código: Escrevemos uma função que serve para qualquer tipo.
- Tipagem segura: O TypeScript garante que o tipo retornado é o mesmo que foi passado.
- Flexibilidade: Podemos usar a mesma função para qualquer tipo sem repetir código.
- Inferência de tipos: Podemos deixar o TypeScript descobrir o tipo para simplificar o código.
*/
