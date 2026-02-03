import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { useEffect } from 'react';
import { clearTasks } from './Components/ClearTask';

import Todo from './screens/Todo';

import AsyncStorage from '@react-native-async-storage/async-storage';

export type RootStackParamList = {
  Todo: {};
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Todo">
        <Stack.Screen name="Todo" component={Todo} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
