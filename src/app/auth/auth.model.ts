export interface LoginResponse {
  message: string;
  token: string;
  user: {
    name: string;
    email: string;
  };
}
