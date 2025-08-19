import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@navigation/RootStack';
import AppSplashScreen from '@components/AppSplashScreen';
import SCREEN_NAMES from '@navigation/screenName';

const { width, height } = Dimensions.get('window');

type Props = NativeStackScreenProps<RootStackParamList, typeof SCREEN_NAMES.SPLASH>;

const SplashScreen: React.FC<Props> = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace(SCREEN_NAMES.WELCOME);
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <AppSplashScreen width={width * 0.6} height={height * 0.3} resizeMode="contain" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SplashScreen;
