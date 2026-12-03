import { render } from '@testing-library/react-native';
import HomeScreen from '@/app/index';

describe('<HomeScreen />', () => {
  test('Welcome text renders correctly', async () => {
    const { getByText } = await render(<HomeScreen />);

    expect(getByText(/Welcome to Expo/)).toBeTruthy();
  });

  test('Get started text renders correctly', async () => {
    const { getByText } = await render(<HomeScreen />);
    expect(getByText('get started')).toBeTruthy();
  });

  test('Try editing text renders correctly', async () => {
    const { getByText } = await render(<HomeScreen />);
    expect(getByText('Try editing')).toBeTruthy();
  });
});