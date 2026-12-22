import { useState, type FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Button } from '../components/Button';
import { FormField } from '../components/FormField';
import { PageHeader } from '../components/PageHeader';
import { isSessionValid, useAuthStore } from '../store/authStore';
import { validateLogin } from '../utils/validation';

export default function LoginPage() {
  const { token, expiresAt, login } = useAuthStore();
  const location = useLocation();
  const [values, setValues] = useState({ username: '', password: '' });
  const [touched, setTouched] = useState({ username: false, password: false });
  const errors = validateLogin(values);
  const isValid = Object.keys(errors).length === 0;
  const from = (location.state as { from?: string } | null)?.from ?? '/movies';

  // Runs both for users already logged in and straight after a successful login.
  if (isSessionValid(token, expiresAt)) return <Navigate to={from} replace />;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isValid) login(values.username.trim());
  };

  return (
    <>
      <PageHeader title="Log in" />
      <p>This is a demo login. Use any made-up details, never a real password.</p>
      <form className="form" onSubmit={handleSubmit} noValidate>
        {(['username', 'password'] as const).map((name) => (
          <FormField
            key={name}
            id={name}
            label={name === 'username' ? 'Username' : 'Password'}
            error={touched[name] ? errors[name] : undefined}
          >
            {(props) => (
              <input
                {...props}
                type={name === 'password' ? 'password' : 'text'}
                autoComplete={name === 'password' ? 'current-password' : 'username'}
                value={values[name]}
                onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
                onBlur={() => setTouched((t) => ({ ...t, [name]: true }))}
                required
              />
            )}
          </FormField>
        ))}
        <Button type="submit" disabled={!isValid}>Log in</Button>
      </form>
    </>
  );
}
