import * as Yup from 'yup';

const emailField = Yup.string()
  .trim()
  .email('Enter a valid email address.')
  .required('Enter your email address to continue.');

export const loginSchema = Yup.object({
  email: emailField,
  password: Yup.string().required('Enter your password to continue.'),
});

export const forgotPasswordSchema = Yup.object({
  email: emailField,
});