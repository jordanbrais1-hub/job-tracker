import { useState } from 'react';
import { toast } from 'sonner';
import { addSampleApplications } from '@/applications/api/applications.api';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '../store/auth.store';

/**
 * Signs in as a new anonymous user with sample data, so each visitor gets a
 * private demo. GuestOnly waits for the data before opening the board.
 */
const DemoButton = () => {
  const { isPreparingDemo, setIsPreparingDemo } = useAuthStore();
  const [error, setError] = useState<string>();

  const startDemo = async () => {
    setIsPreparingDemo(true);
    setError(undefined);

    const { error } = await supabase.auth.signInAnonymously();
    if (error) {
      setError(error.message);
    } else {
      await addSampleApplications().catch(() =>
        toast.error('The sample data could not be added.'),
      );
    }

    setIsPreparingDemo(false);
  };

  return (
    <div className="space-y-2">
      <Button
        type="button"
        size="lg"
        className="w-full"
        disabled={isPreparingDemo}
        onClick={startDemo}
      >
        {isPreparingDemo ? 'Preparing your demo…' : 'Try demo'}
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
