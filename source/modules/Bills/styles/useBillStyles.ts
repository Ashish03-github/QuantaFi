import React from 'react';
import { useTheme } from '../../../hooks';
import { billStyles } from './billStyles';

const useBillStyles = () => {
  const { Colors, Fonts, Layout } = useTheme();

  const styles = React.useMemo(
    () => billStyles(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return { styles };
};

export default useBillStyles;
