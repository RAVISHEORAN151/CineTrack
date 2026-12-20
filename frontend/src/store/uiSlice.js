import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAddModelOpen: false,
  editingMovieId: null,
  draftMovie: null, // TMDB movie used to prefill the form
  deleteTargetId: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    // pass a TMDB movie to prefill, or nothing for a blank form
    openAddMovieModel: (state, action) => {
      state.isAddModelOpen = true;
      state.editingMovieId = null;
      state.draftMovie = action.payload ?? null;
    },
    openEditMovieModel: (state, action) => {
      state.isAddModelOpen = true;
      state.editingMovieId = action.payload;
      state.draftMovie = null;
    },
    closeAddMovieModel: (state) => {
      state.isAddModelOpen = false;
      state.draftMovie = null;
    },
    openDeleteConfirm: (state, action) => {
      state.deleteTargetId = action.payload;
    },
    closeDeleteConfirm: (state) => {
      state.deleteTargetId = null;
    },
  },
});

export const {
  openAddMovieModel,
  openEditMovieModel,
  closeAddMovieModel,
  openDeleteConfirm,
  closeDeleteConfirm,
} = uiSlice.actions;
export default uiSlice.reducer;