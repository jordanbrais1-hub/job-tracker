import { Button } from '@/components/ui/button';
import { useLoadDemoData } from '../hooks/useApplications';

/** Fills an empty account with the sample applications. */
const LoadDemoDataButton = () => {
  const { mutate, isPending } = useLoadDemoData();

  return (
    <Button size="lg" disabled={isPending} onClick={() => mutate()}>
      {isPending ? 'Loading demo data…' : 'Load demo data'}
    </Button>
  );
};

export default LoadDemoDataButton;
