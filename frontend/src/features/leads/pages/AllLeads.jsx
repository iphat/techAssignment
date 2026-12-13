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

                  <div className="flex items-center text-sm text-gray-600">
                  <svg className='h-5 mr-2'
                  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 2C3.44772 2 3 2.44772 3 3V5H5V7H2V9H5V11H2V13H5V15H2V17H5V19H3V21C3 21.5523 3.44772 22 4 22H20C20.5523 22 21 21.5523 21 21V3C21 2.44772 20.5523 2 20 2H4ZM9 16C9 14.3431 10.3431 13 12 13C13.6569 13 15 14.3431 15 16H9ZM12 12C10.8954 12 10 11.1046 10 10C10 8.89543 10.8954 8 12 8C13.1046 8 14 8.89543 14 10C14 11.1046 13.1046 12 12 12Z"></path></svg>
                  
                    <span className="font-semibold text-gray-900">{lead.source}</span>
                  </div>

                  <div className="flex items-center text-sm text-gray-600">
                  <svg className='h-5 mr-2'
                  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M9.36556 10.6821C10.302 12.3288 11.6712 13.698 13.3179 14.6344L14.2024 13.3961C14.4965 12.9845 15.0516 12.8573 15.4956 13.0998C16.9024 13.8683 18.4571 14.3353 20.0789 14.4637C20.599 14.5049 21 14.9389 21 15.4606V19.9234C21 20.4361 20.6122 20.8657 20.1022 20.9181C19.5723 20.9726 19.0377 21 18.5 21C9.93959 21 3 14.0604 3 5.5C3 4.96227 3.02742 4.42771 3.08189 3.89776C3.1343 3.38775 3.56394 3 4.07665 3H8.53942C9.0611 3 9.49513 3.40104 9.5363 3.92109C9.66467 5.54288 10.1317 7.09764 10.9002 8.50444C11.1427 8.9484 11.0155 9.50354 10.6039 9.79757L9.36556 10.6821ZM6.84425 10.0252L8.7442 8.66809C8.20547 7.50514 7.83628 6.27183 7.64727 5H5.00907C5.00303 5.16632 5 5.333 5 5.5C5 12.9558 11.0442 19 18.5 19C18.667 19 18.8337 18.997 19 18.9909V16.3527C17.7282 16.1637 16.4949 15.7945 15.3319 15.2558L13.9748 17.1558C13.4258 16.9425 12.8956 16.6915 12.3874 16.4061L12.3293 16.373C10.3697 15.2587 8.74134 13.6303 7.627 11.6707L7.59394 11.6126C7.30849 11.1044 7.05754 10.5742 6.84425 10.0252Z"></path></svg>
                  
                    <span className="font-semibold text-gray-900">{lead.phone}</span>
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





