jest.mock("react-native-maps", () => {
  const { View } = require("react-native");

  return {
    __esModule: true,
    default: View,
    Marker: View,
  };
});

import { render } from '@testing-library/react-native';
import HomeScreen from '@/app/(tabs)/index';

describe('<HomeScreen />', () => {

  test('Christchurch Gardens bench renders correctly', async () => {
    const { getByText } = await render(<HomeScreen />);
    expect(getByText('Christchurch Gardens')).toBeTruthy();
  });

  test('Popular spots heading renders correctly', async () => {
    const { getByText } = await render(<HomeScreen />);
    expect(getByText('Popular Spots Near You:')).toBeTruthy();
  });
});