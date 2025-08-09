export { };

// Definição da interface User com três propriedades:
// - id: número
// - name: string
// - email: string
interface User {
  id: number;
  name: string;
  email: string;
}

// Explicação do TypeScript Generics usados na função:
// <T, K extends keyof T>
// - T é um tipo genérico que representa o tipo do objeto que será passado (ex: User).
// - K é outro tipo genérico que representa as chaves do objeto T.
//   A cláusula "extends keyof T" significa que K só pode ser uma das chaves existentes em T.
//   
// Para que serve?
// - Garante que a função é genérica e funciona com qualquer tipo de objeto (não só User).
// - Restringe o segundo parâmetro para que seja uma chave válida do objeto passado.
// - Permite que o TypeScript saiba o tipo exato do valor retornado da propriedade,
//   por isso, ao chamar getPropertyType(user, "name"), o retorno é inferido como string.
//
// Sem generics, TypeScript não saberia o tipo de retorno correto e trataria tudo como 'any',
// o que perde a segurança de tipos e autocomplete nas IDEs.

function getPropertyType<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Criando um objeto do tipo User
const user: User = {
  id: 1,
  name: "Kauan",
  email: "kauan@example.com",
};

// Aqui o TypeScript sabe que userName é do tipo string,
// porque "name" é uma chave do User cuja propriedade é string
const userName = getPropertyType(user, "name"); // Inferido como string

// Aqui userEmail também é string
const userEmail = getPropertyType(user, "email"); // Inferido como string

// Aqui userId é do tipo number
const userId = getPropertyType(user, "id"); // Inferido como number

// Imprimindo os valores no console
console.log(userName, userEmail, userId);
// Saída esperada: Kauan kauan@example.com 1
