import axios from 'axios';

const userApi = axios.create({
    baseURL: "/api/lead",
    withCredentials: true
})

export async function createLead({email, name, phone, company, source, status}){
    const response = await userApi.post("/newLead", {
        email,
        name,
        phone,
        company,
        source,
        status
    })
    return response.data;
}

export async function getLead(){
    const response = await userApi.get("/allLeads");
    return response.data;
}

export async function updateLead(id,{email, name, phone, company, source, status}){

    const response = await userApi.put(`/update/${id}`, {
        email,
        name,
        phone,
        company,
        source,
        status
    })
    return response.data;
}

export async function deleteLead(id){
    const response = await userApi.delete(`/remove/${id}`)

    return response.data
}
