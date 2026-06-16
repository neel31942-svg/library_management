import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const logInApi=createAsyncThunk("auth/logInApi",async(values , thunkAPI)=>{
    try{
        const response =await axios.post (`${import.meta.env.VITE_API_URL}/auth/sign-in`,values,getApiConfig());
        return response.data;

    }catch(error){
        return thunkAPI.rejectWithValue(error);
    }

})

