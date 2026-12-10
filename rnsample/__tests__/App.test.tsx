/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('@intergi/react-native-playwire-sdk', () => ({
  Playwire: {
    setLogLevel: jest.fn(),
    setTest: jest.fn(),
    initializeSDK: jest.fn(),
  },
  PlaywireBannerView: 'PlaywireBannerView',
}));

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
