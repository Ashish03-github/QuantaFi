import React from 'react';
import {render} from '@testing-library/react-native';
import { Table } from '../../../../source/components/common';
import * as useThemeHook from '../../../../source/hooks/useTheme';
import TableSkeleton from '../../../../source/components/common/TableSkeleton';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';


jest.mock('../../../../source/components/common/TableSkeleton', () => {
  const React = require('react');
  return {
    __esModule: true,
    default: jest.fn(() => <></>),
  };
});

const wrapper = (component:React.ReactNode) =>{
  const store = createMockStore()
  return render(
    <Provider store={store}>
        {component}
    </Provider>
  )
}

describe('Table Component', () => {

  it('renders header cells', () => {
    const {getByTestId} = wrapper(
      <Table tableHead={['Name', 'Age']} tableBody={[]} />,
    );

    expect(getByTestId('table-head-cell-0')).toBeTruthy();
    expect(getByTestId('table-head-cell-1')).toBeTruthy();
  });

  it('renders body rows and cells', () => {
    const {getByTestId} = wrapper(
      <Table
        tableHead={['Name', 'Age']}
        tableBody={[
          ['Alice', 30],
          ['Bob', 25],
        ]}
      />,
    );

    expect(getByTestId('table-row-0')).toBeTruthy();
    expect(getByTestId('table-cell-0-0')).toBeTruthy();
    expect(getByTestId('table-cell-0-1')).toBeTruthy();
    expect(getByTestId('table-row-1')).toBeTruthy();
    expect(getByTestId('table-cell-1-0')).toBeTruthy();
    expect(getByTestId('table-cell-1-1')).toBeTruthy();
  });

  it('renders no data container', () => {
    const {getByTestId} = wrapper(
      <Table tableHead={['Name']} tableBody={[]} noDataText="Nothing" />,
    );

    expect(getByTestId('no-data-container')).toBeTruthy();
  });

//   it('renders skeleton when loading is true', () => {
//     const {getByTestId} = wrapper(
//         <Table 
//             tableHead={['Name']} 
//             tableBody={[]} 
//             loading={true} 
//         />
//     );
//     expect(getByTestId('table-skeleton')).toBeTruthy();
//   });
});
