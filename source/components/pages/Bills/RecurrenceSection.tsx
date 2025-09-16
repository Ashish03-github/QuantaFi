import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import Button, { ButtonProps } from '../../common/Button';
import { useTheme } from '../../../hooks';
import { scale } from '../../../theme/scale';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type';
import config from './config';

interface RecurrenceSectionProps {
    billDuration: 'Monthly' | 'Quaterly' | 'Yearly' | 'One-Time' | '' |  string;
    setBillDuration: (value: 'Monthly' | 'Quarterly' | 'Yearly' | 'One-Time' |'' |string) => void;
}


const RecurrenceSection:React.FC<RecurrenceSectionProps> = ({
    billDuration,
    setBillDuration,
}) => {
    const {Colors, Fonts, Layout} = useTheme();
    const styles = React.useMemo(
        () => styleFn(Colors, Fonts, Layout),
        [Colors, Fonts, Layout],
    );

    const buttons: ButtonProps[] = [
        {
          label: 'Monthly',
          withGradient: false,
          style: [
            styles.button,
            {
              borderColor:
                billDuration === 'Monthly'
                  ? Colors.primaryColor
                  : Colors.backgroundColor2,
            },
          ],
          textStyle: {
            color: billDuration === 'Monthly' ? Colors.primaryColor : Colors.white,
            ...Fonts.sz12,
          },
          onPress: () =>
            billDuration === 'Monthly'
              ? setBillDuration('')
              : setBillDuration('Monthly'),
        },
        {
          label: 'Quarterly',
          withGradient: false,
          style: [
            styles.button,
            {
              marginLeft: 5,
              borderColor:
                billDuration === 'Quarterly'
                  ? Colors.primaryColor
                  : Colors.backgroundColor2,
            },
          ],
          textStyle: {
            color: billDuration === 'Quarterly' ? Colors.primaryColor : Colors.white,
            ...Fonts.sz12,
          },
          onPress: () =>
            billDuration === 'Quarterly'
              ? setBillDuration('')
              : setBillDuration('Quarterly'),
        },
        {
          label: 'Yearly',
          withGradient: false,
          style: [
            styles.button,
            {
              marginLeft: 5,
              borderColor:
                billDuration === 'Yearly'
                  ? Colors.primaryColor
                  : Colors.backgroundColor2,
            },
          ],
          textStyle: {
            color: billDuration === 'Yearly' ? Colors.primaryColor : Colors.white,
            ...Fonts.sz12,
          },
          onPress: () =>
            billDuration === 'Yearly'
              ? setBillDuration('')
              : setBillDuration('Yearly'),
        },
        ,
    ];

  return (
    <View style={{paddingHorizontal: 16}}>
      <View
        style={{
          flexDirection: 'row',
          marginTop: 16,
          justifyContent: 'flex-end',
        }}>
        {buttons.map(button => (
          <Button key={button.label} {...button} />
        ))}
      </View>
      <Text style={styles.infoTextStyle}>{config.infoPlaceholder}</Text>
    </View>
  );
};


const styleFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) =>
    StyleSheet.create({
      infoTextStyle: {
        alignSelf: 'flex-end',
        color: Colors.white,
        ...Fonts.sz9,
        ...Fonts.font400,
        marginTop: 8,
        lineHeight: 14,
      },
      button: {
        paddingVertical: 3,
        paddingHorizontal: 15,
        borderWidth: 1,
      },
    });

export default RecurrenceSection;
