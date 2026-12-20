
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authService from "../services/auth.service.js";

const getUser = (data) => {
    const user = data?.user ?? data?.data?.user ?? data?.data;

    if (!user) return null;

    return {
        ...user,
        id: user.id ?? user._id,
    };
};

const getAuthData = (response) => {
    const data = response?.data ?? response;

    return {
        user: getUser(data),
        token: data?.token ?? data?.accessToken ?? data?.data?.token,
    };
};

// Register
export const registerUser = createAsyncThunk(
    "auth/registerUser",
    async (userData, { rejectWithValue }) => {
        try {
            const response = await authService.register(userData);
            const authData = getAuthData(response);

            if (!authData.user || !authData.token) {
                return rejectWithValue(
                    "Invalid registration response from server."
                );
            }

            localStorage.setItem("cinetrack_token", authData.token);

            return authData.user;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );
        }
    }
);

// Login
export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await authService.login(credentials);
            const authData = getAuthData(response);

            if (!authData.user || !authData.token) {
                return rejectWithValue(
                    "Invalid login response from server."
                );
            }

            localStorage.setItem("cinetrack_token", authData.token);

            return authData.user;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Email or password is incorrect."
            );
        }
    }
);

// Restore logged-in user
export const fetchCurrentUser = createAsyncThunk(
    "auth/fetchCurrentUser",
    async (_, { rejectWithValue }) => {
        try {
            const response = await authService.getCurrentUser();
            const user = getUser(response);

            if (!user) {
                return rejectWithValue(
                    "Could not retrieve your account."
                );
            }

            return user;
        } catch (error) {
            localStorage.removeItem("cinetrack_token");

            return rejectWithValue(
                error.response?.data?.message ||
                "Session expired. Please log in again."
            );
        }
    }
);

// Update profile in MongoDB
export const updateProfile = createAsyncThunk(
    "auth/updateProfile",
    async (profileData, { rejectWithValue }) => {
        try {
            const response = await authService.updateProfile(profileData);
            const user = getUser(response);

            if (!user) {
                return rejectWithValue(
                    "Invalid profile response from server."
                );
            }

            return user;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Unable to update profile. Please try again."
            );
        }
    }
);

const authSlice = createSlice({
    name: "auth",

    initialState: {
        user: null,
        error: null,
        loading: false,
        initialized: !localStorage.getItem("cinetrack_token"),
    },

    reducers: {
        logout(state) {
            localStorage.removeItem("cinetrack_token");
            localStorage.removeItem("ct_session");

            state.user = null;
            state.error = null;
            state.loading = false;
            state.initialized = true;
        },

        clearAuthError(state) {
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder

            // Registration
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.initialized = true;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.initialized = true;
            })

            // Login
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.initialized = true;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.initialized = true;
            })

            // Restore session
            .addCase(fetchCurrentUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchCurrentUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.initialized = true;
            })
            .addCase(fetchCurrentUser.rejected, (state) => {
                state.loading = false;
                state.user = null;
                state.initialized = true;
            })

            // Update profile
            .addCase(updateProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(updateProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { logout, clearAuthError } = authSlice.actions;

export default authSlice.reducer;
