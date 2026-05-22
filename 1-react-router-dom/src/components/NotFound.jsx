import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="text-center px-8 py-24">
      <h1 className="text-9xl font-black text-blue-600 leading-none">404</h1>
      <h2 className="text-3xl font-bold text-gray-900 mt-4">
        Página no encontrada
      </h2>
      <p className="text-slate-500 text-lg mt-2">
        La URL que buscás no existe en esta aplicación.
      </p>
      <Link
        to="/"
        className="inline-block mt-6 px-6 py-3 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 transition-colors"
      >
        &lt; Volver al inicio
      </Link>
    </div>
  );
};

export default NotFound;
