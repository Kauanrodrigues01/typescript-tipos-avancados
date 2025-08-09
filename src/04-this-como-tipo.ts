export { };

// Aula completa sobre o uso de 'this' como tipo em TypeScript

// 1. O que significa usar 'this' como tipo?
//
// Em métodos dentro de classes ou objetos, 'this' como tipo representa o tipo da própria
// instância atual. Isso é útil para:
// - Garantir que métodos que retornam 'this' mantenham o tipo exato da instância, mesmo
//   em classes derivadas (herança).
// - Criar métodos que suportem encadeamento (method chaining) sem perder a tipagem correta.
// - Ter uma tipagem segura em classes ou objetos complexos.

// ------------------------------------------------------
// 2. Exemplo sem usar 'this' como tipo (problema comum)

class Person {
  name: string = "";

  // Método que retorna a classe base Person
  setName(name: string): Person {
    this.name = name;
    return this;
  }
}

class Employee extends Person {
  salary: number = 0;

  // Método que retorna a subclasse Employee
  setSalary(salary: number): Employee {
    this.salary = salary;
    return this;
  }
}

const e = new Employee();
const r = e.setName("Kauan"); 

// Aqui, o tipo de r é Person (o retorno declarado de setName),
// mas na verdade o objeto é uma instância de Employee.
// Isso pode causar perda de métodos específicos da subclasse.


// ------------------------------------------------------
// 3. Como usar 'this' como tipo para resolver o problema

class PersonWithThis {
  name: string = "";

  // Retorna o tipo da instância atual (pode ser PersonWithThis ou subclasses)
  setName(name: string): this {
    this.name = name;
    return this;
  }
}

class EmployeeWithThis extends PersonWithThis {
  salary: number = 0;

  setSalary(salary: number): this {
    this.salary = salary;
    return this;
  }
}

const e2 = new EmployeeWithThis();
const r2 = e2.setName("Kauan");

// Agora, o tipo de r2 é EmployeeWithThis, mantendo os métodos da subclasse!
r2.setSalary(5000); // OK, sem erros pois r2 tem tipo correto


// ------------------------------------------------------
// 4. 'this' como tipo para encadeamento de métodos (method chaining)

const e3 = new EmployeeWithThis();

e3.setName("Kauan")
  .setSalary(5000); // Encadeando métodos sem perder tipagem


// ------------------------------------------------------
// 5. Exemplo prático completo com comentários detalhados

class Builder {
  private result: string = "";

  // Método que retorna 'this' para permitir encadeamento
  append(text: string): this {
    this.result += text;
    return this;
  }

  // Método que retorna o resultado final
  getResult(): string {
    return this.result;
  }
}

class HtmlBuilder extends Builder {
  // Método que adiciona tags HTML e retorna 'this' para encadeamento
  addTag(tag: string, content: string): this {
    this.append(`<${tag}>${content}</${tag}>`);
    return this;
  }
}

const html = new HtmlBuilder();

// Podemos encadear métodos graças ao retorno do tipo 'this'
const output = html.append("Hello, ")
                   .addTag("b", "World!")
                   .getResult();

console.log(output); // Saída: Hello, <b>World!</b>

// ------------------------------------------------------
// Análise final:
//
// - O uso de 'this' como tipo em métodos permite que o TypeScript
//   entenda que o retorno é do tipo da instância real, preservando
//   métodos das subclasses.
// - Isso possibilita encadeamento de métodos (fluent API) sem perder segurança de tipos.
// - Muito útil para padrões como Builder, Fluent Interfaces, e para evitar bugs com tipos incorretos.
