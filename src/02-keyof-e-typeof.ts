export { };


/*
keyof é um operador de tipos do TypeScript, não um mecanismo de execução como os Type Guards.

Ele serve para criar um tipo literal de união com as chaves de um tipo ou interface.

keyof é um operador de tipo do TypeScript — ou seja, ele só existe em tempo de compilação, e não pode ser usado diretamente no console.log, pois não existe em tempo de execução (JavaScript puro).

Então keyof é usado em tempo de compilação, enquanto Type Guards agem em tempo de execução.
*/
interface User {
  id: number;
  name: string;
  email: string;
}

type UserKeys = keyof User; // "id" | "name" | "email"
