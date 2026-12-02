export type AuthSession = {
  uid: string;
  email: string;
  username: string;
};

export type SignInCredentials = {
  email: string;
  password: string;
  rememberMe: boolean;
};