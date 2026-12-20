
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";

import "./index.css";

import {
  Home,
  Movies,
  MovieDetails,
  Watchlist,
  Discover,
  Profile,
  Settings,
  Login,
  Register,
  NotFound,
} from "./pages";

import { ProtectedRoute } from "./Components";
import App from "./App.jsx";
import store from "./store/store";
import { fetchCurrentUser } from "./store/authSlice";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "movies", element: <Movies /> },
          { path: "movie/:id", element: <MovieDetails /> },
          { path: "watchlist", element: <Watchlist /> },
          { path: "discover", element: <Discover /> },
          { path: "profile", element: <Profile /> },
          { path: "settings", element: <Settings /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

// Restore the logged-in user before rendering the application.
const startApp = async () => {
  const token = localStorage.getItem("cinetrack_token");

  if (token) {
    await store.dispatch(fetchCurrentUser());
  }

  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </StrictMode>
  );
};

startApp();
