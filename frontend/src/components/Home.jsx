import { Link } from "react-router";

const Home = () => {
  return (
    <div className="h-full flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl shadow-purple-200/40 border border-white/60 p-10 max-w-lg w-full">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
            Welcome
          </h1>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-400 to-sky-400 mx-auto mt-3 rounded-full"></div>
          <p className="text-slate-500 mt-3 text-sm">Choose your path</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Link
            to="/api/auth/login"
            className="px-6 py-4 bg-violet-500 text-white text-center font-semibold rounded-2xl hover:bg-violet-600 transition-all duration-200 shadow-md shadow-violet-200 hover:shadow-lg hover:shadow-violet-300 hover:-translate-y-0.5"
          >
            Login
          </Link>

          <Link
            to="/api/auth/Register"
            className="px-6 py-4 bg-sky-500 text-white text-center font-semibold rounded-2xl hover:bg-sky-600 transition-all duration-200 shadow-md shadow-sky-200 hover:shadow-lg hover:shadow-sky-300 hover:-translate-y-0.5"
          >
            Register
          </Link>
        </div>

        <p className="text-xs text-center text-slate-400 mt-8 tracking-wide">
          Secure • Fast • Reliable
        </p>
      </div>
    </div>
  );
};

export default Home;