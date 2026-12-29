import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="wrap page text-center">
      <p className="eyebrow mb-5">404</p>
      <h1 className="page-title">Page not found</h1>
      <p className="intro mx-auto">
        That link may have changed. Explore our mission trips or head back to the homepage.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link className="btn-primary" to="/">
          Go home
        </Link>
        <Link className="btn-outline" to="/missions">
          Mission trips
        </Link>
      </div>
    </div>
  );
}
