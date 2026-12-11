import {createLead, deleteLead, getLead, updateLead} from "../service/leads.api"
import { useDispatch } from "react-redux"
import {setLead, setLoading, setError, editLead, removeLead, addLead} from "../state/leads.slice"


export const useLead = () => {
    const dispatch = useDispatch();

    async function handleCreateLead({email, name, phone, company, source, status}) {
    try {
        dispatch(setLoading(true));
        dispatch(setError(null));

        const data = await createLead({email, name, phone, company, source, status});

        dispatch(addLead(data.lead));

        return data;

    } catch (error) {
        const message =
            error.response?.data?.message ||
            error.message ||
            "Something went wrong";

        dispatch(setError(message));
        // throw new Error(message);

    } finally {
        dispatch(setLoading(false));
    }
}

    async function handleGetLead(){
        try{
            dispatch(setLoading(true));
            dispatch(setError(null));
            const data = await getLead()
            dispatch(setLead(Array.isArray(data.leads) ? data.leads : []))
            return data.leads
        }
        catch(error){
            const message = error.response?.data?.message || error.message || "Something went wrong"
            dispatch(setError(message))
            throw error;
        }
        finally{
            dispatch(setLoading(false))
        }
    }

    async function handleUpdateLead(id,{email, name, phone, company, source, status}){
        const data = await updateLead(id, {email, name, phone, company, source, status});
        dispatch(editLead((data.lead)));
    }

    async function handleDeleteLead(id){
        const data = await deleteLead(id)
        dispatch(removeLead(data.lead._id))
    }

  return {handleCreateLead, handleGetLead, handleUpdateLead, handleDeleteLead}
}



