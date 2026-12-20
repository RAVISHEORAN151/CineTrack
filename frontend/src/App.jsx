
import { Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  Header,
  Footer,
  BottomNav,
  Model,
  MovieForm,
  ConfirmDeleteModel,
} from "./Components";

import { closeAddMovieModel } from "./store/uiSlice";
import "./App.css";

function App() {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const isAddMovieModelOpen = useSelector(
    (state) => state.ui.isAddModelOpen
  );
  const editingMovieId = useSelector(
    (state) => state.ui.editingMovieId
  );

  const closeMovieModel = () => {
    dispatch(closeAddMovieModel());
  };

  return (
    <div className="app-container">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header />

      <main id="main" className="app-main pb-24 md:pb-0">
        <Outlet />
      </main>

      <div className="hidden md:block">
        <Footer />
      </div>

      <BottomNav />

      {user && (
        <>
          <Model
            isOpen={isAddMovieModelOpen}
            onClose={closeMovieModel}
            title={editingMovieId ? "Edit Movie" : "Add Movie"}
          >
            <MovieForm />
          </Model>

          <ConfirmDeleteModel />
        </>
      )}
    </div>
  );
}

export default App;
