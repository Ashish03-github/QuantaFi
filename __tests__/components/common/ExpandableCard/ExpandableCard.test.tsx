import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import ExpandableCard from '../../../../source/components/common/ExpandableCard';
import { Text } from 'react-native';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';

let iconDir = require('../../../../assets/icons');
jest.mock(iconDir, () => ({
  DropdownUp: () => <></>,
  DropdownDown: () => <></>,
}));

const wrapper = (component:React.ReactNode) =>{
  const store = createMockStore();
  return render(
    <Provider store={store}>
        {component}
    </Provider>
  );
};

describe('ExpandableCard', () => {
  const headerText = 'Test Header';
  const childContent = 'Expandable Content';

  it('renders the header text', () => {
    const {getByText} = wrapper(
      <ExpandableCard header={headerText}>
        <Text>{childContent}</Text>
      </ExpandableCard>
    );
    expect(getByText(headerText)).toBeTruthy();
  });

  it('does not render children content initially if not expanded', () => {
    const {queryByText} = wrapper(
      <ExpandableCard header={headerText}>
        <Text>{childContent}</Text>
      </ExpandableCard>
    );
    expect(queryByText(childContent)).toBeNull();
  });

  it('renders children when expanded', () => {
    const {getByText, queryByText} = wrapper(
      <ExpandableCard header={headerText}>
        <Text>{childContent}</Text>
      </ExpandableCard>
    );

    fireEvent.press(getByText(headerText));
    expect(queryByText(childContent)).toBeTruthy();
  });

  it('calls onPress when not expandable', () => {
    const onPressMock = jest.fn();
    const {getByText} = wrapper(
      <ExpandableCard
        header={headerText}
        isExpandable={false}
        onPress={onPressMock}>
        <Text>{childContent}</Text>
      </ExpandableCard>
    );

    fireEvent.press(getByText(headerText));
    expect(onPressMock).toHaveBeenCalled();
  });

  it('shows children initially when expandedContent=true', () => {
    const {getByText} = wrapper(
      <ExpandableCard header={headerText} expandedContent>
        <Text>{childContent}</Text>
      </ExpandableCard>
    );
    expect(getByText(childContent)).toBeTruthy();
  });
});
