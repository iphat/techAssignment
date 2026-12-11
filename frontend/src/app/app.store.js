import {configureStore} from "@reduxjs/toolkit";
import authReducer from "../features/auth/state/auth.slice"
import leadReducer from "../features/leads/state/leads.slice"


export const store = configureStore({
    reducer: {
        auth: authReducer,
        leadData : leadReducer
    }
})