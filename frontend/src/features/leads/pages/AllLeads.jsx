import { useSelector } from 'react-redux';
import { useEffect } from 'react';
// import { useParams, Link } from 'react-router';
import { useNavigate } from 'react-router';
import { useLead } from '../hook/useLead';


const AllLeads = () => {
  const { handleGetLead, handleDeleteLead} = useLead();

  const navigate = useNavigate();
  const leads = useSelector((state) => state.leadData.lead);
  const loading = useSelector((state) => state.leadData.loading);
  const error = useSelector((state) => state.leadData.error);


  const backBtn = (
    <button
      type="button"
      onClick={() => navigate("/api/lead/newLead")}
      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 cursor-pointer"
    >
       Create Lead
    </button>
  );

  useEffect(() => {
    handleGetLead();
  }, []);

  if (loading) {
    return <div className='flex items-center justify center '>Loading leads...</div>;
  }
// if user not login error from backend
  if (error) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="bg-red-50 border border-red-200 p-6 rounded-lg text-center">
                <h2 className="text-xl font-bold text-red-600">
                    Access Denied
                </h2>

                <p className="text-red-700 mt-2">
                    {error}
                </p>

                <button
                    onClick={() => navigate("/api/auth/login")}
                    className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
                >
                    Login
                </button>
            </div>
        </div>
    );
}

  if (!leads || !Array.isArray(leads) || leads.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">
        {backBtn}
        <div>No leads found</div>
      </div>
    );
  }

// handle delete  
  const handleDelete = async (id) => {
    try {
        await handleDeleteLead(id);
        alert("Lead deleted successfully!");
    } catch (error) {
        alert(error,"Failed to delete lead!");
    }
};


  return (
    <div className="h-full overflow-y-auto bg-gradient-to-br from-sky-50 via-slate-50 to-violet-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 flex items-center">
            <svg className="w-8 h-8 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            User AllLeads
          </h2>
          {backBtn}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {leads.map((lead) => (
            <div
              key={lead._id}
              className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden border border-gray-100 hover:border-blue-200"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg">
                      {lead.name?.charAt(0)?.toUpperCase() || "?"}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {lead.name}
                    </h3>
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${lead.status === 'Active' ? 'bg-green-100 text-green-800' :
                      lead.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                        lead.status === 'Closed' ? 'bg-gray-100 text-gray-800' :
                          'bg-blue-100 text-blue-800'
                    }`}>
                    {lead.status}
                  </span>
                </div>

                <div className="space-y-3 mt-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="truncate">{lead.email}</span>
                  </div>

                  <div className="flex items-center text-sm text-gray-600">
                  <svg className='h-5 mr-2'
                  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M21 19H23V21H1V19H3V4C3 3.44772 3.44772 3 4 3H14C14.5523 3 15 3.44772 15 4V19H17V9H20C20.5523 9 21 9.44772 21 10V19ZM7 11V13H11V11H7ZM7 7V9H11V7H7Z"></path></svg>
                  
                    <span className="font-semibold text-gray-900">{lead.company}</span>
                  </div>

                  <div className="flex items-center text-xs text-gray-400 pt-2 border-t border-gray-100">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Created: {new Date(lead.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}</span>
                  </div>
                </div>

                {/* Optional: Add action buttons */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end space-x-2">
                  <button 
                  onClick={() => handleDelete(lead._id)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors">
                    Delete
                  </button>
                  
                  <button 
                  onClick={() => navigate(`/api/lead/update/${lead._id}`)}
                  className="text-xs text-gray-500 hover:text-gray-700 font-medium transition-colors">Edit</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllLeads;





