/** Full-screen message shown while the session or a page is loading. */
const PageLoader = () => (
  <p
    role="status"
    className="grid min-h-svh place-items-center text-muted-foreground"
  >
    Loading…
  </p>
);

export default PageLoader;
