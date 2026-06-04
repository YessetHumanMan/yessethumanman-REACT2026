import { useState, type MouseEvent } from 'react';
import './App.css';
import { Modal } from './components/Modal';
import { SubmissionCard } from './components/SubmissionCard';
import { ReactHookProfileForm } from './forms/ReactHookProfileForm';
import { UncontrolledForm } from './forms/UncontrolledForm';
import { useFormsStore } from './store/formsStore';
import type { FormKind } from './types';

export default function App() {
  const submissions = useFormsStore((state) => state.submissions);
  const [activeForm, setActiveForm] = useState<FormKind | null>(null);
  const [highlightedId, setHighlightedId] = useState('');
  const [returnFocusTo, setReturnFocusTo] = useState<HTMLElement | null>(null);

  function openForm(form: FormKind, event: MouseEvent<HTMLButtonElement>) {
    setReturnFocusTo(event.currentTarget);
    setActiveForm(form);
  }

  function closeModal() {
    setActiveForm(null);
  }

  function handleSuccess(id: string) {
    setHighlightedId(id);
    closeModal();
    window.setTimeout(() => setHighlightedId(''), 3000);
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">React task 6</p>
        <h1>React Forms</h1>
        <p>Choose a form type, fill it in, and see submitted profiles below.</p>

        <div className="actions">
          <button
            type="button"
            onClick={(event) => openForm('uncontrolled', event)}
          >
            Open uncontrolled form
          </button>
          <button
            type="button"
            onClick={(event) => openForm('react-hook-form', event)}
          >
            Open React Hook Form
          </button>
        </div>
      </section>

      <section aria-labelledby="submissions-title">
        <h2 id="submissions-title">Submitted profiles</h2>

        {submissions.length === 0 && (
          <p className="empty-state">No submissions yet.</p>
        )}

        {submissions.length > 0 && (
          <div className="submissions-grid">
            {submissions.map((submission) => (
              <SubmissionCard
                key={submission.id}
                submission={submission}
                highlighted={submission.id === highlightedId}
              />
            ))}
          </div>
        )}
      </section>

      {activeForm === 'uncontrolled' && (
        <Modal
          title="Uncontrolled profile form"
          onClose={closeModal}
          returnFocusTo={returnFocusTo}
        >
          <UncontrolledForm onSuccess={handleSuccess} />
        </Modal>
      )}

      {activeForm === 'react-hook-form' && (
        <Modal
          title="React Hook Form profile form"
          onClose={closeModal}
          returnFocusTo={returnFocusTo}
        >
          <ReactHookProfileForm onSuccess={handleSuccess} />
        </Modal>
      )}
    </main>
  );
}
