import { Text as RNText, TextProps } from 'react-native';

export default function AppText (props: TextProps)  {
  return <RNText {...props} allowFontScaling={false} />;
};