// src/navigation/AuthStack.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Import your auth screens here e.g.
// import LoginScreen from '../screens/auth/LoginScreen';
// import PhoneAuthScreen from '../screens/auth/PhoneAuthScreen';

const Stack = createStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator>
      {/* <Stack.Screen name="Login" component={LoginScreen} /> */}
      {/* <Stack.Screen name="PhoneAuth" component={PhoneAuthScreen} /> */}
    </Stack.Navigator>
  );
};

export default AuthStack;
