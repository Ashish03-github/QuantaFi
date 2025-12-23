import { configureStore } from '@reduxjs/toolkit';
import reducers from '../../source/redux/reducers';

export const createMockStore = (preloadedState = {}) =>
  configureStore({
    reducer: reducers,
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware({
        serializableCheck: false,
        immutableCheck: false,
      }),
    preloadedState,
});

export type MockRootState = ReturnType<ReturnType<typeof createMockStore>['getState']>;
export type MockAppDispatch = ReturnType<ReturnType<typeof createMockStore>['dispatch']>;


describe('mockStore', ()=>{
  it('should mock redux store',()=>{});
});
