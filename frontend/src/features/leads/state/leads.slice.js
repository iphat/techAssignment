
import { createSlice } from "@reduxjs/toolkit";

const leadSlice = createSlice({
    name: "leadData",

    initialState: {
        lead: [],
        loading: true,
        error: null
    },

    reducers: {
        setLead: (state, action) => {
            state.lead = action.payload;
        },

        addLead: (state, action) => {
            state.lead.push(action.payload);
        },

        editLead: (state, action) => {
            const index = state.lead.findIndex(
                lead => lead._id === action.payload._id
            );

            if (index !== -1) {
                state.lead[index] = action.payload;
            }
        },

        removeLead: (state, action) => {
            state.lead = state.lead.filter(
                lead => lead._id !== action.payload
            );
        },

        setLoading: (state, action) => {
            state.loading = action.payload;
        },

        setError: (state, action) => {
            state.error = action.payload;
        }
    }
});

export const {
    setLead,
    addLead,
    editLead,
    removeLead,
    setLoading,
    setError
} = leadSlice.actions;

export default leadSlice.reducer;
