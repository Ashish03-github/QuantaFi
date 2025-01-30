import {Colors, Fonts, Layout} from '.';

export type ThemeColors = typeof Colors.default;
export type ThemeLayout = ReturnType<typeof Layout>;
export type ThemeFonts = ReturnType<typeof Fonts>;

export type ThemeVariables = {
  Colors: Partial<ThemeColors>;
  Layout: ThemeLayout;
  Fonts: ThemeFonts;
};

export type Theme = {
  Colors: ThemeColors;
};

export type UnionToIntersection<T> = (
  T extends any ? (x: T) => any : never
) extends (x: infer R) => any
  ? R
  : never;
