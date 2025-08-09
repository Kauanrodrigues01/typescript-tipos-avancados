export { };

/*
Encadeamento Opcional (?.) - Optional Chaining

O encadeamento opcional permite acessar propriedades aninhadas de objetos sem causar erro caso alguma propriedade intermediária seja null ou undefined
*/

// Sem ?.

const user = {
  name: 'Kauan',
  address: {
    city: 'Fortaleza'
  }
}
console.log(user.address.city);

const userWithoutAddress = {
  name: 'João'
}
// console.log(userWithoutAddress.address.city);  // ❌ Error

const userWithOptional: {
  name: string;
  address?: {
    city?: string;
  }
} = {
  name: 'Kauan'  // não foi passado o address, ent é undenined
}

// Usando encadeamento opcional para acessar propriedades aninhadas com segurança
console.log(userWithOptional.address?.city); // só pega o city se address for diferente de null ou undenided