// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice"; // example slice

const store = configureStore({
  reducer: {
    counter: counterReducer, // add your slices here
  },
});

export default store;
