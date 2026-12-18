import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '../store/auth.store';

/** Who is signed in, and the button to log out of this device. */
const UserMenu = () => {
  const user = useAuthStore((state) => state.session?.user);

  if (!user) return null;

  return (
    <div className="ml-auto flex min-w-0 items-center gap-3">
      <span className="truncate text-sm text-muted-foreground max-sm:hidden">
        {user.is_anonymous ? 'Demo account' : user.email}
      </span>
      <Button
        variant="ghost"
        onClick={() => supabase.auth.signOut({ scope: 'local' })}
      >
        <LogOut aria-hidden />
        <span className="max-sm:sr-only">Log out</span>
      </Button>
    </div>
  );
};

export default UserMenu;
