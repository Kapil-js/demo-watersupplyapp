
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';

const AppStack = createStackNavigator();

const AppNavigator = () => (
  <NavigationContainer>
    <AppStack.Navigator initialRouteName="Auth">
      <AppStack.Screen name="Auth" component={AuthNavigator} options={{ headerShown: false }} />
      <AppStack.Screen name="Main" component={MainNavigator} options={{ headerShown: false }} />
    </AppStack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
