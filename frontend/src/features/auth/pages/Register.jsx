import {useState} from 'react'
import { useAuth } from '../hook/useAuth'
import { useNavigate } from 'react-router'


const Register = () => {
  const {handleRegister} = useAuth();
  const navigate = useNavigate();

  // console.log("This is login email id",handleRegister.email)
  const [formdata, setFormdata] = useState({
    fullname: '',
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    //  console.log('Full event target:', e.target);
    // console.log('Element name attribute:', e.target.name);
    // console.log('Element value:', e.target.value);
    const {name, value} = e.target;
    setFormdata(prev => ({...prev, [name]: value}))
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
     
      const user = await handleRegister({
      fullname: formdata.fullname,
      email: formdata.email,
      password: formdata.password
      });
    
      if(user){
        navigate("/enter")
      }

  }

//   useEffect(() => {
//     handleRegister()
// }, []);

  const inputClass =
    "w-full min-w-0 px-3.5 sm:px-4 py-2 sm:py-2.5 text-base sm:text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition";
  const labelClass = "block text-sm text-gray-700 font-medium mb-1";

  return (
    <div className="h-full w-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/60 to-indigo-100/70 px-3 py-4 sm:px-6">
      <div className="w-full max-w-md mx-auto bg-white/95 backdrop-blur-sm border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-200/70 p-5 sm:p-7">
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800">
          Create Account
        </h1>

        <p className="text-sm sm:text-base text-center text-gray-500 mt-1 mb-5 sm:mb-6">
          Register to continue
        </p>

        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
            {/* Full Name */}
            <div className="min-w-0">
              <label htmlFor="fullname" className={labelClass}>
                Full Name
              </label>

              <input
                id="fullname"
                type="text"
                name="fullname"
                autoComplete="name"
                value={formdata.fullname}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div className="min-w-0">
              <label htmlFor="email" className={labelClass}>
                Email
              </label>

              <input
                id="email"
                type="email"
                name="email"
                inputMode="email"
                autoComplete="email"
                value={formdata.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className={inputClass}
              />
            </div>

            {/* Password */}
            <div className="min-w-0">
              <label htmlFor="password" className={labelClass}>
                Password
              </label>

              <input
                id="password"
                type="password"
                name="password"
                autoComplete="new-password"
                value={formdata.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className={inputClass}
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full min-h-11 bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-4 text-sm sm:text-base rounded-lg font-semibold transition duration-300 hover:scale-[1.02] active:scale-95 touch-manipulation cursor-pointer"
            >
              Register
            </button>
          </form>

          <p className="text-center text-sm sm:text-base text-gray-500 mt-4 sm:mt-5">
            Already have an account?
            <span
              className="text-indigo-600 font-semibold cursor-pointer hover:underline ml-1"
              onClick={() => navigate("/api/auth/login")}
            >
              Login
            </span>
          </p>
        </div>
      </div>
  );
};

export default Register;