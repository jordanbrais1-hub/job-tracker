import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useLocation } from 'react-router';
import FormField from '@/components/FormField';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import DemoButton from '../components/DemoButton';
import { loginSchema, type LoginValues } from '../schemas/auth.schema';

const LoginPage = () => {
  const location = useLocation();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  // No redirect here: the session changes and GuestOnly moves the user on.
  const onSubmit = async (values: LoginValues) => {
    const { error } = await supabase.auth.signInWithPassword(values);
    if (error) setError('root', { message: error.message });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Log in</h1>
      <DemoButton />
      <p className="flex items-center gap-3 text-xs text-muted-foreground before:h-px before:grow before:bg-border after:h-px after:grow after:bg-border">
        or use your account
      </p>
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
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />
        {errors.root && (
          <p role="alert" className="text-sm text-destructive">
            {errors.root.message}
          </p>
        )}
        <Button
          type="submit"
          variant="outline"
          size="lg"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Logging in…' : 'Log in'}
        </Button>
      </form>
      <p className="text-sm text-muted-foreground">
        No account yet?{' '}
        <Link
          to="/register"
          state={location.state}
          className="text-foreground underline underline-offset-4"
        >
          Create one
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
