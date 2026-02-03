// src/navigation/AdminStack.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Inventory from '../screens/admin/Inventory';
import OrderDetails from '../screens/admin/OrderDetails';

const Stack = createStackNavigator();

const AdminStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Inventory" component={Inventory} />
      <Stack.Screen name="OrderDetails" component={OrderDetails} />
      {/* Add your admin screens here */}
    </Stack.Navigator>
  );
};

export default AdminStack;
