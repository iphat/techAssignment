import axios from 'axios';

const userApi = axios.create({
    baseURL: "/api/auth",
    withCredentials: true
})

export async function register({email, fullname, password}){
    const response = await userApi.post("/register", {
        email,
        fullname,
        password
    })
    return response.data;
}

export async function getMe(){
    const response = await userApi.get("/get-me");
    return response.data;
}

export async function login({email, password}) {
    const response = await userApi.post("/login", {
        email,
        password
    })
    return response.data;
}

export async function logout() {
    const response = await userApi.post("/logout")

    return response.data;
}