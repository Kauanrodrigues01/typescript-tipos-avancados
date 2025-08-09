export { };

// Accessor Decorator
// ==================
// Esse tipo de decorator é aplicado a métodos do tipo getter ou setter
// Ele permite interceptar o acesso ou atribuição de valores a propriedades,
// sendo útil, por exemplo, para logging, validação ou controle de acesso.

// Definindo o decorator para um accessor
function LogAccessor(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  // Esse log será exibido no momento em que o decorator for aplicado,
  // ou seja, na definição da classe, e não quando o getter/setter for chamado.
  console.log(`Accessor for property "${propertyKey}" decorado.`);
}

// Exemplo de classe utilizando o Accessor Decorator
class Person {
  // Propriedade privada interna usada como armazenamento do valor
  private _age = 0;

  // Getter da propriedade "age", com o decorator aplicado
  @LogAccessor
  get age() {
    return this._age;
  }

  // Setter da propriedade "age", sem decorator, mas poderia ter também
  set age(value: number) {
    this._age = value;
  }
}

// Testando a classe
const person = new Person();

// O decorator não intercepta a chamada do getter em tempo de execução,
// pois nosso decorator atual apenas exibe um log na definição.
// Ainda assim, conseguimos usar normalmente o getter e setter:
person.age = 25;
console.log(person.age); // 25
