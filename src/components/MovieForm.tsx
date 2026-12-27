import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { GENRES, STATUS_LABELS } from '../types/movie';
import { validateMovie, type MovieFormValues } from '../utils/validation';
import { Button } from './Button';
import { FormField } from './FormField';

interface MovieFormProps {
  initialValues: MovieFormValues;
  submitLabel: string;
  onSubmit: (values: MovieFormValues) => Promise<void>;
}

type Field = keyof MovieFormValues;

export function MovieForm({ initialValues, submitLabel, onSubmit }: MovieFormProps) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const errors = validateMovie(values);
  const isValid = Object.keys(errors).length === 0;

  // Errors appear after the user leaves a field, not while they first type.
  const bind = (name: Field) => ({
    name,
    value: values[name],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [name]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
  });
  const errorFor = (name: Field) => (touched[name] || hasSubmitted ? errors[name] : undefined);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setHasSubmitted(true);
    if (!isValid) {
      setTouched(Object.fromEntries(Object.keys(values).map((field) => [field, true])) as Record<Field, boolean>);
      return;
    }
    setIsSaving(true);
    setSubmitError('');
    try {
      await onSubmit(values);
    } catch {
      setSubmitError('Could not save the movie. Please try again.');
      setIsSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={(e) => void handleSubmit(e)} noValidate>
      <FormField id="title" label="Title" error={errorFor('title')}>
        {(props) => <input {...props} {...bind('title')} required />}
      </FormField>
      <FormField id="poster" label="Poster image path or URL (optional)" error={errorFor('poster')}>
        {(props) => <input {...props} {...bind('poster')} />}
      </FormField>
      <FormField id="director" label="Director" error={errorFor('director')}>
        {(props) => <input {...props} {...bind('director')} required />}
      </FormField>
      <FormField id="year" label="Release year" error={errorFor('year')}>
        {(props) => <input {...props} {...bind('year')} inputMode="numeric" required />}
      </FormField>
      <FormField id="runtime" label="Runtime (minutes)" error={errorFor('runtime')}>
        {(props) => <input {...props} {...bind('runtime')} inputMode="numeric" required />}
      </FormField>
      <FormField id="genre" label="Genre" error={errorFor('genre')}>
        {(props) => (
          <select {...props} {...bind('genre')}>
            {GENRES.map((g) => <option key={g}>{g}</option>)}
          </select>
        )}
      </FormField>
      <FormField id="status" label="Status" error={errorFor('status')}>
        {(props) => (
          <select {...props} {...bind('status')}>
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        )}
      </FormField>
      {values.status === 'watched' && (
        <FormField id="rating" label="Rating (1–10, optional)" error={errorFor('rating')}>
          {(props) => <input {...props} {...bind('rating')} inputMode="numeric" />}
        </FormField>
      )}
      <FormField id="notes" label="Notes (optional)" error={errorFor('notes')}>
        {(props) => <textarea {...props} {...bind('notes')} rows={4} />}
      </FormField>
      {submitError && <p role="alert" className="field-error">{submitError}</p>}
      <div className="actions">
        <Link to="/movies" className="btn btn-secondary">Cancel</Link>
        <Button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving…' : submitLabel}
        </Button>
      </div>
    </form>
  );
}
