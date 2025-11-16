import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';

export const SignUp = () => {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', displayName: '' });
  const [error, setError] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      await signUp(form);
      navigate('/');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="max-w-md w-full space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">DIY platform signup</h1>
        <p className="text-slate-600">Create an account and invite your team later.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField label="Name" name="displayName" value={form.displayName} onChange={handleChange} required />
        <TextField label="Business Email" type="email" name="email" value={form.email} onChange={handleChange} required />
        <TextField label="Password" type="password" name="password" value={form.password} onChange={handleChange} required />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button type="submit" className="w-full">
          Create account
        </Button>
      </form>
      <p className="text-sm text-slate-600">
        Already using MyBrandPackage?{' '}
        <Link to="/auth/signin" className="text-brand-600 font-medium">
          Sign in
        </Link>
      </p>
    </div>
  );
};
