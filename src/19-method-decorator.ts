export { };

/*
O que é um Method Decorator?

Um decorator de método é uma função que é aplicada sobre um método da classe.

Ele recebe três argumentos:
- target: o protótipo da classe (para métodos de instância) ou o construtor (para métodos estáticos).
- propertyKey: o nome do método que está sendo decorado.
- descriptor: o descriptor da propriedade do método, que contém informações sobre o método, incluindo a função original (value).

O method decorator pode:
- Interceptar a chamada do método original.
- Alterar o comportamento do método.
- Adicionar lógica antes ou depois da execução original.

🔍 Exemplo explicado:

Na função Log, o decorator armazena o método original na variável `original`.
Depois, sobrescreve o método no descriptor com uma nova função que:

1. Loga no console o nome do método e os argumentos com que foi chamado.
2. Executa o método original usando `apply` para preservar o contexto (`this`) e os argumentos.
3. Retorna o resultado da execução original.

Dessa forma, toda vez que o método sum for chamado, o log será exibido no console.

*/

// Exemplo de Method Decorator que loga chamadas
function Log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value; // método original

  descriptor.value = function (...args: any[]) {
    console.log(`Calling ${propertyKey} with`, args);
    return original.apply(this, args); // chama o método original com o contexto correto
  };
}

class MathService {
  @Log
  sum(a: number, b: number) {
    return a + b;
  }
}

const math = new MathService();
console.log(math.sum(2, 3)); // Log: Calling sum with [2,3]  -> Resultado: 5
