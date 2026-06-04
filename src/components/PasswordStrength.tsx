import { getPasswordStrength, strengthLabels } from '../utils/passwordStrength';

type PasswordStrengthProps = {
  password: string;
};

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const strength = getPasswordStrength(password);

  return (
    <div className="strength" aria-label="Password strength">
      {strengthLabels(strength).map((item) => (
        <span key={item.label} className={item.passed ? 'passed' : ''}>
          {item.passed ? '✓' : '○'} {item.label}
        </span>
      ))}
    </div>
  );
}
