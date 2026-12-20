
import { configureStore, createListenerMiddleware } from "@reduxjs/toolkit";

import movieReducer, { fetchMyMovies } from "./movieSlice";
import uiReducer from "./uiSlice";
import authReducer, {
    registerUser,
    loginUser,
    fetchCurrentUser,
} from "./authSlice";

const listenerMiddleware = createListenerMiddleware();

// Fetch the user's MongoDB movies after successful authentication.
const fetchMoviesAfterAuth = async (_, listenerApi) => {
    await listenerApi.dispatch(fetchMyMovies());
};

listenerMiddleware.startListening({
    actionCreator: registerUser.fulfilled,
    effect: fetchMoviesAfterAuth,
});

listenerMiddleware.startListening({
    actionCreator: loginUser.fulfilled,
    effect: fetchMoviesAfterAuth,
});

listenerMiddleware.startListening({
    actionCreator: fetchCurrentUser.fulfilled,
    effect: fetchMoviesAfterAuth,
});

export const store = configureStore({
    reducer: {
        movies: movieReducer,
        ui: uiReducer,
        auth: authReducer,
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});

export default store;
