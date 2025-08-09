export { };

/*
Por que user generics com interface e type?

Imagine que você está lidando com dados que mudam de tipo dependendo do contexto (ex: reposta da API com diferentes tipos de dados, ou lista de opções com valores que podem ser string, number, etc.). Criar uma interface ou um type fixo não resolve esse problema com flexibilidade.

É aí que os generics entram
*/

/*
1. Criando interfaces genéricas

Uma interface genérica aceita um tipo como parâmetro para que você possa reutilizá-la com diferentes estruturas

Exemplo: Supondo que todo vez que eu consultas uma API eu vou receber um objeto com { success: boolean; data: ? } só que a data pode variar dependendo do tipo de dado que eu vou buscar, se eu for buscar um usuário a data pode ser um objeto com os campos de User e se eu for buscar um produto data pode ser um objeto com os campos de Product

Utilizaremos os generics para resolver isso
*/
interface ApiResponse<T> {
  success: boolean;
  data: T
}
/*
  - ApiResponse<T> é uma interface genérica com um tipo T.
  - A propriedade data será do tipo T, ou seja, o tipo que você informar ao usar a interface.
  - success sempre será um boolean.
*/

// Usando ApiResponse para buscar um User
type User = {
  id: number;
  name: string;
  email: string;
}

function getUser(id: number): ApiResponse<User> {
  console.log('Buscando user com ID: ' + id);
  return {
    success: true,
    data: { // data tem que ser um objeto com as mesmas propriedades de User, pois ApiResponse<User>, então data é do tipo T que no caso é User aqui
      id: id,
      name: 'Kauan',
      email: 'kauanrl09@gmail.com'
    }
  }
}

const response = getUser(5)
const user = response.data
console.log(user);


// Usando ApiResponse para buscar um Product
type Product = {
  id: number;
  titulo: string;
  descricao: string;
  preco: number;
  user_id: number;
}

function getProduct(id: number): ApiResponse<Product> {
  console.log('Buscando product com ID: ' + id);
  return {
    success: true,
    data: {
      id: id,
      titulo: 'KeyBoard',
      descricao: 'Muito legal',
      preco: 160.50,
      user_id: 5
    }
  }
}

const response2 = getProduct(5);
const product = response2.data;
console.log(product);

/*
2. Generics também podem ser usadas com type, é quase a mesma coisa de usar com interfaces:
*/
type Option<T> = {
  label: string;
  value: T;
};

// Option com string
const option1: Option<string> = {
  label: "Nome",
  value: "Kauan"
};

// Option com number
const option2: Option<number> = {
  label: "Idade",
  value: 18
};

// Option com boolean
const option3: Option<boolean> = {
  label: "Está ativo?",
  value: true
};


/*
3. Aplicações práticas com objetos genéricos

Essas estruturas genéricas são extremamente úteis em contextos reais, como:
  - Respostas de API (ApiResponse<T>)
  - Itens de dropdown/select (Option<T>)
  - Formulários dinâmicos
  - Componentes reutilizáveis em frameworks como React
Você cria um modelo uma única vez e pode usá-lo para qualquer tipo de dado.
*/