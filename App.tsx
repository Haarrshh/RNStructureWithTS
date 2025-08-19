import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import RootStack from '@navigation/RootStack';

const App = () => {
  return (
    <NavigationContainer>
      <StatusBar backgroundColor="#000" barStyle="light-content" />
      <RootStack />
    </NavigationContainer>
  );
};

export default App;
