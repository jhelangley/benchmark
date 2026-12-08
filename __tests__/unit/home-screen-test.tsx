import HomeScreen from '@/app/(tabs)/index';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import React from 'react';
import { getAmenities } from '@/services/getAmenities';
import { searchLocation } from '@/services/geocoding';

jest.mock('@/services/getAmenities', () => ({
  getAmenities: jest.fn().mockResolvedValue([]),
}));

jest.mock('expo-location', () => ({
  requestForegroundPermissionsAsync: jest.fn(),
  getCurrentPositionAsync: jest.fn(),
}));

jest.mock('@/services/geocoding', () => ({
  searchLocation: jest.fn(),
}));

jest.mock('react-native-maps', () => {
  const mockReact = require('react');
  const { View } = require('react-native');

  const MapView = mockReact.forwardRef((props: any, ref: any) => {
    mockReact.useImperativeHandle(ref, () => ({
      animateToRegion: jest.fn(),
    }));

    return <View>{props.children}</View>;
  });

  return {
    __esModule: true,
    default: MapView,
    Marker: View,
  };
});

beforeEach(() => {
  jest.clearAllMocks();

  const Location = jest.requireMock('expo-location');

  Location.requestForegroundPermissionsAsync.mockResolvedValue({
    status: 'granted',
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

  test('gets user location and amenities', async () => {
    render(<HomeScreen />);

    await waitFor(() => {
      expect(getAmenities).toHaveBeenCalledWith(
        51.5072,
        -0.1276
      );
    });
  });

  test('searches for a location and loads nearby amenities', async () => {
    (searchLocation as jest.Mock).mockResolvedValue([
      {
        name: 'La Fosse',
        address: 'London',
        latitude: 51.4952,
        longitude: -0.1439,
      },
    ]);

    const { getByLabelText } = await render(<HomeScreen />);

    const searchInput = getByLabelText(
      'Search for a bench location'
    );

    fireEvent.changeText(searchInput, 'La Fosse');

    await waitFor(() => {
      expect(
        getByLabelText('Search for a bench location').props.value
      ).toBe('La Fosse');
    });

    fireEvent(
      getByLabelText('Search for a bench location'),
      'submitEditing'
    );

    await waitFor(() => {
      expect(searchLocation).toHaveBeenCalledWith('La Fosse');
    });

    await waitFor(() => {
      expect(getAmenities).toHaveBeenCalledWith(
        51.4952,
        -0.1439
      );
    });
  });
});