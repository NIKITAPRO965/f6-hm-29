import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/es/storage";
import contactsReducer from "./contactsSlice";

const persistConfig = {
  key: "contacts",
  storage,
  whitelist: ["contacts"],
};

export const store = configureStore({
  reducer: persistReducer(persistConfig, contactsReducer),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
