export { };

// 📌 Utility Types mais usados no TypeScript:

// Partial<T> - Torna todas as propriedades de T opcionais.
type PartialExample = Partial<{ name: string; age: number }>;

// Required<T> - Torna todas as propriedades de T obrigatórias.
type RequiredExample = Required<{ name?: string; age?: number }>;

// Readonly<T> - Torna todas as propriedades de T somente leitura (readonly).
type ReadonlyExample = Readonly<{ name: string; age: number }>;

// Pick<T, K> - Cria um tipo com um subconjunto das propriedades de T.
type PickExample = Pick<{ name: string; age: number; email: string }, 'name' | 'email'>;

// Omit<T, K> - Cria um tipo com todas as propriedades de T, exceto as K.
type OmitExample = Omit<{ name: string; age: number; email: string }, 'email'>;

// Record<K, T> - Cria um tipo com as chaves K mapeadas para os valores do tipo T.
type RecordExample = Record<'id' | 'username', string>;

// Exclude<T, U> - Exclui de T os tipos que estão em U.
type ExcludeExample = Exclude<'a' | 'b' | 'c', 'a'>; // Resultado: 'b' | 'c'

// Extract<T, U> - Extrai de T os tipos que também estão em U.
type ExtractExample = Extract<'a' | 'b' | 'c', 'a' | 'd'>; // Resultado: 'a'

// NonNullable<T> - Remove null e undefined de um tipo.
type NonNullableExample = NonNullable<string | null | undefined>; // Resultado: string

// ReturnType<T> - Obtém o tipo de retorno de uma função.
function exampleFunction(): number {
  return 42;
}
type ReturnTypeExample = ReturnType<typeof exampleFunction>; // Resultado: number

// Parameters<T> - Obtém os tipos dos parâmetros de uma função como tupla.
function greet(name: string, age: number): void {}
type ParametersExample = Parameters<typeof greet>; // Resultado: [string, number]

// ConstructorParameters<T> - Tipos dos parâmetros do construtor.
class Person {
  constructor(name: string, age: number) {}
}
type ConstructorParametersExample = ConstructorParameters<typeof Person>; // Resultado: [string, number]

// InstanceType<T> - Tipo da instância retornada por um construtor.
type InstanceTypeExample = InstanceType<typeof Person>; // Resultado: Person
