import { Dialog } from '@base-ui/react/dialog';
import { ExternalLink, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Application, ApplicationStatus } from '../types/application';
import ApplicationForm from './ApplicationForm';

interface Props {
  isOpen: boolean;
  application?: Application;
  status: ApplicationStatus;
  onClose: () => void;
}

/** Side panel that slides in to create or edit an application. */
const ApplicationPanel = ({ isOpen, application, status, onClose }: Props) => (
  <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-opacity duration-400 data-ending-style:opacity-0 data-starting-style:opacity-0" />
      {/* The bottom padding keeps the buttons clear of the Netlify badge. */}
      <Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col gap-6 overflow-y-auto border-l bg-popover p-6 pb-20 shadow-2xl transition-transform duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none data-ending-style:translate-x-full data-starting-style:translate-x-full">
        <header className="flex items-center gap-2">
          <Dialog.Title className="text-lg font-semibold">
            {application ? 'Edit application' : 'New application'}
          </Dialog.Title>
          {application?.job_url && (
            <a
              href={application.job_url}
              target="_blank"
              rel="noreferrer"
              className="ml-2 flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
              Open job post
              <ExternalLink className="size-3.5" aria-hidden />
            </a>
          )}
          <Dialog.Close
            render={
              <Button
                variant="ghost"
                size="icon"
                className="ml-auto"
                aria-label="Close"
              />
            }
          >
            <X aria-hidden />
          </Dialog.Close>
        </header>
        <ApplicationForm
          application={application}
          status={status}
          onDone={onClose}
        />
      </Dialog.Popup>
    </Dialog.Portal>
  </Dialog.Root>
);

export default ApplicationPanel;
