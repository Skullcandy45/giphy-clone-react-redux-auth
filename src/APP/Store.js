import { configureStore } from "@reduxjs/toolkit";
import gifsReducer from "./GiphySlice";
import authReducer from "./authSlice";
const store = configureStore({
  reducer: {
    gifs: gifsReducer,
    auth: authReducer,
  },
});

export default store;
