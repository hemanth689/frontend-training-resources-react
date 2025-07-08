import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, thunkAPI) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const response = await axios.post(`${API_URL}/login`, { email, password });
      const { token } = response.data;

      // Save token to localStorage here if you want (optional, or do it in extraReducers)
      localStorage.setItem("token", token);

      return token; // goes to action.payload in fulfilled
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || "Login failed");
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async ({ username, email, password, phoneNo }, thunkAPI) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const response = await axios.post(`${API_URL}/register`, {
        username,
        email,
        phoneNo,
        password,
      });
      return response.data.message; // success message to use in UI
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || "Registration failed");
    }
  }
);
