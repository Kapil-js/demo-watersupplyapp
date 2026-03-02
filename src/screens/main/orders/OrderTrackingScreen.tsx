
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const OrderTrackingScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Tracking</Text>
      <View style={styles.statusContainer}>
        <Text>Order Confirmed</Text>
        <Text>Preparing</Text>
        <Text>Out for Delivery</Text>
        <Text>Delivered</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  statusContainer: {
    padding: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
  },
});

export default OrderTrackingScreen;
