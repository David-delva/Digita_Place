// src/screens/admin/Inventory.js
import React from 'react';
import { View, Text, Button } from 'react-native';

const Inventory = () => {
  return (
    <View>
      <Text>Inventory Screen</Text>
      <Button title="Import CSV" onPress={() => { /* TODO: Implement CSV import */ }} />
    </View>
  );
};

export default Inventory;
