import HomeScreen from '@/app/(tabs)/index';
import { render } from '@testing-library/react-native';
import React from 'react';
import { View } from 'react-native';

jest.mock("@/services/getAmenities", () => ({
  getAmenities: jest.fn().mockResolvedValue([]),
}));

jest.mock("expo-location", () => ({
  requestForegroundPermissionsAsync: jest.fn(),
  getCurrentPositionAsync: jest.fn(),
}));

jest.mock("react-native-maps", () => {
  const MapView = React.forwardRef(
    (props: { children?: React.ReactNode }, ref: React.Ref<any>) => {
    React.useImperativeHandle(ref, () => ({
      animateToRegion: jest.fn(),
    }));

  return <View>{props.children}</View>;
  });
  MapView.displayName = "MapView";
  return {
    __esModule: true,
    default: MapView,
    Marker: View,
  };
});

beforeEach(() => {
  const Location = jest.requireMock("expo-location");

  Location.requestForegroundPermissionsAsync.mockResolvedValue({
    status: "granted",
  });

  Location.getCurrentPositionAsync.mockResolvedValue({
    coords: {
      latitude: 51.5072,
      longitude: -0.1276,
    },
  });
});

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