import {createSlice} from '@reduxjs/toolkit';
import {ThemePayload, ThemeState} from './index.types';

const initialState: ThemeState = {
  theme: undefined,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    changeTheme: (state, {payload: {theme}}: ThemePayload) => {
      if (typeof theme !== 'undefined') {
        state.theme = theme;
      }
    },
    setDefaultTheme: (state, {payload: {theme}}: ThemePayload) => {
      if (!state.theme) {
        state.theme = theme;
      }
    },
    reset: state => {
      Object.assign(state, initialState);
    },
  },
});

export const {changeTheme, setDefaultTheme, reset} = themeSlice.actions;

export default themeSlice.reducer;
