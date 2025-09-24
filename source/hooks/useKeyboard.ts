// import {useEffect, useState} from 'react';
// import {Keyboard, KeyboardEvent} from 'react-native';

// export default function () {
//   const [keyboardOpen, setKeyboardOpen] = useState<boolean>(false);
//   const [keyboardHeight, setKeyboardHeight] = useState(0);

//   useEffect(() => {
//     function onKeyboardDidShow(e: KeyboardEvent) {
//       setKeyboardOpen(true);
//       setKeyboardHeight(e.endCoordinates.height);
//     }

//     function onKeyboardDidHide() {
//       setKeyboardOpen(false);
//       setKeyboardHeight(0);
//     }

//     const keyboardDidShowListener = Keyboard.addListener(
//       'keyboardDidShow',
//       onKeyboardDidShow,
//     );
//     const keyboardDidHideListener = Keyboard.addListener(
//       'keyboardDidHide',
//       onKeyboardDidHide,
//     );

//     return () => {
//       keyboardDidShowListener.remove();
//       keyboardDidHideListener.remove();
//     };
//   }, []);
//   return {keyboardOpen, keyboardHeight};
// }

// hooks/useKeyboard.ts



// Updated useKeyboard hook
import { useEffect, useState } from 'react';
import { Keyboard, KeyboardEvent, Platform } from 'react-native';

export default function useKeyboard() {
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    const handleShow = (e: KeyboardEvent) => {
      setKeyboardOpen(true);
      setKeyboardHeight(e.endCoordinates.height);
    };

    const handleHide = () => {
      setKeyboardOpen(false);
      setKeyboardHeight(0);
    };

    const showSub = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      handleShow
    );
    const hideSub = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      handleHide
    );

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return { keyboardOpen, keyboardHeight };
}
