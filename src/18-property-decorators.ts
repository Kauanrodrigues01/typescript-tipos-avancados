export { };

/*
O que é um Property Decorator?

Um decorator de propriedade é uma função que é executada no momento da definição da classe,
quando o TypeScript está criando a estrutura da classe — não durante a execução.

Ele é usado para adicionar metadados ou fazer validações sobre uma propriedade específica da classe.

No entanto, não é possível alterar diretamente o valor da propriedade dentro do decorator,
pois ele atua sobre a definição da propriedade, não sobre a instância em si.

Por exemplo, podemos tornar uma propriedade "readonly" definindo suas características com
Object.defineProperty para que ela não possa ser modificada depois.

🔍 O que acontece aqui?

Quando a classe Product é definida (e não instanciada ainda), o TypeScript chama o decorador ReadOnlyProperty,
passando dois argumentos:

- target: o protótipo da classe (se for decorador de instância).
  Isso é o objeto que contém as propriedades e métodos da classe,
  ou seja, o "molde" que as instâncias usarão.

- propertyKey: o nome da propriedade decorada, no caso "name".

⚠️ Importante: esse decorador por si só não torna realmente a propriedade "readonly" — ele só é chamado
e pode executar código, mas não altera o valor diretamente.

Para torná-la de fato imutável, precisaríamos combinar com Object.defineProperty,
definindo as características da propriedade para impedir alterações.

*/

// Exemplo de decorator que torna uma propriedade readonly
function ReadOnlyProperty(target: any, propertyKey: string) {
  Object.defineProperty(target, propertyKey, {
    writable: false,        // proíbe alteração do valor da propriedade
    configurable: false     // proíbe redefinição da propriedade
  });
}

class Product {
  @ReadOnlyProperty
  name: string = 'TV';
}

const product = new Product();

product.name = 'Radio';  // Tentativa de alteração que não terá efeito (propriedade readonly)
console.log(product.name); // 'TV'
