import { useState } from "react";
import { useAuth } from "../hook/useAuth";
import { useNavigate } from "react-router";

const Login = () => {
  const { handleLogin } = useAuth();
  const navigate = useNavigate();

  const [formdata, setFormdata] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormdata(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await handleLogin(formdata);

      // Navigate only if login succeeds
      if (response?.success === true) {
        navigate("/enter");
      }else {
    setError(response?.message || "Login failed");
}

    } catch (error) {
      setError(
        error.response?.data?.message || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full w-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/60 to-indigo-100/70 px-3 py-4 sm:px-6">

      <div className="w-full max-w-md bg-white/95 backdrop-blur-sm border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-200/70 p-5 sm:p-7">

        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800">
          Welcome Back
        </h1>

        <p className="text-sm sm:text-base text-center text-gray-500 mt-1 mb-5 sm:mb-6">
          Login to your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">

          <div>
            <label className="block text-sm text-gray-700 font-medium mb-1">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formdata.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="w-full px-3.5 sm:px-4 py-2.5 text-base sm:text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 font-medium mb-1">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formdata.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              className="w-full px-3.5 sm:px-4 py-2.5 text-base sm:text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => navigate("/forgot-password")}
              className="text-sm text-indigo-600 hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center text-sm sm:text-base text-gray-500 mt-4 sm:mt-5">
          Don't have an account?

          <span
            className="text-indigo-600 font-semibold cursor-pointer hover:underline ml-1"
            onClick={() => navigate("/api/auth/register")}
          >
            Register
          </span>
        </p>

      </div>
    </div>
  );
};

export default Login;
