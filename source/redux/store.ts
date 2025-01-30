import {configureStore} from '@reduxjs/toolkit';
import auth from './middleware/auth';
import api from './middleware/api';
import externalApi from './middleware/externalApi';
import reducers from './reducers';

export const store = configureStore({
  reducer: reducers,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }).concat(auth, api, externalApi),
});

export type RootState = ReturnType<typeof store.getState>;
export type RootStateFn = typeof store.getState;
export type AppDispatch = typeof store.dispatch;
