import * as Yup from 'yup';
import { Strings } from '@constants';

const passwordValidation = Yup.string()
  .trim()
  .required(Strings.YupError.requirePasswordError)
  .min(6, Strings.YupError.lengthPasswordError);

const emailValidation = Yup.string()
  .trim()
  .required(Strings.YupError.requireEmailError)
  .email(Strings.YupError.invalidEmailError);

export const SigninFormSchema = Yup.object().shape({
  email: Yup.string()
    .trim()
    .required(Strings.YupError.requireFieldError)
    .max(50, Strings.YupError.max50Characters),
  password: Yup.string().trim().required(Strings.YupError.requirePasswordError)
});

export const EmailValidationSchema = Yup.object().shape({
  email: emailValidation
});

export const ResetPasswordSchema = EmailValidationSchema;

export const RegisterFormSchema = Yup.object().shape({
  username: Yup.string()
    .trim()
    .required(Strings.YupError.requiredUsername)
    .max(20, Strings.YupError.max20Characters)
    .matches(/^[a-zA-Z0-9]+$/, Strings.YupError.invalidUsername),
  email: emailValidation,
  password: passwordValidation,
  confirmPassword: Yup.string()
    .required(Strings.YupError.requirePasswordError)
    .when('password', {
      is: (password: string) => (password && password.length > 0 ? true : false),
      then: Yup.string().oneOf([Yup.ref('password')], Strings.YupError.confirmPasswordError)
    })
});
