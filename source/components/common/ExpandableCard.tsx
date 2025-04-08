// components/ExpandableCard.js
import React, { useState, useRef } from 'react';
import {
  Animated,
  TouchableOpacity,
  View,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
  Text,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { BellIcon, DropdownIcon, DropdownIcon2 } from '../../../assets/icons';
import { scale } from '../../theme/scale';
import { useTheme } from '../../hooks';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../theme/theme.type';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

interface IExpandableCard {
    leftIcon?:React.ReactNode,
    iconWidth?:number,
    iconHeight?:number,
    header:string,
    children?: React.ReactNode,
    cardColor?:string,
}

const ExpandableCard:React.FC<IExpandableCard> = ({ 
    header, 
    children,
    leftIcon,
    iconWidth,
    iconHeight,
    cardColor = "#005871"
  
}) => {
  const [expanded, setExpanded] = useState(false);
  const animatedHeight = useRef(new Animated.Value(0)).current;

  const { Colors, Fonts, Layout} = useTheme()
  const styles = React.useMemo(()=>{
    return styleFn(Colors,Fonts, Layout)
  },[Colors, Fonts, Layout])

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(prev => !prev);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={toggleExpand}
      style={[styles.container,{backgroundColor:cardColor}]}
    >
        <View>
            <View style={styles.card}>
                <View style={styles.iconContainer}>
                    {leftIcon}
                </View>
                <View style={styles.cardHeaderTextContainer}>
                    <Text style={styles.cardHeaderText}>{header}</Text>
                </View>
                <View style={{flex:0.1,justifyContent:"center",alignItems:"center"}}>
                    <DropdownIcon2 />
                </View>
            </View>
            {expanded && (
                <View style={styles.content}>
                    {children}
                </View>
            )}
        </View>
    </TouchableOpacity>
  );
};

const styleFn = (
    Colors:ThemeColors,
    Fonts:ThemeFonts,
    Layout: ThemeLayout
) => StyleSheet.create({
  container:{
    borderRadius: scale(20),
    padding:2,
    marginTop:10
  },
  cardHeaderTextContainer:{
    flex:0.8,
    ...Layout.justifyContentCenter,
  },
  iconContainer:{
    flex:0.1,
    ...Layout.colCenter
  },
  card: {
    ...Layout.row,
    borderRadius: scale(20),
    height:scale(47),
  },
  cardHeaderText:{
    ...Fonts.font500,
    ...Fonts.sz14,
    color:Colors.white,
  },
  content: {
    // marginTop: 10,
    backgroundColor:Colors.backgroundColor2,
    borderBottomLeftRadius:scale(20),
    borderBottomEndRadius:scale(20),
    paddingHorizontal:scale(16),
    paddingBottom:scale(10)
  },
});

export default ExpandableCard;
