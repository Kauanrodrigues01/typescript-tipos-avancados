export { };

/*
O que é um Class Decorator?

Um decorador de classe é uma função especial que é executada no momento em que a classe é declarada, ou seja, antes mesmo de qualquer instância dela ser criada.

Ela pode:
  - Ler informações da classe (como seu nome).
  - Modificar ou até substituir o construtor da classe.
  - Estender funcionalidades (ex: Logging, validações e etc...)
*/
  
function Logger(constructor: Function) {
  console.log(`Class created: ${constructor.name}`); // Constructor.name retorna User
}

@Logger
class User {
  constructor(public userNmae: string, public email: string) {}
}
/*
  - A função Logger é definida para ser um decorator. Ela recebe como argumento o construtor da classe decorada.
  - Quando a classe User é carregada (não quando é instânciada), o TypeScript executa o decorator @Logger(User).
  - O console.log imprime o nome da classe
  ⚠️ Importante: isso acontece somente uma vez, no momento em que o código é interpretado, e não toda vez que você cria um new User().
*/
