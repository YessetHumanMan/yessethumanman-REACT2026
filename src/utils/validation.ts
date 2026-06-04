import { z } from 'zod';

function isValidEmail(value: string) {
  const parts = value.split('@');

  if (parts.length !== 2) {
    return false;
  }

  const [localPart, domain] = parts;

  return Boolean(localPart) && Boolean(domain) && domain.includes('.');
}

export function createProfileSchema(countries: string[]) {
  return z
    .object({
      name: z
        .string()
        .trim()
        .min(1, 'Name is required')
        .refine((value) => value[0] === value[0]?.toUpperCase(), {
          message: 'Name must start with an uppercase letter',
        }),
      age: z
        .number({ error: 'Age must be a number' })
        .int('Age must be a whole number')
        .min(0, 'Age cannot be negative'),
      email: z
        .string()
        .trim()
        .min(1, 'Email is required')
        .refine(isValidEmail, 'Email must contain one @ and a dotted domain'),
      gender: z.string().min(1, 'Gender is required'),
      terms: z.boolean().refine((value) => value, {
        message: 'Terms and Conditions must be accepted',
      }),
      imageBase64: z.string().min(1, 'Valid image is required'),
      password: z.string().min(1, 'Password is required'),
      confirmPassword: z.string().min(1, 'Confirm password is required'),
      country: z
        .string()
        .min(1, 'Country is required')
        .refine((value) => countries.includes(value), {
          message: 'Country must be selected from the list',
        }),
    })
    .refine((values) => values.password === values.confirmPassword, {
      path: ['confirmPassword'],
      message: 'Passwords must match',
    });
}

export type ProfileSchema = ReturnType<typeof createProfileSchema>;
