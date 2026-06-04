import { getPasswordStrength } from '../utils/passwordStrength';
import { validateImageFile } from '../utils/image';
import { createProfileSchema } from '../utils/validation';

describe('form utilities', () => {
  it('detects password strength parts', () => {
    expect(getPasswordStrength('Aa1!')).toEqual({
      hasNumber: true,
      hasUppercase: true,
      hasLowercase: true,
      hasSpecial: true,
    });
  });

  it('validates image file type and size', () => {
    expect(validateImageFile(null)).toBe('Image is required');
    expect(validateImageFile(new File(['x'], 'doc.txt', { type: 'text/plain' }))).toBe(
      'Image must be PNG or JPEG'
    );
    expect(validateImageFile(new File(['x'], 'photo.png', { type: 'image/png' }))).toBe('');
  });

  it('validates profile values with zod schema', () => {
    const result = createProfileSchema(['Kazakhstan']).safeParse({
      name: 'john',
      age: -1,
      email: 'wrong-email',
      gender: '',
      terms: false,
      imageBase64: '',
      password: '123',
      confirmPassword: '456',
      country: 'Unknown',
    });

    expect(result.success).toBe(false);
  });
});
