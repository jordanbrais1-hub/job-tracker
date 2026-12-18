import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation } from 'react-router';
import FormField from '@/components/FormField';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { registerSchema, type RegisterValues } from '../schemas/auth.schema';

const RegisterPage = () => {
  const location = useLocation();
  const [confirmationEmail, setConfirmationEmail] = useState<string>();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = async ({ email, password }: RegisterValues) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: window.location.origin },
    });

    if (error) return setError('root', { message: error.message });
    // No session means Supabase is waiting for the email to be confirmed.
    if (!data.session) setConfirmationEmail(email);
  };

  if (confirmationEmail) {
    return (
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold">Check your email</h1>
        <p className="text-muted-foreground">
          Open the link we sent to {confirmationEmail} to activate your account.
        </p>
        <Link to="/login" className="underline underline-offset-4">
          Back to log in
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Create account</h1>
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <FormField
          id="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register('password')}
        />
        <FormField
          id="confirm-password"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
        {errors.root && (
          <p role="alert" className="text-sm text-destructive">
            {errors.root.message}
          </p>
        )}
        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </Button>
      </form>
      <p className="text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link
          to="/login"
          state={location.state}
          className="text-foreground underline underline-offset-4"
        >
          Log in
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;
