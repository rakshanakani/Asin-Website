/**
 * WearVibe — 404 Not Found Page
 */
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="font-heading text-[120px] md:text-[180px] font-extrabold leading-none text-brand-gray-200">
          404
        </h1>
        <h2 className="font-heading text-2xl md:text-3xl font-bold -mt-4">
          Page Not Found
        </h2>
        <p className="text-brand-gray-500 mt-3 text-lg">
          Looks like this page went out of style.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <Link to="/" className="btn-primary rounded-xl">
            Back to Home
          </Link>
          <Link to="/shop" className="btn-secondary rounded-xl">
            Shop Now
          </Link>
        </div>
      </div>
    </div>
  );
}
