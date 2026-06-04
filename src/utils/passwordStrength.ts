import type { PasswordStrength } from '../types';

export function getPasswordStrength(password: string): PasswordStrength {
  return Array.from(password).reduce<PasswordStrength>(
    (result, character) => ({
      hasNumber: result.hasNumber || (character >= '0' && character <= '9'),
      hasUppercase:
        result.hasUppercase ||
        (character >= 'A' && character <= 'Z'),
      hasLowercase:
        result.hasLowercase ||
        (character >= 'a' && character <= 'z'),
      hasSpecial:
        result.hasSpecial ||
        !(
          (character >= '0' && character <= '9') ||
          (character >= 'A' && character <= 'Z') ||
          (character >= 'a' && character <= 'z')
        ),
    }),
    {
      hasNumber: false,
      hasUppercase: false,
      hasLowercase: false,
      hasSpecial: false,
    }
  );
}

export function strengthLabels(strength: PasswordStrength) {
  return [
    { label: '1 number', passed: strength.hasNumber },
    { label: '1 uppercase', passed: strength.hasUppercase },
    { label: '1 lowercase', passed: strength.hasLowercase },
    { label: '1 special character', passed: strength.hasSpecial },
  ];
}
