import {useColorScheme} from 'react-native';
import {useSelector} from 'react-redux';

import {
  Colors as colors,
  Layout as layout,
  Fonts as fonts,
  Gutters as gutters,
} from '../theme';
import {RootState} from '../redux/store';
import {ThemeColors} from '../theme/theme.type';

export default function () {
  // Get the scheme device
  const colorScheme = useColorScheme();
  const autoScheme = colorScheme === 'light' ? 'default' : colorScheme;
  // Get current theme from the store
  // const autoScheme = 'default';
  const currentTheme = useSelector(
    (state: RootState) => state.theme.theme || autoScheme || 'default',
  );
  const Colors = (colors[currentTheme] || colors.default) as ThemeColors;
  const Layout = layout(Colors);
  const Fonts = fonts(Colors);
  const Gutters = gutters();
  // Merge and return the current Theme
  return {Colors, Layout, Fonts, Gutters, currentTheme};
}
