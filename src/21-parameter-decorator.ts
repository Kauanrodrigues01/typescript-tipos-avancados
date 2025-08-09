// ===========================
// Parameter Decorator
// ===========================

// Um Parameter Decorator é aplicado diretamente sobre os parâmetros de um método de uma classe.
// Ele é executado no momento da definição da classe (não em tempo de execução do método).
// Serve para adicionar metadados sobre os parâmetros, como por exemplo, registrar logs, 
// coletar informações para validação, injeção de dependências, etc.

// A assinatura do decorator de parâmetro é:
// target: O protótipo da classe no caso de método de instância, ou o construtor no caso de método estático.
// methodName: Nome do método onde o parâmetro está.
// parameterIndex: A posição do parâmetro na lista de argumentos (inicia em 0).

function LogParam(target: Object, methodName: string, parameterIndex: number) {
  console.log(`Parameter in method ${methodName} at position ${parameterIndex}`);
}

// ===========================
// Exemplo de uso
// ===========================

class AuthService {
  // Aqui temos dois decorators aplicados aos parâmetros do método login:
  // - O primeiro (username) está na posição 0
  // - O segundo (password) está na posição 1
  login(@LogParam username: string, @LogParam password: string) {
    // A função login em si não é modificada diretamente.
    // Mas o decorator foi executado no momento da definição da classe.
  }
}

// Ao definir a classe `AuthService`, o console exibirá:
// Parameter in method login at position 0
// Parameter in method login at position 1

// Ou seja, os decorators são aplicados durante a definição da classe, e não na chamada do método.
