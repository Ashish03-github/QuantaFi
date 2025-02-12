import {useTheme} from '.';
import {showMessage} from 'react-native-flash-message';

const useToast = () => {
  const {Colors, Fonts} = useTheme();

  const showToast = async (type: 'success' | 'error', msg: string) => {
    showMessage({
      message: msg,
      type: 'default',
      duration: 5000,
      position: 'top',
      // hideStatusBar: true,
      backgroundColor:
        type === 'success' ? Colors.backgroundColor2 : Colors.red,
      color: Colors.white,
      titleStyle: {
        ...Fonts.font600,
        ...Fonts.defaultFontSize,
        marginTop: 20,
      },
    });
  };

  return {
    showToast,
  };
};

export default useToast;
