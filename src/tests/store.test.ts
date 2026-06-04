import { useFormsStore } from '../store/formsStore';

const values = {
  name: 'John',
  age: 30,
  email: 'john@example.com',
  gender: 'Male',
  terms: true,
  imageBase64: 'data:image/png;base64,abc',
  password: 'Aa1!',
  confirmPassword: 'Aa1!',
  country: 'Kazakhstan',
};

describe('forms store', () => {
  it('stores submissions and countries', () => {
    const submission = useFormsStore.getState().addSubmission('uncontrolled', values);

    expect(useFormsStore.getState().countries).toContain('Kazakhstan');
    expect(useFormsStore.getState().submissions).toEqual([submission]);

    useFormsStore.getState().clearSubmissions();

    expect(useFormsStore.getState().submissions).toEqual([]);
  });
});
