import {setError, setLoading, setUser} from "../state/auth.slice";
import {useDispatch} from "react-redux";
import {login, register, getMe, logout} from "../service/auth.api"

export const useAuth = () => {
    const dispatch = useDispatch()

    async function handleRegister({email, password, fullname}){
        const data  = await register({email, password, fullname});
        dispatch(setUser(data.user));
        return data.user;
    }

    async function handleLogin({email, password}){
        const data = await login({email, password});
        dispatch(setUser(data.user));
        return data;
    }

    async function handleGetMe() {
        try{
            dispatch(setLoading(true))
            const data = await getMe();
            dispatch(setUser(data.user));
            return data.user
        }
        catch(err){
            dispatch(setError(err));
            console.log(err);
        }
        finally{
            dispatch(setLoading(false));
        }
    }

     async function handleLogout() {
        try {
            dispatch(setLoading(true));

            const data = await logout();

            dispatch(setUser(null));
            dispatch(setError(null));

            return data;
        }
        catch (err) {
            dispatch(setError(err.response?.data?.message || err.message));
            
        }
        finally {
            dispatch(setLoading(false));
        }
    }


    return {handleRegister, handleLogin, handleLogout, handleGetMe};
}
