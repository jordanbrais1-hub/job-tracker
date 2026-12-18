import { Link } from 'react-router';

const NotFoundPage = () => (
  <section className="space-y-2">
    <h1 className="text-2xl font-semibold">Page not found</h1>
    <Link to="/" className="underline underline-offset-4">
      Back to the board
    </Link>
  </section>
);

export default NotFoundPage;
