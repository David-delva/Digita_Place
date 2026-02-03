// src/navigation/RootNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../hooks/useAuth';
import AppStack from './AppStack';
import AuthStack from './AuthStack'; // Assuming you meant AuthStack instead of AdminStack for the initial check
import AdminStack from './AdminStack';

const RootNavigator = () => {
  const { user } = useAuth();
  // A simple role check, you might have a more complex logic
  const isAdmin = user && user.role === 'admin';

  return (
    <NavigationContainer>
      {user ? (isAdmin ? <AdminStack /> : <AppStack />) : <AuthStack />}
    </NavigationContainer>
  );
};

export default RootNavigator;
