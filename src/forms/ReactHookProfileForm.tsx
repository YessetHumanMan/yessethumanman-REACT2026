import { zodResolver } from '@hookform/resolvers/zod';
import { useState, type ChangeEvent } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { PasswordStrength } from '../components/PasswordStrength';
import { useFormsStore } from '../store/formsStore';
import type { ProfileFormValues } from '../types';
import { fileToBase64, validateImageFile } from '../utils/image';
import { createProfileSchema } from '../utils/validation';
import { genderOptions } from './formHelpers';

type FormProps = {
  onSuccess: (id: string) => void;
};

const defaultValues: ProfileFormValues = {
  name: '',
  age: 0,
  email: '',
  gender: '',
  terms: false,
  imageBase64: '',
  password: '',
  confirmPassword: '',
  country: '',
};

export function ReactHookProfileForm({ onSuccess }: FormProps) {
  const countries = useFormsStore((state) => state.countries);
  const addSubmission = useFormsStore((state) => state.addSubmission);
  const [imageError, setImageError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors, isValid },
  } = useForm<ProfileFormValues>({
    defaultValues,
    mode: 'onChange',
    resolver: zodResolver(createProfileSchema(countries)),
  });

  const password = useWatch({ control, name: 'password' }) ?? '';

  async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    const errorMessage = validateImageFile(file);

    if (errorMessage || !file) {
      setImageError(errorMessage);
      setValue('imageBase64', '', { shouldValidate: true });
      return;
    }

    setImageError('');
    setValue('imageBase64', await fileToBase64(file), {
      shouldValidate: true,
    });
  }

  function onSubmit(values: ProfileFormValues) {
    const submission = addSubmission('react-hook-form', values);

    reset();
    setImageError('');
    onSuccess(submission.id);
  }

  return (
    <form className="profile-form" noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className="field">
        <label htmlFor="rhf-name">Name</label>
        <input id="rhf-name" {...register('name')} />
        <p className="error-slot">{errors.name?.message}</p>
      </div>

      <div className="field">
        <label htmlFor="rhf-age">Age</label>
        <input
          id="rhf-age"
          type="number"
          {...register('age', { valueAsNumber: true })}
        />
        <p className="error-slot">{errors.age?.message}</p>
      </div>

      <div className="field">
        <label htmlFor="rhf-email">Email</label>
        <input id="rhf-email" type="email" {...register('email')} />
        <p className="error-slot">{errors.email?.message}</p>
      </div>

      <div className="field">
        <label htmlFor="rhf-gender">Gender</label>
        <select id="rhf-gender" {...register('gender')}>
          <option value="">Select gender</option>
          {genderOptions.map((gender) => (
            <option key={gender} value={gender}>
              {gender}
            </option>
          ))}
        </select>
        <p className="error-slot">{errors.gender?.message}</p>
      </div>

      <div className="field">
        <label htmlFor="rhf-image">Image</label>
        <input
          id="rhf-image"
          type="file"
          accept="image/png,image/jpeg"
          onChange={handleImageChange}
        />
        <input type="hidden" {...register('imageBase64')} />
        <p className="error-slot">{imageError || errors.imageBase64?.message}</p>
      </div>

      <div className="field">
        <label htmlFor="rhf-password">Password</label>
        <input id="rhf-password" type="password" {...register('password')} />
        <PasswordStrength password={password} />
        <p className="error-slot">{errors.password?.message}</p>
      </div>

      <div className="field">
        <label htmlFor="rhf-confirm-password">Confirm password</label>
        <input
          id="rhf-confirm-password"
          type="password"
          {...register('confirmPassword')}
        />
        <p className="error-slot">{errors.confirmPassword?.message}</p>
      </div>

      <div className="field">
        <label htmlFor="rhf-country">Country</label>
        <input id="rhf-country" list="rhf-countries" {...register('country')} />
        <datalist id="rhf-countries">
          {countries.map((country) => (
            <option key={country} value={country} />
          ))}
        </datalist>
        <p className="error-slot">{errors.country?.message}</p>
      </div>

      <div className="field checkbox-field">
        <input id="rhf-terms" type="checkbox" {...register('terms')} />
        <label htmlFor="rhf-terms">Accept Terms and Conditions</label>
        <p className="error-slot">{errors.terms?.message}</p>
      </div>

      <button type="submit" disabled={!isValid}>
        Submit React Hook Form
      </button>
    </form>
  );
}
