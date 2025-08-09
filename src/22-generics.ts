interface HttpResponse<T> {
  statusCode: number;
  body?: T;
}

interface HttpRequest<T = any, H = any> {
  url: string;
  method: 'post' | 'get' | 'patch' | 'delete' | 'put';
  body?: T;
  headers?: H;
}

interface HttpClient<T> {
  request: (data: HttpRequest) => Promise<T>;
}

type User = {
  id: number;
  name: string;
  email: string;
};

type UserList = User[];

type UserService = {
  loadAll: () => Promise<HttpResponse<UserList>>;
};

class UserServiceImpl implements UserService {
  constructor(readonly httpClient: HttpClient<HttpResponse<UserList>>) {}

  async loadAll(): Promise<HttpResponse<UserList>> {
    // A url está vazia só para simular, mas poderia ser uma API real
    return await this.httpClient.request({ method: 'get', url: '' });
  }
}

class MockHttpClient implements HttpClient<HttpResponse<UserList>> {
  async request(data: HttpRequest): Promise<HttpResponse<UserList>> {
    const users: UserList = [
      { id: 1, name: 'Kauan', email: 'kauan@email.com' },
      { id: 2, name: 'João', email: 'joao@email.com' },
    ];

    return {
      statusCode: 200,
      body: users,
    };
  }
}

async function main() {
  const mockHttpClient = new MockHttpClient();
  const userService = new UserServiceImpl(mockHttpClient);
  const response = await userService.loadAll();
  console.log(response);
}

main();
