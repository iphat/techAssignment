import { Link } from "react-router";
import { useAuth } from "../features/auth/hook/useAuth";
import { useSelector } from "react-redux";
import { useEffect } from "react";

const Enter = () => {
  const { handleGetMe } = useAuth();
  const user = useSelector((state) => state.auth.user);
  const loading = useSelector((state) => state.auth.loading);

  useEffect(() => {
    handleGetMe();
  }, []);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-gradient-to-br from-rose-50 via-slate-50 to-indigo-50 text-slate-600 text-sm font-medium">
        Loading user...
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-br from-rose-50 via-slate-50 to-indigo-50 flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white/90 backdrop-blur-sm border border-white/80 rounded-2xl shadow-xl shadow-rose-100/60 p-6 sm:p-8 max-w-md w-full">
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-slate-800 mb-6">
          Welcome {user?.fullname}
        </h1>

        <div className="space-y-4">
          <Link
            to="/api/lead/newLead"
            className="block w-full px-6 py-3 border-2 border-blue-600 text-blue-600 text-center font-semibold rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-200"
          >
            Create a new Lead
          </Link>

          <Link
            to="/api/lead/allLeads"
            className="block w-full px-6 py-3 border-2 border-green-600 text-green-600 text-center font-semibold rounded-xl hover:bg-green-600 hover:text-white transition-all duration-200"
          >
            Get your all Leads
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Enter;
