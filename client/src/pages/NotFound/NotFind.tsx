import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-4 bg-purple-50 px-4 text-center">
      <span className="text-7xl font-bold text-purple-700">404</span>
      <h1 className="text-2xl font-medium text-gray-900">Page not found</h1>
      <p className="max-w-sm text-gray-600">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-2 rounded bg-purple-700 px-6 py-2 text-white hover:bg-purple-800"
      >
        Back to Notes
      </Link>
    </div>
  );
};