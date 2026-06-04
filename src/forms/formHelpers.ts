import type { ProfileFormValues } from '../types';

export type FormErrors = Partial<Record<keyof ProfileFormValues, string>>;

export const genderOptions = ['Female', 'Male', 'Non-binary', 'Prefer not to say'];

export function zodErrorsToFormErrors(error: { issues: { path: PropertyKey[]; message: string }[] }) {
  return error.issues.reduce<FormErrors>((result, issue) => {
    const field = issue.path[0];

    if (typeof field === 'string' && !(field in result)) {
      return { ...result, [field]: issue.message };
    }

    return result;
  }, {});
}
