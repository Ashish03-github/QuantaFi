import React from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';

type ModalBottomSheetProps = {
  open: boolean;
  title: string;
  height?: number;
  onClose?: () => void;
  children: React.ReactNode;
};

const ModalBottomSheet: React.FC<ModalBottomSheetProps> = ({
  open,
  title,
  height = Dimensions.get('window').height / 2,
  onClose,
  children,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout, height),
    [Colors, Fonts, Layout, height],
  );

  return (
    <Modal
      visible={open}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <View style={styles.sheetContainer}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.sheet}>
            <View style={styles.topBar} />
            <Text style={styles.title}>{title}</Text>
            <ScrollView
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{paddingBottom: 20}}>
              {children}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
  HEIGHT: number,
) =>
  StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0)',
    },
    sheetContainer: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
    },
    sheet: {
      backgroundColor: Colors.black,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingHorizontal: 20,
      paddingVertical: 10,
      height: HEIGHT,
    },
    topBar: {
      backgroundColor: Colors.lightGrey,
      height: 5,
      width: 40,
      borderRadius: 20,
      alignSelf: 'center',
      marginBottom: 20,
    },
    title: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.white,
      textAlign:"center",
      marginBottom: 10,
    },
  });

export default ModalBottomSheet;
