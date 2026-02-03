// src/screens/admin/OrderDetails.js
import React from 'react';
import { View, Text, Button } from 'react-native';

const OrderDetails = () => {
  return (
    <View>
      <Text>Order Details Screen</Text>
      <Button title="Download Invoice" onPress={() => { /* TODO: Implement invoice download */ }} />
    </View>
  );
};

export default OrderDetails;
