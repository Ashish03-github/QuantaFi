// components/ExpandableCard.js
import React, {useState, useRef} from 'react';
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
import {DropdownUp, DropdownDown} from '../../../assets/icons';
import {scale} from '../../theme/scale';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

interface IExpandableCard {
  isExpandable?: boolean;
  leftIcon?: React.ReactNode;
  iconWidth?: number;
  iconHeight?: number;
  header: string;
  children?: React.ReactNode;
  cardColor?: string;
  onPress?: () => void;
  headerColor?: string;
  expandedContent?: boolean;
}

const ExpandableCard: React.FC<IExpandableCard> = ({
  isExpandable = true,
  header,
  children,
  leftIcon,
  expandedContent = false,
  iconWidth,
  iconHeight,
  cardColor = '#005871',
  headerColor = '#FFFFFF',
  onPress,
}) => {
  const [expanded, setExpanded] = useState(expandedContent);
  const animatedHeight = useRef(new Animated.Value(0)).current;

  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(() => {
    return styleFn(Colors, Fonts, Layout);
  }, [Colors, Fonts, Layout]);

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(prev => !prev);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={isExpandable ? toggleExpand : onPress}
      style={[styles.container, {backgroundColor: cardColor}]}>
      <View>
        <View style={styles.card}>
          <View style={styles.iconContainer}>{leftIcon}</View>
          <View style={styles.cardHeaderTextContainer}>
            <Text style={[styles.cardHeaderText, {color: headerColor}]}>
              {header}
            </Text>
          </View>
          <View style={styles.dropdownIconContainer}>
            {isExpandable && !expanded && <DropdownDown />}
            {isExpandable && expanded && <DropdownUp />}
          </View>
        </View>
        {isExpandable && expanded && (
          <View style={styles.content}>{children}</View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styleFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) =>
  StyleSheet.create({
    container: {
      borderRadius: scale(20),
      padding: 2,
      marginTop: 10,
    },
    cardHeaderTextContainer: {
      flex: 0.8,
      ...Layout.justifyContentCenter,
    },
    iconContainer: {
      flex: 0.1,
      ...Layout.colCenter,
    },
    card: {
      ...Layout.row,
      borderRadius: scale(20),
      height: scale(47),
    },
    cardHeaderText: {
      ...Fonts.font500,
      ...Fonts.sz14,
    },
    content: {
      // marginTop: 10,
      backgroundColor: Colors.backgroundColor2,
      borderBottomLeftRadius: scale(20),
      borderBottomEndRadius: scale(20),
      paddingHorizontal: scale(16),
      paddingBottom: scale(10),
    },
    dropdownIconContainer: {
      flex: 0.1,
      ...Layout.colCenter,
    },
  });

export default ExpandableCard;
