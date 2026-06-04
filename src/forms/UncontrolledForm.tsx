import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { PasswordStrength } from '../components/PasswordStrength';
import { useFormsStore } from '../store/formsStore';
import type { ProfileFormValues } from '../types';
import { fileToBase64, validateImageFile } from '../utils/image';
import { createProfileSchema } from '../utils/validation';
import {
  genderOptions,
  type FormErrors,
  zodErrorsToFormErrors,
} from './formHelpers';

type FormProps = {
  onSuccess: (id: string) => void;
};

export function UncontrolledForm({ onSuccess }: FormProps) {
  const countries = useFormsStore((state) => state.countries);
  const addSubmission = useFormsStore((state) => state.addSubmission);
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [imageBase64, setImageBase64] = useState('');
  const [password, setPassword] = useState('');

  async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    const errorMessage = validateImageFile(file);

    if (errorMessage || !file) {
      setImageBase64('');
      setErrors((currentErrors) => ({
        ...currentErrors,
        imageBase64: errorMessage,
      }));
      return;
    }

    setImageBase64(await fileToBase64(file));
    setErrors((currentErrors) => ({ ...currentErrors, imageBase64: '' }));
  }

  function getValues(form: HTMLFormElement): ProfileFormValues {
    const formData = new FormData(form);

    return {
      name: String(formData.get('name') ?? ''),
      age: Number(formData.get('age')),
      email: String(formData.get('email') ?? ''),
      gender: String(formData.get('gender') ?? ''),
      terms: formData.get('terms') === 'on',
      imageBase64,
      password: String(formData.get('password') ?? ''),
      confirmPassword: String(formData.get('confirmPassword') ?? ''),
      country: String(formData.get('country') ?? ''),
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = createProfileSchema(countries).safeParse(
      getValues(event.currentTarget)
    );

    if (!result.success) {
      setErrors(zodErrorsToFormErrors(result.error));
      return;
    }

    const submission = addSubmission('uncontrolled', result.data);
    formRef.current?.reset();
    setErrors({});
    setImageBase64('');
    setPassword('');
    onSuccess(submission.id);
  }

  return (
    <form ref={formRef} className="profile-form" noValidate onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="uc-name">Name</label>
        <input id="uc-name" name="name" />
        <p className="error-slot">{errors.name}</p>
      </div>

      <div className="field">
        <label htmlFor="uc-age">Age</label>
        <input id="uc-age" name="age" type="number" />
        <p className="error-slot">{errors.age}</p>
      </div>

      <div className="field">
        <label htmlFor="uc-email">Email</label>
        <input id="uc-email" name="email" type="email" />
        <p className="error-slot">{errors.email}</p>
      </div>

      <div className="field">
        <label htmlFor="uc-gender">Gender</label>
        <select id="uc-gender" name="gender">
          <option value="">Select gender</option>
          {genderOptions.map((gender) => (
            <option key={gender} value={gender}>
              {gender}
            </option>
          ))}
        </select>
        <p className="error-slot">{errors.gender}</p>
      </div>

      <div className="field">
        <label htmlFor="uc-image">Image</label>
        <input
          id="uc-image"
          name="image"
          type="file"
          accept="image/png,image/jpeg"
          onChange={handleImageChange}
        />
        <p className="error-slot">{errors.imageBase64}</p>
      </div>

      <div className="field">
        <label htmlFor="uc-password">Password</label>
        <input
          id="uc-password"
          name="password"
          type="password"
          onChange={(event) => setPassword(event.target.value)}
        />
        <PasswordStrength password={password} />
        <p className="error-slot">{errors.password}</p>
      </div>

      <div className="field">
        <label htmlFor="uc-confirm-password">Confirm password</label>
        <input id="uc-confirm-password" name="confirmPassword" type="password" />
        <p className="error-slot">{errors.confirmPassword}</p>
      </div>

      <div className="field">
        <label htmlFor="uc-country">Country</label>
        <input id="uc-country" name="country" list="uc-countries" />
        <datalist id="uc-countries">
          {countries.map((country) => (
            <option key={country} value={country} />
          ))}
        </datalist>
        <p className="error-slot">{errors.country}</p>
      </div>

      <div className="field checkbox-field">
        <input id="uc-terms" name="terms" type="checkbox" />
        <label htmlFor="uc-terms">Accept Terms and Conditions</label>
        <p className="error-slot">{errors.terms}</p>
      </div>

      <button type="submit">Submit uncontrolled form</button>
    </form>
  );
}
