// __mocks__/mockStore.ts
import { configureStore } from '@reduxjs/toolkit';
import reducers from '../../source/redux/reducers';

export const createMockStore = (preloadedState = {}) =>
  configureStore({
    reducer: reducers,
    preloadedState, // 👈 This enables passing initial state in tests
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware({
        serializableCheck: false,
        immutableCheck: false,
      }),
  });

export type MockRootState = ReturnType<ReturnType<typeof createMockStore>['getState']>;
export type MockAppDispatch = ReturnType<typeof createMockStore>['dispatch'];
