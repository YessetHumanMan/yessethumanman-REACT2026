import { useState } from 'react';

export function ErrorTester() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    throw new Error('Test error from the error button');
  }

  return (
    <button
      className="error-button"
      type="button"
      onClick={() => setHasError(true)}
    >
      Test Error
    </button>
  );
}
