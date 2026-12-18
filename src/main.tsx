import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import JobTrackerApp from './JobTrackerApp';

/** Entry point: mounts the app into the #root element of index.html. */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <JobTrackerApp />
  </StrictMode>,
);
