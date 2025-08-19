import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '@features/splash';
import SCREEN_NAMES from './screenName';
import LoginScreen from '@features/auth/Login';

export type RootStackParamList = {
  [SCREEN_NAMES.SPLASH]: undefined;
  [SCREEN_NAMES.LOGIN]: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootStack = () => {
  return (
    <Stack.Navigator
      initialRouteName={SCREEN_NAMES.SPLASH}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name={SCREEN_NAMES.SPLASH} component={SplashScreen} />
      <Stack.Screen name={SCREEN_NAMES.LOGIN} component={LoginScreen} />
    </Stack.Navigator>
  );
};

export default RootStack;
