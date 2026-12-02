export type LoginScreenProps = {
  onLogin: (
    email: string,
    password: string,
    rememberMe: boolean,
  ) => Promise<void>;
  onForgotPassword: (email: string) => Promise<void>;
};
