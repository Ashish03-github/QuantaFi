import React from 'react';
import {Button as RNButton} from 'react-native';

const TestButton = ({onPress, title}: {onPress: () => void; title: string}) => {
  return <RNButton title={title} onPress={onPress} />;
};

export default TestButton;