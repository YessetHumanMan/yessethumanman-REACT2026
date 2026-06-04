import { create } from 'zustand';
import type { FormKind, ProfileFormValues, ProfileSubmission } from '../types';

const countries = [
  'Kazakhstan',
  'United States',
  'United Kingdom',
  'Germany',
  'France',
  'Japan',
  'South Korea',
  'Brazil',
  'Canada',
  'Australia',
];

type FormsState = {
  countries: string[];
  submissions: ProfileSubmission[];
  addSubmission: (source: FormKind, values: ProfileFormValues) => ProfileSubmission;
  clearSubmissions: () => void;
};

export const useFormsStore = create<FormsState>((set) => ({
  countries,
  submissions: [],
  addSubmission: (source, values) => {
    const submission: ProfileSubmission = {
      ...values,
      source,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };

    set((state) => ({ submissions: [submission, ...state.submissions] }));

    return submission;
  },
  clearSubmissions: () => set({ submissions: [] }),
}));
