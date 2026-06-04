export type FormKind = 'uncontrolled' | 'react-hook-form';

export type PasswordStrength = {
  hasNumber: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasSpecial: boolean;
};

export type ProfileSubmission = {
  id: string;
  source: FormKind;
  name: string;
  age: number;
  email: string;
  gender: string;
  terms: boolean;
  imageBase64: string;
  password: string;
  confirmPassword: string;
  country: string;
  createdAt: number;
};

export type ProfileFormValues = Omit<ProfileSubmission, 'id' | 'source' | 'createdAt'>;
