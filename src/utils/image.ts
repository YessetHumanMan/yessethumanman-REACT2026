const MAX_IMAGE_SIZE = 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg'];

export function validateImageFile(file: File | null) {
  if (!file) {
    return 'Image is required';
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return 'Image must be PNG or JPEG';
  }

  if (file.size > MAX_IMAGE_SIZE) {
    return 'Image must be 1MB or smaller';
  }

  return '';
}

export function fileToBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.addEventListener('load', () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read image file'));
      }
    });
    reader.addEventListener('error', () => reject(new Error('Could not read image file')));
    reader.readAsDataURL(file);
  });
}
