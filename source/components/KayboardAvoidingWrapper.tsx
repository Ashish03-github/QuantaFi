import {
  Platform,
  Keyboard,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
} from 'react-native';
import React from 'react';
import type {PropsWithChildren} from 'react';

type KayboardAvoidingWrapperProps = PropsWithChildren<{}>;

const KayboardAvoidingWrapper: React.FC<
  KayboardAvoidingWrapperProps
> = props => {
  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {props.children}
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
};

export default KayboardAvoidingWrapper;
