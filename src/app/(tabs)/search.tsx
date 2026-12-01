import { Text, View, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export default function SearchScreen() {
  const t = useTheme()
  return (
    <View style={[styles.container, { backgroundColor: t.background}]}>
      <Text style={styles.text}>Search Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
  },
});
