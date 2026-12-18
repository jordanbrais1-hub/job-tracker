import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';

/** Signs in as a new anonymous user, so each visitor gets a private demo. */
const DemoButton = () => {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string>();

  const startDemo = async () => {
    setIsPending(true);
    setError(undefined);
    const { error } = await supabase.auth.signInAnonymously();
    setError(error?.message);
    setIsPending(false);
  };

  return (
    <div className="space-y-2">
      <Button
        type="button"
        variant="outline"
        size="lg"
        className="w-full"
        disabled={isPending}
        onClick={startDemo}
      >
        {isPending ? 'Opening demo…' : 'Try demo'}
      </Button>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
};

export default DemoButton;
