// // import React from 'react';
// // import {render, fireEvent} from '@testing-library/react-native';
// // import { ImageCarousel } from '../../../../source/components/common';
// // import { createMockStore } from '../../../__mocks__/mockStore';
// import { Provider } from 'react-redux';
// import { Text } from 'react-native';

// jest.mock('react-native-reanimated-carousel', () => 'Carousel');
// jest.mock('react-native-reanimated', () => {
//   const Reanimated = require('react-native-reanimated/mock');
//   Reanimated.useSharedValue = jest.fn(() => ({ value: 0 }));
//   Reanimated.useAnimatedStyle = () => ({});
//   Reanimated.interpolate = jest.fn(() => 0);
//   Reanimated.Extrapolate = { CLAMP: 'clamp' };
//   return Reanimated;
// });
// jest.mock('react-native-linear-gradient', () => 'LinearGradient');

// let hookDir = require('../../../../source/hooks')
// jest.mock(hookDir, () => ({
//   useTheme: () => ({
//     Colors: {
//       backgroundColor: '#fff',
//       white: '#fff',
//       primaryColor: '#000',
//       lightGrey: '#ccc',
//       postAuthGradient: ['#000', '#111'],
//       logo: { uri: 'logo.png' },
//     },
//     Fonts: {
//       font600: {},
//       bigFontSize: {},
//       textCenter: {},
//       font400: {},
//       sz40: {},
//       font500: {},
//       sz13: {},
//     },
//     Layout: {
//       alignItemsCenter: {},
//       fill: {},
//       alignItemSelfCenter: {},
//       rowHCenter: {},
//       justifyContentCenter: {},
//       alignItemsEnd: {},
//       rowVCenter: {},
//     },
//   }),
// }));

// jest.mock('../../../../source/components/common', () => {
//   const originalModule = jest.requireActual('../../../../source/components/common');
//   const React = require('react');
//   const { Text } = require('react-native');

//   return {
//     ...originalModule,
//     Button: (props: any) => (
//       <Text testID="carousel-button" onPress={props.onPress}>
//         Mock Button
//       </Text>
//     ),
//   };
// });

// const wrapper = (component:React.ReactNode) =>{
//   const store = createMockStore()
//   return render(
//     <Provider store={store}>
//         {component}
//     </Provider>
//   )
// }

// describe('ImageCarousel Component', () => {
//   const headerImages = [{ uri: 'img1.jpg' }, { uri: 'img2.jpg' }];
//   const headerTexts = [
//     {
//       heading: 'Title 1',
//       subHeading: 'Subtitle 1',
//       text: 'Description 1',
//       onPress: jest.fn(),
//     },
//     {
//       heading: 'Title 2',
//       subHeading: 'Subtitle 2',
//       text: 'Description 2',
//       onPress: jest.fn(),
//     },
//   ];

//   it('renders correctly with header images and texts', () => {
//     const { getByTestId } = wrapper(
//       <ImageCarousel 
//         testID='image-caousel' 
//         headerImages={headerImages} 
//         headerTexts={headerTexts} 
//       />
//     );

//     expect(getByTestId('image-caousel')).toBeTruthy();
//     fireEvent.press(getByTestId('carousel-button'));
//     expect(headerTexts[0].onPress).toHaveBeenCalled();
//   });

//   it('does not render when headerImages is empty', () => {
//     const { toJSON } = wrapper(<ImageCarousel headerImages={[]} />);
//     expect(toJSON()).toBeNull();
//   });

//   it('renders pagination dots when more than one image is provided', () => {
//     const { getAllByTestId } = wrapper(<ImageCarousel headerImages={headerImages} />);
//     const paginationDots = getAllByTestId('pagination-dot');
//     expect(paginationDots.length).toBe(headerImages.length);
//   });
// });

import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import { ImageCarousel } from '../../../../source/components/common';
import {ImageSourcePropType} from 'react-native';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';

jest.mock('react-native-reanimated-carousel', () => 'Carousel');
jest.mock('react-native-linear-gradient', () => 'LinearGradient');

// Mock reanimated to avoid native errors
jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock'),
);

const wrapper = (component:React.ReactNode) =>{
  const store = createMockStore()
  return render(
    <Provider store={store}>
        {component}
    </Provider>
  )
}


// Sample images and header texts
const mockImages: ImageSourcePropType[] = [
  require('../../../../assets/images/Welcome1.png'),
  require('../../../../assets/images/Welcome1.png'),
];

const mockHeaderTexts = [
  {
    heading: 'Welcome',
    subHeading: 'Get Started',
    text: 'Click to explore.',
    onPress: jest.fn(),
  },
  {
    heading: 'Enjoy',
    subHeading: 'Your Journey',
    text: 'Stay productive.',
    onPress: jest.fn(),
  },
];

describe('ImageCarousel Component', () => {
  it('renders correctly with required props', () => {
    const {getByTestId, getAllByTestId} = wrapper(
      <ImageCarousel headerImages={mockImages} headerTexts={mockHeaderTexts} />,
    );

    expect(getByTestId('image-caousel')).toBeTruthy();
    expect(getAllByTestId('pagination-dot').length).toBe(mockImages.length);
  });

  // it('renders text and triggers button onPress', () => {
    
  //   const {queryAllByTestId, getByTestId} = wrapper(
  //     <ImageCarousel headerImages={mockImages} headerTexts={mockHeaderTexts} />,
  //   );

  //   // expect(getByTestId('heading-text')).toBeTruthy();
  //   const headingTexts = queryAllByTestId('heading-text');
  //   expect(headingTexts.length).toBeGreaterThan(0);
  //   // expect(getByTestId('subheading-text')).toBeTruthy();
  //   // expect(getByTestId('description-text')).toBeTruthy();

  //   fireEvent.press(getByTestId('carousel-button'));
  //   expect(mockHeaderTexts[0].onPress).toHaveBeenCalled();
  // });

  it('returns null if no images are passed', () => {
    const {queryByTestId} = wrapper(<ImageCarousel headerImages={[]} />);
    expect(queryByTestId('image-caousel')).toBeNull();
  });
});
