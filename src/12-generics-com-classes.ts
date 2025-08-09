export { };

/*
1. O que é uma pilha (stack)?
A pilha é uma estrutura de dados do tipo LIFO (Last in, First Out), ou seja:
  - push: empilhar (inserir no topo)
  - pop: desempilhar (remover do topo)

2. Criando uma classe genérica Stack<T>
*/

class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }
}

/*
3. Explicando o generic <T>
  - O <T> torna a classe genérica.
  - Todos os métodos da classe usam o tipo T
  - Quando a pilha for instanciada, T será substituído pelo tipo desejado (ex: number, string, etc.)
  - Isso garante tipagem segura: só entra e sai da pilha o tipo correto
*/

/*
4. Usando a pilha com diferentes tipos
*/
const numberStack = new Stack<number>();
numberStack.push(10);
numberStack.push(20);
console.log(numberStack.pop()); // 20
console.log(numberStack.pop()); // 10
// numberStack.push('Hello')  // ❌ Erro: só aceita number que é o tipo T

const stringStack = new Stack<string>();
stringStack.push("a");
stringStack.push("b");
console.log(stringStack.pop()); // "b"
console.log(stringStack.pop()); // "a"
// stringStack.push(10)  // ❌ Erro: só aceita string que é o tipo T


/*
Exemplo Prático: MemoryRepository<T>
Classe genérica que atua como um repositório em memória.
Aceita qualquer tipo T, desde que tenha a propriedade obrigatória 'id: number'.
*/

class MemoryRepository<T extends { id: number }> {  // extends ... - obriga o T a ter no mínimo a propriedade id
  // Armazena os itens do tipo T em um array privado
  private items: T[] = [];

  // Adiciona um item ao repositório
  add(item: T): void {
    this.items.push(item);
  }

  // Busca um item pelo seu ID
  getById(id: number): T | undefined {
    return this.items.find(item => item.id === id);
  }

  // Remove um item com base no ID
  removeById(id: number): void {
    this.items = this.items.filter(item => item.id !== id);
  }

  // Retorna todos os itens do repositório
  getAll(): T[] {
    return this.items;
  }
}

// Exemplo de uso com usuários

type User = {
  id: number;
  name: string;
  email: string;
};

const userRepo = new MemoryRepository<User>();

userRepo.add({ id: 1, name: "Kauan", email: "kauan@email.com" });
userRepo.add({ id: 2, name: "João", email: "joao@email.com" });

console.log(userRepo.getById(1)); // → { id: 1, name: 'Kauan', email: 'kauan@email.com' }
userRepo.removeById(1);
console.log(userRepo.getAll());   // → [{ id: 2, name: 'João', email: 'joao@email.com' }]

// Exemplo de uso com produtos

type Product = {
  id: number;
  name: string;
  price: number;
};

const productRepo = new MemoryRepository<Product>();

productRepo.add({ id: 1, name: "Notebook", price: 3500 });
productRepo.add({ id: 2, name: "Mouse", price: 80 });

console.log(productRepo.getAll()); // → lista de produtos
