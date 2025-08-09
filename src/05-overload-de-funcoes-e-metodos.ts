export { };

/*
O que é Overload?

Overload (sobrecarga) é quando você define várias formas diferentes de chamar a mesma função, usando diferentes combinações de parâmetros (tipos ou quantidades), mas a implementação é única.

Você tem uma função só, mas ele pode aceitar argumentos diferentes e retornar tipos diferentes dependendo do que foi passado.
*/

// Exemplo de função com várias assinaturas:
function getData(id: number): string;
function getData(id: string): object;


function getData(id: number | string): any {
  if (typeof id === "number") {
    return "Usuário com ID numérico";
  } else {
    return { name: "Usuário com ID string" };
  }
}

const a = getData(5);
const b = getData("abc");

/*
Observe que: passando o mouse sobre a variável "a" ela é do tipo string porque a primeira assinatura "disse" que o getData quando receber um number vai retornar uma string

E a variável "b" é do tipo object, porque a segunda assinatura "disse" que quando o getData receber uma string ele vai retornar um object

O overload só é útil quando você tem um retorno diferente dependendo o tipo do parâmetro que vai receber. EX: Se o parâmetro da função é number retorna booleano, se o parametro é string retorna number. Aí o overload das funções seria útil, porque ele diria ao typescript qual o valor da variável e o vscode tambem vai saber e não vai ficar any.

No exemplo acima tente apagar as assinaturaras e passar o mouse por cima das variáveis e verá que elas ficam como any.
*/