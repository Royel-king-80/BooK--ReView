import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="w-11/12 max-w-[1171px] mx-auto flex flex-col items-center justify-center min-h-screen text-center">

      <h1 className="text-6xl font-bold text-red-500">
        404
      </h1>

      <h2 className="text-2xl font-semibold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-500 mt-2">
        The page you are looking for doesn’t exist.
      </p>

      <Link
        to="/"
        className="mt-6 bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600"
      >
        Go Home
      </Link>

    </div>
  );
};

export default NotFound;
