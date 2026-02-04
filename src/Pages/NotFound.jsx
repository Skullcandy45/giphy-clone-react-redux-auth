import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center text-neutral-300">
      <AlertTriangle size={48} className="mb-4 text-pink-500" />

      <h1 className="text-2xl font-semibold text-white">Page Not Found</h1>

      <p className="mt-2 text-sm text-neutral-400">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-4 text-sm font-medium text-pink-400 hover:text-pink-300"
      >
        Go back home
      </Link>
    </div>
  );
};

export default NotFound;
