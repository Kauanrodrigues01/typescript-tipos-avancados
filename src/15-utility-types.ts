export { };

/*
O que são Utility Types?

São tipos genéricos nativos do TypeScript que ajudam a transformar ou derivar novos tipos baseados em tipos existentes.

Eles usam generics por baixo dos panos e facilitam operações como: tornar propriedades opcionais, extrair apenas algumas propriedades, mapear tipos e etc.
*/

/*
1. Patial<T>
Torna todas as propriedades opcionais de um tipo.
*/
interface User {
  id: number;
  name: string;
  email: string;
}

function updateUser(id: number, data: Partial<User>) {
  // data pode ter qualquer subconjunto das propriedades de User
  // Sem o Partial, data precisaria ter no mínimo todas as propriedades exigidas por User
  // Com o Partial ele pode passar apenas o name ou apenas o email
  console.log(`Atualizando usuário ${id}`, data);
}

updateUser(1, { name: "Alice" });
updateUser(2, { email: "bob@example.com" });
/*
Como funciona internamente?

type Partial<T> = {
  [P in keyof T]?: T[P];
}

Cada propriedade de T é percorrida ([P in keyof T]) e marcada como opcional (?:) e seta novamente o tipo usando T[P]
*/


/*
2. Pick<T, K>
Seleciona um subconjunto de propriedades de um tipo T, especificadas por K
*/
type PublicUser = Pick<User, 'id' | 'name'> // Public User vai conter apenas id e name
/*
Como funciona internamente?

type Pick<T, K extends keyof T> = {
  [P in K]: T[P];
}

K é uma chave de T, e o resultado é um novo tipo só com essas chaves. K só pode ter o valor das chaves de T
*/


/*
3. Record<K, T>
Cria um tipo cujo conjunto de chaves é K e o tipo de valor é T
📌 Record é útil para mapear enums, strings literais ou tipos específicos para um tipo de dado comum.
*/
type Role = 'admin' | 'editor' | 'viewer';

const permissions: Record<Role, boolean> = {
  // admin: 'pode',  // erro: os campos admin, editor e viewer só aceitam boolean que foi definido no Record
  admin: false,
  editor: false,
  viewer: true
}

type Points = Record<1 | 2 | 3, string>;
// equivalente a:
// {
//   1: string;
//   2: string;
//   3: string;
// };
/*
Como funciona internamente?

type Record<K extends keyof any, T> = {
  [P in K]: T;
}

// keyof any = string | number | symbol
É um alias interno do TypeScript
Ou seja, os únicos tipos permitidos como chaves em objetos JS.
Então, você só pode usar tipos como:
string, number, symbol ou literais desses tipos
*/