import React from 'react';
import { View, Text, Image, ActivityIndicator, StyleSheet, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SplashScreen = () => (
  <SafeAreaView style={styles.safeArea}>
    <View style={styles.container}>
      <View style={styles.brand}>
        <Image
          source={require('../assets/images/truck_image.png')}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="Fleet Assist truck"
        />
        <Text style={styles.title}>Fleet Assist</Text>
        <Text style={styles.subtitle}>Your Fleet. Our Priority.</Text>
      </View>

      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2878ed" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    </View>
  </SafeAreaView>
);

export default SplashScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  brand: {
    alignItems: 'center',
    transform: [{ translateY: -28 }],
  },
  logo: {
    width: 86,
    height: 86,
    marginBottom: 8,
        transform: [{ scaleX: -1 }],

  },
  title: {
    color: '#0a1f44',
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 4,
    color: '#868a92',
    fontSize: 18,
    fontWeight: '700',
  },
  loading: {
    position: 'absolute',
    top: '78%',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 18,
    color: '#647087',
    fontSize: 16,
  },
});
