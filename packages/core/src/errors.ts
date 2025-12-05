export class SonnerError extends Error {
  public code?: string;
  constructor(message: string, code?: string) {
    super(message);
    this.name = 'SonnerError';
    this.code = code;
  }
}

export class RpcError extends SonnerError {
  constructor(message: string) {
    super(message, 'RPC_ERROR');
    this.name = 'RpcError';
  }
}
