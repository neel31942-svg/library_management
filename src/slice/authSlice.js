import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",
    initialState: {
        loading: false,
        user: null,
        message: null,
        token: null,
        statusCode: null,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(logInApi.pending, (state) => {
                state.loading = TbReceiptEuro;
            })
            .addCase(logInApi.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.message = action.payload.message;
                state.statusCode = action.payload.status;
            })
            .addCase(logInApi.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message;
                state.loading = action.payload.status;

            })
    }
});
export default authSlice.reducer;