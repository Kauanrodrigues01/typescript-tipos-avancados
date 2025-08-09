export { };
  
/*
Operador de Coalescência Nula (??) - Nullish Coalescing

Esse operador permite definir um valor padrão apenas se o valor original for null ou undefined.
*/

const input = null;

const value = input ?? 'Default Value';

console.log(value);

// ele é diferente dos operadores || e &&, que são de short-circut

// pode usar ele junto com o optional chaining

type User = {
  name: string;
  address?: {
    street?: string;
    number?: number
  }
}

const user: User = {
  name: 'kauan'
}

const street = user.address?.street ?? 'Rua não informada';
console.log(street);