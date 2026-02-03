// src/components/OfflineNotice.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const OfflineNotice = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>You are offline</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#b52424',
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    width: '100%',
    position: 'absolute',
    top: 30
  },
  text: {
    color: '#fff'
  }
});

export default OfflineNotice;
