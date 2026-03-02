
import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const MyOrdersScreen = ({ navigation }: any) => {
  const orders = [
    { id: '1', orderId: '12345', serviceType: 'Water Bottle', date: '2023-10-27', amount: '₹50', status: 'Delivered' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Orders</Text>
      <FlatList
        data={orders}
        renderItem={({ item }) => (
          <View style={styles.orderContainer}>
            <Text>Order ID: {item.orderId}</Text>
            <Text>Service: {item.serviceType}</Text>
            <Text>Date: {item.date}</Text>
            <Text>Amount: {item.amount}</Text>
            <Text>Status: {item.status}</Text>
          </View>
        )}
        keyExtractor={(item) => item.id}
      />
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
  orderContainer: {
    padding: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    marginBottom: 10,
  },
});

export default MyOrdersScreen;
