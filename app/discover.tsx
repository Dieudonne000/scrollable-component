import { StyleSheet, View } from 'react-native';
import DiscoverSection from '@/components/discover-section';
import { ThemedView } from '@/components/themed-view';

export default function DiscoverScreen() {
  return (
    <ThemedView style={styles.container}>
      <DiscoverSection />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingTop: 60,
    backgroundColor: '#fff',
  },
});
